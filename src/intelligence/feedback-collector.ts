import { Logger } from '../utils/logger.js';

export interface ExecutionFeedback {
  id: string;
  taskId: string;
  sessionId: string;
  role: string;
  stage: string;
  timestamp: number;
  success: boolean;
  retries: number;
  duration: number;
  error?: string;
  errorType?: 'parse' | 'validation' | 'timeout' | 'model' | 'unknown';
  output?: unknown;
  metadata?: Record<string, unknown>;
}

export interface FeedbackConfig {
  maxEntries?: number;
  sessionStorageDir?: string;
}

export class FeedbackCollector {
  private logger: Logger;
  private feedback: ExecutionFeedback[];
  private maxEntries: number;

  constructor(config: FeedbackConfig = {}) {
    this.maxEntries = config.maxEntries ?? 1000;
    this.logger = new Logger();
    this.feedback = [];
  }

  record(feedback: Omit<ExecutionFeedback, 'id' | 'timestamp'>): string {
    const id = `fb_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    
    const entry: ExecutionFeedback = {
      ...feedback,
      id,
      timestamp: Date.now(),
    };

    this.feedback.push(entry);

    if (this.feedback.length > this.maxEntries) {
      this.feedback.shift();
    }

    this.logger.info(`[FeedbackCollector] Recorded: ${feedback.role} → ${feedback.success ? 'success' : 'failure'}`);
    return id;
  }

  recordSuccess(taskId: string, sessionId: string, role: string, stage: string, duration: number, retries: number, output?: unknown): string {
    return this.record({
      taskId,
      sessionId,
      role,
      stage,
      success: true,
      retries,
      duration,
      output,
    });
  }

  recordFailure(
    taskId: string,
    sessionId: string,
    role: string,
    stage: string,
    error: string,
    errorType: ExecutionFeedback['errorType'],
    retries: number,
    duration: number
  ): string {
    return this.record({
      taskId,
      sessionId,
      role,
      stage,
      success: false,
      retries,
      duration,
      error,
      errorType,
    });
  }

  getFeedback(filters?: {
    role?: string;
    success?: boolean;
    errorType?: string;
    since?: number;
  }): ExecutionFeedback[] {
    let result = [...this.feedback];

    if (filters?.role) {
      result = result.filter(f => f.role === filters.role);
    }
    if (filters?.success !== undefined) {
      result = result.filter(f => f.success === filters.success);
    }
    if (filters?.errorType) {
      result = result.filter(f => f.errorType === filters.errorType);
    }
    if (filters?.since) {
      result = result.filter(f => f.timestamp >= filters.since);
    }

    return result;
  }

  getFailedFeedback(since?: number): ExecutionFeedback[] {
    return this.getFeedback({ success: false, since });
  }

  getRoleStats(role: string): {
    total: number;
    success: number;
    failure: number;
    avgRetries: number;
    avgDuration: number;
    failureRate: number;
  } {
    const roleFeedback = this.getFeedback({ role });
    
    if (roleFeedback.length === 0) {
      return { total: 0, success: 0, failure: 0, avgRetries: 0, avgDuration: 0, failureRate: 0 };
    }

    const successes = roleFeedback.filter(f => f.success);
    const failures = roleFeedback.filter(f => !f.success);
    const totalRetries = roleFeedback.reduce((sum, f) => sum + f.retries, 0);
    const totalDuration = roleFeedback.reduce((sum, f) => sum + f.duration, 0);

    return {
      total: roleFeedback.length,
      success: successes.length,
      failure: failures.length,
      avgRetries: totalRetries / roleFeedback.length,
      avgDuration: totalDuration / roleFeedback.length,
      failureRate: failures.length / roleFeedback.length,
    };
  }

  getOverallStats(): {
    total: number;
    success: number;
    failure: number;
    avgRetries: number;
    avgDuration: number;
  } {
    if (this.feedback.length === 0) {
      return { total: 0, success: 0, failure: 0, avgRetries: 0, avgDuration: 0 };
    }

    const successes = this.feedback.filter(f => f.success);
    const failures = this.feedback.filter(f => !f.success);
    const totalRetries = this.feedback.reduce((sum, f) => sum + f.retries, 0);
    const totalDuration = this.feedback.reduce((sum, f) => sum + f.duration, 0);

    return {
      total: this.feedback.length,
      success: successes.length,
      failure: failures.length,
      avgRetries: totalRetries / this.feedback.length,
      avgDuration: totalDuration / this.feedback.length,
    };
  }

  clear(): void {
    this.feedback = [];
    this.logger.info('[FeedbackCollector] Cleared all feedback');
  }

  export(): ExecutionFeedback[] {
    return [...this.feedback];
  }
}

export const feedbackCollector = new FeedbackCollector();