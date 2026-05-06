import { SessionStore, type Session } from '../mcp/session-store.js';
import { MemoryRetriever, type RetrievedContext } from '../memory/retriever.js';
import { VectorStore } from '../memory/vector-store.js';
import { EmbeddingService } from '../memory/embedding.js';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export interface MCPContext {
  sessionId: string;
  task: string;
  previousOutputs: Record<Role, unknown>;
  memoryContext: string[];
  metadata: Record<string, unknown>;
}

export interface MCPContextOptions {
  maxMemoryContext?: number;
  includeSessionHistory?: boolean;
}

export class MCPContextProvider {
  private sessionStore: SessionStore;
  private memoryRetriever: MemoryRetriever;
  private vectorStore: VectorStore;
  private embeddingService: EmbeddingService;
  private logger: Logger;
  private defaultOptions: MCPContextOptions;

  constructor(sessionStore: SessionStore, options: MCPContextOptions = {}) {
    this.sessionStore = sessionStore;
    this.memoryRetriever = new MemoryRetriever();
    this.vectorStore = new VectorStore();
    this.embeddingService = new EmbeddingService();
    this.logger = new Logger();
    this.defaultOptions = {
      maxMemoryContext: options.maxMemoryContext ?? 10,
      includeSessionHistory: options.includeSessionHistory ?? true,
    };
  }

  async initialize(): Promise<void> {
    this.logger.info('MCPContextProvider initialized');
  }

  async getContext(
    sessionId: string,
    role: Role,
    options: MCPContextOptions = {}
  ): Promise<MCPContext> {
    const opts = { ...this.defaultOptions, ...options };

    const session = await this.sessionStore.getSession(sessionId);
    if (!session) {
      throw new Error(`Session not found: ${sessionId}`);
    }

    const previousOutputs = this.extractPreviousOutputs(session, role);
    const memoryContext = await this.retrieveMemoryContext(session.task, opts.maxMemoryContext!);

    return {
      sessionId: session.id,
      task: session.task,
      previousOutputs,
      memoryContext,
      metadata: {
        currentStage: session.currentStage,
        completedStages: session.completedStages,
        failedStages: session.failedStages,
        role,
        timestamp: Date.now(),
      },
    };
  }

  private extractPreviousOutputs(session: Session, currentRole: Role): Record<Role, unknown> {
    const roleOrder: Role[] = ['planner', 'analyzer', 'creator', 'tester', 'inspector', 'documenter'];
    const currentIndex = roleOrder.indexOf(currentRole);
    const outputs: Record<Role, unknown> = {} as Record<Role, unknown>;

    for (let i = 0; i < currentIndex; i++) {
      const role = roleOrder[i];
      const roleOutput = session.context[role]?.output;
      if (roleOutput !== undefined) {
        outputs[role] = roleOutput;
      }
    }

    return outputs;
  }

  private async retrieveMemoryContext(task: string, topK: number): Promise<string[]> {
    try {
      const results = await this.memoryRetriever.retrieve(task, topK);
      return results;
    } catch (e) {
      this.logger.warn(`Memory retrieval failed: ${e}`);
      return [];
    }
  }

  async addContextEntry(
    sessionId: string,
    text: string,
    metadata: Record<string, unknown> = {}
  ): Promise<void> {
    const session = await this.sessionStore.getSession(sessionId);
    if (!session) {
      this.logger.warn(`Cannot add context: session not found ${sessionId}`);
      return;
    }

    const enrichedMetadata = {
      ...metadata,
      sessionId,
      task: session.task,
      timestamp: Date.now(),
    };

    await this.memoryRetriever.addContext(text, enrichedMetadata);
  }

  async getContextSummary(sessionId: string): Promise<{
    sessionId: string;
    task: string;
    completedStages: string[];
    currentStage: string;
    contextSize: number;
  }> {
    const session = await this.sessionStore.getSession(sessionId);
    if (!session) {
      throw new Error(`Session not found: ${sessionId}`);
    }

    const roleCount = Object.keys(session.context).filter(
      (key) => session.context[key as Role]?.output !== undefined
    ).length;

    return {
      sessionId: session.id,
      task: session.task,
      completedStages: session.completedStages,
      currentStage: session.currentStage,
      contextSize: roleCount,
    };
  }
}
