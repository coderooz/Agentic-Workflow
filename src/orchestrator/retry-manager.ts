import { Logger } from '../utils/logger.js';

export interface RetryConfig {
  maxRetries: number;
  baseDelay: number;
  maxDelay: number;
  backoffMultiplier: number;
}

export interface RetryResult {
  shouldRetry: boolean;
  delay: number;
  reason: string;
  attempt: number;
}

export type FailureCategory = 
  | 'EMPTY_OUTPUT'
  | 'INVALID_JSON'
  | 'TIMEOUT'
  | 'CONNECTION_ERROR'
  | 'MODEL_ERROR'
  | 'schema_invalid'
  | 'timeout'
  | 'model_unavailable'
  | 'execution_error'
  | 'validation_failed'
  | 'unknown';

export class RetryManager {
  private config: RetryConfig;
  private logger: Logger;
  private attemptCounts: Map<string, number>;

  constructor(maxRetries: number = 5) {
    this.config = {
      maxRetries,
      baseDelay: 1000,
      maxDelay: 30000,
      backoffMultiplier: 2,
    };
    this.logger = new Logger();
    this.attemptCounts = new Map();
  }

  async executeWithRetry<T>(
    key: string,
    fn: () => Promise<T>,
    onFailure?: (error: string, attempt: number) => Promise<string>
  ): Promise<{ result: T | null; error: string | null; attempts: number }> {
    const attemptKey = `retry_${key}`;
    let attempts = this.attemptCounts.get(attemptKey) || 0;

    while (attempts < this.config.maxRetries) {
      attempts++;
      this.attemptCounts.set(attemptKey, attempts);

      try {
        const result = await fn();
        this.logger.info(`Attempt ${attempts} succeeded for ${key}`);
        return { result, error: null, attempts };
      } catch (e) {
        const error = e instanceof Error ? e.message : String(e);
        this.logger.warn(`Attempt ${attempts} failed: ${error}`);

        if (attempts >= this.config.maxRetries) {
          this.logger.error(`Max retries (${this.config.maxRetries}) reached for ${key}`);
          return { result: null, error, attempts };
        }

        if (onFailure) {
          const feedback = await onFailure(error, attempts);
          this.logger.info(`Feedback for retry: ${feedback}`);
        }

        const delay = this.calculateDelay(attempts);
        await this.sleep(delay);
      }
    }

    return { result: null, error: 'Max retries exceeded', attempts };
  }

  analyzeFailure(error: string): FailureCategory {
    const lowerError = error.toLowerCase();

    if (lowerError.includes('empty') || lowerError.includes('no output')) {
      return 'EMPTY_OUTPUT';
    }
    if (lowerError.includes('invalid') && lowerError.includes('json')) {
      return 'INVALID_JSON';
    }
    if (lowerError.includes('timeout') || lowerError.includes('timed out') || lowerError.includes('aborted')) {
      return 'TIMEOUT';
    }
    if (lowerError.includes('connection') || lowerError.includes('econnrefused') || lowerError.includes('fetch failed')) {
      return 'CONNECTION_ERROR';
    }
    if (lowerError.includes('model') || lowerError.includes('not found') || lowerError.includes('404')) {
      return 'MODEL_ERROR';
    }
    if (lowerError.includes('json') || lowerError.includes('parse')) {
      return 'schema_invalid';
    }
    if (lowerError.includes('validation') || lowerError.includes('invalid')) {
      return 'validation_failed';
    }
    if (lowerError.includes('error') || lowerError.includes('failed')) {
      return 'execution_error';
    }

    return 'unknown';
  }

  getRetryResult(error: string, currentAttempt: number): RetryResult {
    const category = this.analyzeFailure(error);
    const shouldRetry = currentAttempt < this.config.maxRetries;
    const delay = this.calculateDelay(currentAttempt);

    const reasonMap: Record<FailureCategory, string> = {
      EMPTY_OUTPUT: 'Empty model output. Provide more context or different prompt.',
      INVALID_JSON: 'Invalid JSON. Ensure output is valid JSON format.',
      TIMEOUT: 'Request timed out. Increase timeout or simplify prompt.',
      CONNECTION_ERROR: 'Connection error. Check Ollama is running.',
      MODEL_ERROR: 'Model error. Try different model.',
      schema_invalid: 'Schema validation failed. Parse JSON output correctly.',
      timeout: 'Request timed out. Consider increasing timeout.',
      model_unavailable: 'Model not available. Trying fallback model.',
      execution_error: 'Execution error occurred. Retrying...',
      validation_failed: 'Validation failed. Check output format.',
      unknown: `Unknown error: ${error}`,
    };

    return {
      shouldRetry,
      delay,
      reason: reasonMap[category],
      attempt: currentAttempt,
    };
  }

  private calculateDelay(attempt: number): number {
    const delay = this.config.baseDelay * Math.pow(this.config.backoffMultiplier, attempt - 1);
    return Math.min(delay, this.config.maxDelay);
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  resetAttempts(key?: string): void {
    if (key) {
      this.attemptCounts.delete(`retry_${key}`);
    } else {
      this.attemptCounts.clear();
    }
  }

  getAttemptCount(key: string): number {
    return this.attemptCounts.get(`retry_${key}`) || 0;
  }
}