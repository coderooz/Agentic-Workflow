import { Logger } from '../utils/logger.js';

export interface VectorEntry {
  id: string;
  embedding: number[];
  text: string;
  metadata: Record<string, unknown>;
}

export interface VectorStoreOptions {
  dimension?: number;
  metric?: 'cosine' | 'euclidean' | 'dot';
}

export class VectorStore {
  private entries: Map<string, VectorEntry>;
  private logger: Logger;
  private options: VectorStoreOptions;

  constructor(options: VectorStoreOptions = {}) {
    this.entries = new Map();
    this.logger = new Logger();
    this.options = {
      dimension: options.dimension || 768,
      metric: options.metric || 'cosine',
    };
  }

  async add(entry: VectorEntry): Promise<void> {
    this.entries.set(entry.id, entry);
    this.logger.debug(`Added vector entry: ${entry.id}`);
  }

  async addBatch(entries: VectorEntry[]): Promise<void> {
    for (const entry of entries) {
      await this.add(entry);
    }
    this.logger.info(`Added ${entries.length} vector entries`);
  }

  async search(queryEmbedding: number[], topK: number = 10): Promise<VectorEntry[]> {
    const scores: { id: string; score: number; entry: VectorEntry }[] = [];

    for (const [id, entry] of this.entries.entries()) {
      const score = this.calculateSimilarity(queryEmbedding, entry.embedding);
      scores.push({ id, score, entry });
    }

    scores.sort((a, b) => b.score - a.score);
    return scores.slice(0, topK).map((s) => s.entry);
  }

  async delete(id: string): Promise<boolean> {
    const deleted = this.entries.delete(id);
    if (deleted) {
      this.logger.debug(`Deleted vector entry: ${id}`);
    }
    return deleted;
  }

  async get(id: string): Promise<VectorEntry | undefined> {
    return this.entries.get(id);
  }

  async getAll(): Promise<VectorEntry[]> {
    return Array.from(this.entries.values());
  }

  async clear(): Promise<void> {
    this.entries.clear();
    this.logger.info('Cleared vector store');
  }

  size(): number {
    return this.entries.size;
  }

  private calculateSimilarity(a: number[], b: number[]): number {
    if (this.options.metric === 'cosine') {
      return this.cosineSimilarity(a, b);
    } else if (this.options.metric === 'euclidean') {
      return 1 / (1 + this.euclideanDistance(a, b));
    } else {
      return this.dotProduct(a, b);
    }
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
    const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
    const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
    
    if (magA === 0 || magB === 0) return 0;
    return dotProduct / (magA * magB);
  }

  private euclideanDistance(a: number[], b: number[]): number {
    return Math.sqrt(a.reduce((sum, val, i) => sum + Math.pow(val - b[i], 2), 0));
  }

  private dotProduct(a: number[], b: number[]): number {
    return a.reduce((sum, val, i) => sum + val * b[i], 0);
  }
}