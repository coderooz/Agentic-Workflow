import { VectorStore, type VectorEntry } from './vector-store.js';
import { EmbeddingService } from './embedding.js';
import { ContextRanker, type RankedMemory } from './context-ranker.js';
import { ContextCompressor } from './context-compressor.js';
import { ContextWindowOptimizer } from './context-window-optimizer.js';
import { ContextValidator } from './context-validator.js';
import { AdaptiveMemoryInjector } from './adaptive-memory-injector.js';
import { MemoryAnalytics } from './memory-analytics.js';
import { MemoryIsolator } from './memory-isolator.js';
import type { MemoryEntry } from './memory-scorer.js';
import type { Role } from '../roles/planner/types.js';
import { Logger } from '../utils/logger.js';

export interface RetrieveOptions {
  topK?: number;
  minScore?: number;
  filters?: Record<string, unknown>;
  role?: Role;
  stage?: string;
  retryCount?: number;
  taskId?: string;
  sessionId?: string;
  compress?: boolean;
  maxTokens?: number;
  failurePriority?: boolean;
}

export interface RetrievedContext {
  text: string;
  score: number;
  metadata: Record<string, unknown>;
}

export class MemoryRetriever {
  private vectorStore: VectorStore;
  private embeddingService: EmbeddingService;
  private contextRanker: ContextRanker;
  private contextCompressor: ContextCompressor;
  private windowOptimizer: ContextWindowOptimizer;
  private contextValidator: ContextValidator;
  private adaptiveInjector: AdaptiveMemoryInjector;
  private analytics: MemoryAnalytics;
  private isolator: MemoryIsolator;
  private logger: Logger;

  constructor() {
    this.vectorStore = new VectorStore();
    this.embeddingService = new EmbeddingService();
    this.contextRanker = new ContextRanker();
    this.contextCompressor = new ContextCompressor();
    this.windowOptimizer = new ContextWindowOptimizer();
    this.contextValidator = new ContextValidator();
    this.adaptiveInjector = new AdaptiveMemoryInjector();
    this.analytics = new MemoryAnalytics();
    this.isolator = new MemoryIsolator();
    this.logger = new Logger();
  }

  async retrieve(query: string, topK: number = 5, options: RetrieveOptions = {}): Promise<string[]> {
    this.logger.info(`Intelligent retrieval for query: ${query}`);

    try {
      const queryEmbedding = await this.embeddingService.generateEmbedding(query);
      const rawResults = await this.vectorStore.search(queryEmbedding, topK * 2);

      const memoryEntries: MemoryEntry[] = rawResults.map((entry) => ({
        id: entry.id,
        text: entry.text,
        metadata: entry.metadata as MemoryEntry['metadata'],
      }));

      const currentRole = options.role || 'planner';

      const rankedEntries = this.contextRanker.rank(memoryEntries, query, {
        topK: topK * 2,
        currentRole,
        minScore: options.minScore,
        failurePriority: options.failurePriority ?? true,
      });

      const validation = this.contextValidator.validate(rankedEntries, query);

      this.analytics.recordContextQuality(
        rankedEntries.length,
        validation.rejectedEntries.length,
        validation.metrics.avgRelevance,
        1.0
      );

      let contextEntries = validation.validEntries;

      if (options.retryCount && options.retryCount > 0) {
        const injectedContext = this.adaptiveInjector.inject(memoryEntries, {
          role: currentRole,
          taskType: query,
          retryCount: options.retryCount,
          stage: options.stage || 'unknown',
          previousFailures: this.extractFailureMessages(validation.rejectedEntries),
        });
        contextEntries = this.mergeInjectedContext(contextEntries, injectedContext);
      }

      if (options.compress ?? true) {
        const compressionResult = this.contextCompressor.compress(contextEntries, query);
        return [compressionResult.compressedText];
      }

      const windowResult = this.windowOptimizer.optimize(
        contextEntries.slice(0, options.topK || topK) as RankedMemory[],
        query.length
      );

      this.analytics.recordRetrieval(
        currentRole,
        windowResult.selectedEntries.length,
        windowResult.selectedEntries.reduce((sum, e) => sum + e.score.compositeScore, 0) /
          (windowResult.selectedEntries.length || 1),
        windowResult.estimatedTokens,
        query.length
      );

      return [windowResult.selectedContext];
    } catch (e) {
      this.logger.warn(`Intelligent retrieval failed: ${e}, returning empty context`);
      return [];
    }
  }

  async retrieveWithRole(query: string, role: Role, topK: number = 5): Promise<string[]> {
    return this.retrieve(query, topK, { role, failurePriority: true });
  }

  async addContext(
    text: string,
    metadata: Record<string, unknown> = {}
  ): Promise<void> {
    try {
      const embedding = await this.embeddingService.generateEmbedding(text);
      const id = this.generateId();

      const entry: VectorEntry = {
        id,
        embedding,
        text,
        metadata,
      };

      await this.vectorStore.add(entry);

      const scope = {
        taskId: (metadata.taskId as string) || '',
        sessionId: (metadata.sessionId as string) || '',
        role: (metadata.role as Role) || 'planner',
      };

      await this.isolator.addEntry(entry, scope);

      this.logger.info(`Added intelligent context to memory: ${id}`);
    } catch (e) {
      this.logger.error(`Failed to add context: ${e}`);
      throw e;
    }
  }

  async addContexts(
    entries: Array<{ text: string; metadata?: Record<string, unknown> }>
  ): Promise<void> {
    for (const entry of entries) {
      await this.addContext(entry.text, entry.metadata);
    }
  }

  async deleteContext(id: string): Promise<boolean> {
    return this.vectorStore.delete(id);
  }

  clear(): Promise<void> {
    return this.vectorStore.clear();
  }

  size(): number {
    return this.vectorStore.size();
  }

  getAnalytics(): MemoryAnalytics {
    return this.analytics;
  }

  getIsolator(): MemoryIsolator {
    return this.isolator;
  }

  private extractFailureMessages(entries: MemoryEntry[]): string[] {
    return entries
      .filter((e) => e.metadata.error)
      .map((e) => e.metadata.error as string)
      .slice(0, 5);
  }

  private mergeInjectedContext(entries: MemoryEntry[], injectedContext: string[]): MemoryEntry[] {
    const merged: MemoryEntry[] = [...entries];

    for (const text of injectedContext) {
      merged.push({
        id: this.generateId(),
        text,
        metadata: { type: 'injected', relevanceScore: 0.8 },
      });
    }

    return merged;
  }

  private generateId(): string {
    return `ctx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
