import { Logger } from '../utils/logger.js';

export interface EmbeddingOptions {
  model?: string;
  normalize?: boolean;
}

export class EmbeddingService {
  private ollamaUrl: string;
  private logger: Logger;
  private defaultModel: string;

  constructor(ollamaUrl: string = 'http://localhost:11434') {
    this.ollamaUrl = ollamaUrl;
    this.logger = new Logger();
    this.defaultModel = 'nomic-embed-text';
  }

  async generateEmbedding(text: string, options: EmbeddingOptions = {}): Promise<number[]> {
    const model = options.model || this.defaultModel;
    
    this.logger.debug(`Generating embedding with ${model}`);

    try {
      const response = await fetch(`${this.ollamaUrl}/api/embeddings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt: text,
        }),
      });

      if (!response.ok) {
        throw new Error(`Embedding request failed: ${response.status}`);
      }

      const data = await response.json() as { embedding: number[] };
      return data.embedding;
    } catch (e) {
      this.logger.error(`Embedding generation failed: ${e}`);
      throw e;
    }
  }

  async generateBatchEmbeddings(texts: string[], options: EmbeddingOptions = {}): Promise<number[][]> {
    const embeddings: number[][] = [];
    
    for (const text of texts) {
      const embedding = await this.generateEmbedding(text, options);
      embeddings.push(embedding);
    }
    
    return embeddings;
  }

  async generateSparseEmbedding(text: string): Promise<{ index: number; score: number }[]> {
    const words = text.toLowerCase().split(/\s+/);
    const wordCounts = new Map<string, number>();
    
    for (const word of words) {
      const count = wordCounts.get(word) || 0;
      wordCounts.set(word, count + 1);
    }
    
    const sparse: { index: number; score: number }[] = [];
    let idx = 0;
    for (const [word, count] of wordCounts.entries()) {
      if (word.length > 2) {
        sparse.push({ index: idx++, score: count });
      }
    }
    
    return sparse;
  }
}