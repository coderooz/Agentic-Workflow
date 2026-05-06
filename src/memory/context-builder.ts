import { MemoryRetriever, type RetrievedContext } from './retriever.js';
import { Logger } from '../utils/logger.js';

export interface ContextBuildOptions {
  maxTokens?: number;
  includeMetadata?: boolean;
}

export interface BuildContextResult {
  context: string;
  sources: RetrievedContext[];
  tokenCount: number;
}

export class ContextBuilder {
  private retriever: MemoryRetriever;
  private logger: Logger;
  private averageTokensPerWord: number;

  constructor() {
    this.retriever = new MemoryRetriever();
    this.logger = new Logger();
    this.averageTokensPerWord = 1.33;
  }

  async buildContext(
    query: string,
    taskContext: Record<string, unknown>,
    options: ContextBuildOptions = {}
  ): Promise<BuildContextResult> {
    const topK = options.maxTokens ? Math.ceil(options.maxTokens / 50) : 5;
    
    this.logger.info(`Building context for query: ${query}`);

    const retrievedContexts = await this.retriever.retrieve(query, topK);

    const taskContextStr = this.serializeTaskContext(taskContext);
    const combinedContext = [...retrievedContexts, taskContextStr];

    const context = combinedContext.join('\n\n---\n\n');
    const tokenCount = this.estimateTokens(context);

    this.logger.info(`Built context with ~${tokenCount} tokens`);

    return {
      context,
      sources: retrievedContexts.map((text, i) => ({
        text,
        score: 1 - i * 0.1,
        metadata: { index: i },
      })),
      tokenCount,
    };
  }

  async addProjectContext(
    projectFiles: Array<{ path: string; content: string }>
  ): Promise<void> {
    this.logger.info(`Adding ${projectFiles.length} project files to context`);

    for (const file of projectFiles) {
      const context = `File: ${file.path}\n${file.content}`;
      await this.retriever.addContext(context, { type: 'project_file', path: file.path });
    }
  }

  async addDocumentationContext(
    docs: Array<{ title: string; content: string }>
  ): Promise<void> {
    this.logger.info(`Adding ${docs.length} documentation entries to context`);

    for (const doc of docs) {
      await this.retriever.addContext(doc.content, { type: 'documentation', title: doc.title });
    }
  }

  async addErrorContext(
    error: string,
    resolution: string
  ): Promise<void> {
    const context = `Error: ${error}\nResolution: ${resolution}`;
    await this.retriever.addContext(context, { type: 'error_resolution' });
  }

  clear(): Promise<void> {
    return this.retriever.clear();
  }

  size(): number {
    return this.retriever.size();
  }

  private serializeTaskContext(context: Record<string, unknown>): string {
    const lines: string[] = ['Task Context:'];
    
    for (const [key, value] of Object.entries(context)) {
      if (value !== null && value !== undefined) {
        lines.push(`  ${key}: ${JSON.stringify(value)}`);
      }
    }
    
    return lines.join('\n');
  }

  private estimateTokens(text: string): number {
    const wordCount = text.split(/\s+/).length;
    return Math.ceil(wordCount * this.averageTokensPerWord);
  }
}