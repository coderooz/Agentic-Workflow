import { Role } from '../roles/planner/types.js';
import { Logger } from '../utils/logger.js';

export interface ExecutionOptions {
  temperature?: number;
  topP?: number;
  topK?: number;
  repeatPenalty?: number;
  seed?: number;
}

export interface ExecutionResult {
  response: string;
  done: boolean;
  context: number;
  totalDuration: number;
  loadDuration: number;
  promptEvalCount: number;
  evalCount: number;
}

export class ExecutionEngine {
  private ollamaUrl: string;
  private logger: Logger;

  constructor(ollamaUrl: string = 'http://localhost:11434', logger?: Logger) {
    this.ollamaUrl = ollamaUrl;
    this.logger = logger || new Logger();
  }

  async execute(
    role: Role,
    prompt: string,
    model?: string,
    timeout: number = 60000,
    options: ExecutionOptions = {}
  ): Promise<unknown> {
    const actualModel = model || this.getModelForRole(role);
    
    this.logger.info(`Executing ${role} with model ${actualModel}`);

    const response = await this.makeRequest(actualModel, prompt, timeout, {
      temperature: options.temperature ?? 0.1,
      topP: options.topP ?? 0.9,
      topK: options.topK ?? 40,
      repeatPenalty: options.repeatPenalty ?? 1.1,
      seed: options.seed,
    });

    this.logger.debug(`[ExecutionEngine] Raw Ollama response: ${JSON.stringify(response).substring(0, 500)}`);
    this.logger.info(`[ExecutionEngine] Raw response for ${role}: length=${response.response?.length}, preview=${response.response?.substring(0, 100)}`);

    const modelOutput = this.extractModelOutput(response);
    return this.parseOutput(role, modelOutput);
  }

  private extractModelOutput(response: unknown): string {
    if (!response) {
      this.logger.warn('[ExecutionEngine] Null/undefined response');
      return '';
    }

    if (typeof response === 'string') {
      return response;
    }

    if (typeof response !== 'object') {
      this.logger.warn(`[ExecutionEngine] Invalid response type: ${typeof response}`);
      return '';
    }

    const r = response as Record<string, unknown>;

    if (typeof r.response === 'string') {
      return r.response;
    }

    if (r.message && typeof r.message === 'object' && typeof (r.message as Record<string, unknown>).content === 'string') {
      return (r.message as Record<string, unknown>).content as string;
    }

    if (typeof r.output === 'string') {
      return r.output;
    }

    this.logger.warn(`[ExecutionEngine] Unknown response keys: ${Object.keys(r).join(',')}`);
    return '';
  }

  private async makeRequest(
    model: string,
    prompt: string,
    timeout: number,
    options: ExecutionOptions
  ): Promise<ExecutionResult> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(`${this.ollamaUrl}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          options: {
            temperature: options.temperature,
            top_p: options.topP,
            top_k: options.topK,
            repeat_penalty: options.repeatPenalty,
            seed: options.seed,
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Ollama request failed: ${response.status}`);
      }

      const data = await response.json();
      
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid Ollama response: not an object');
      }

      const result = data as ExecutionResult;
      
      if (result.done === undefined) {
        this.logger.warn('[ExecutionEngine] Response missing "done" field - possible streaming response');
      }

      return result;
    } catch (e) {
      clearTimeout(timeoutId);
      throw e;
    }
  }

  private getModelForRole(role: Role): string {
    const modelMap: Record<Role, string> = {
      planner: 'qwen2.5-coder:7b',
      analyzer: 'qwen2.5-coder:7b',
      creator: 'qwen2.5-coder:7b',
      tester: 'qwen2.5-coder:3b',
      inspector: 'qwen2.5-coder:7b',
      documenter: 'qwen2.5-coder:7b',
    };
    return modelMap[role] || 'qwen2.5-coder:7b';
  }

  private parseOutput(role: Role, output: string): unknown {
    if (typeof output !== 'string') {
      this.logger.warn(`[ExecutionEngine] INVALID_OUTPUT_TYPE for ${role}: received=${typeof output}`);
      return { role, error: 'INVALID_OUTPUT_TYPE', received: typeof output };
    }
    
    const cleaned = output.trim();
    
    if (!cleaned) {
      this.logger.warn(`[ExecutionEngine] EMPTY_OUTPUT for ${role}`);
      return { role, error: 'EMPTY_OUTPUT' };
    }
    
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        this.logger.info(`[ExecutionEngine] Parsed JSON for ${role}: keys=${Object.keys(parsed).join(',')}`);
        return parsed;
      } catch (e) {
        this.logger.warn(`[ExecutionEngine] Failed to parse JSON for ${role}: ${e}`);
      }
    }
    
    return { raw: cleaned, role };
  }

  async generateEmbedding(text: string, model: string = 'nomic-embed-text'): Promise<number[]> {
    const response = await fetch(`${this.ollamaUrl}/api/embeddings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, prompt: text }),
    });

    if (!response.ok) {
      throw new Error(`Embedding request failed: ${response.status}`);
    }

    const data = await response.json() as { embedding: number[] };
    return data.embedding;
  }
}