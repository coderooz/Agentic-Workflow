import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import { FeedbackCollector, feedbackCollector } from './feedback-collector.js';
import { PatternDetector, patternDetector } from './pattern-detector.js';
import { PromptOptimizer, promptOptimizer } from './prompt-optimizer.js';
import { PerformanceTracker, performanceTracker } from './performance-tracker.js';
import type { Role } from '../roles/planner/types.js';
import type { ExecutionFeedback } from './feedback-collector.js';

export interface LearningConfig {
  autoOptimize?: boolean;
  optimizeThreshold?: number;
  minPatternsForOptimization?: number;
}

export interface LearningResult {
  patternsAnalyzed: number;
  optimizationsApplied: number;
  performanceImproved: boolean;
  recommendations: string[];
}

export class LearningEngine extends EventEmitter {
  private logger: Logger;
  private feedbackCollector: FeedbackCollector;
  private patternDetector: PatternDetector;
  private promptOptimizer: PromptOptimizer;
  private performanceTracker: PerformanceTracker;
  private config: LearningConfig;
  private analysisInterval?: NodeJS.Timeout;

  constructor(config: LearningConfig = {}) {
    super();

    this.config = {
      autoOptimize: config.autoOptimize ?? false,
      optimizeThreshold: config.optimizeThreshold ?? 3,
      minPatternsForOptimization: config.minPatternsForOptimization ?? 2,
    };

    this.feedbackCollector = feedbackCollector;
    this.patternDetector = patternDetector;
    this.promptOptimizer = promptOptimizer;
    this.performanceTracker = performanceTracker;
    this.logger = new Logger();
  }

  initialize(): void {
    this.logger.info('[LearningEngine] Initialized');
    this.emit('initialized');
  }

  recordExecution(feedback: {
    taskId: string;
    sessionId: string;
    role: Role;
    stage: string;
    success: boolean;
    retries: number;
    duration: number;
    error?: string;
  }): void {
    if (feedback.success) {
      this.feedbackCollector.recordSuccess(
        feedback.taskId,
        feedback.sessionId,
        feedback.role,
        feedback.stage,
        feedback.duration,
        feedback.retries
      );
      this.performanceTracker.recordSuccess(
        feedback.stage,
        feedback.role,
        feedback.duration,
        feedback.retries
      );
    } else {
      const errorType = this.classifyError(feedback.error || 'Unknown error');
      
      this.feedbackCollector.recordFailure(
        feedback.taskId,
        feedback.sessionId,
        feedback.role,
        feedback.stage,
        feedback.error || 'Unknown error',
        errorType,
        feedback.retries,
        feedback.duration
      );
      this.performanceTracker.recordFailure(
        feedback.stage,
        feedback.role,
        feedback.duration,
        feedback.retries
      );
    }

    this.emit('execution:recorded', feedback);
  }

  private classifyError(error: string): ExecutionFeedback['errorType'] {
    const errorLower = error.toLowerCase();
    
    if (errorLower.includes('json') || errorLower.includes('parse')) {
      return 'parse';
    }
    if (errorLower.includes('valid') || errorLower.includes('field')) {
      return 'validation';
    }
    if (errorLower.includes('timeout')) {
      return 'timeout';
    }
    if (errorLower.includes('model') || errorLower.includes('ollama')) {
      return 'model';
    }
    return 'unknown';
  }

  analyzeAndOptimize(): LearningResult {
    const feedbackList = this.feedbackCollector.getFailedFeedback();
    const patterns = this.patternDetector.analyze(feedbackList);

    let optimizationsApplied = 0;

    if (patterns.length >= (this.config.minPatternsForOptimization || 2)) {
      for (const role of ['planner', 'analyzer', 'creator'] as Role[]) {
        const optimization = this.promptOptimizer.optimize(role, patterns);
        if (optimization) {
          optimizationsApplied++;
          this.logger.info(`[LearningEngine] Applied optimization for ${role}: ${optimization.reason}`);
          this.emit('optimization:applied', { role, optimization });
        }
      }
    }

    const overallPerf = this.performanceTracker.getOverallPerformance();
    const recommendations = this.performanceTracker.getRecommendations();

    this.logger.info(`[LearningEngine] Analysis complete: ${patterns.length} patterns, ${optimizationsApplied} optimizations`);

    return {
      patternsAnalyzed: patterns.length,
      optimizationsApplied,
      performanceImproved: overallPerf.successRate > 0.7,
      recommendations,
    };
  }

  getRoleStats(role: string): {
    feedback: ReturnType<FeedbackCollector['getRoleStats']>;
    patterns: ReturnType<PatternDetector['getRolePatterns']>;
    performance: ReturnType<PerformanceTracker['getStagePerformance']>;
  } {
    return {
      feedback: this.feedbackCollector.getRoleStats(role),
      patterns: this.patternDetector.getRolePatterns(role),
      performance: this.performanceTracker.getStagePerformance(role),
    };
  }

  getOverallStats(): {
    feedback: ReturnType<FeedbackCollector['getOverallStats']>;
    performance: ReturnType<PerformanceTracker['getOverallPerformance']>;
    recommendations: string[];
  } {
    return {
      feedback: this.feedbackCollector.getOverallStats(),
      performance: this.performanceTracker.getOverallPerformance(),
      recommendations: this.performanceTracker.getRecommendations(),
    };
  }

  getCurrentPrompt(role: Role): string {
    return this.promptOptimizer.getPrompt(role);
  }

  rollbackPrompt(role: Role, toVersion?: number): boolean {
    return this.promptOptimizer.rollback(role, toVersion);
  }

  startAutoAnalysis(intervalMs: number = 60000): void {
    if (this.analysisInterval) {
      clearInterval(this.analysisInterval);
    }

    this.analysisInterval = setInterval(() => {
      this.analyzeAndOptimize();
    }, intervalMs);

    this.logger.info(`[LearningEngine] Started auto-analysis every ${intervalMs}ms`);
  }

  stopAutoAnalysis(): void {
    if (this.analysisInterval) {
      clearInterval(this.analysisInterval);
      this.analysisInterval = undefined;
      this.logger.info('[LearningEngine] Stopped auto-analysis');
    }
  }

  export(): {
    feedback: ExecutionFeedback[];
    patterns: ReturnType<PatternDetector['export']>;
    prompts: Record<Role, ReturnType<PromptOptimizer['getVersionHistory']>>;
    performance: ReturnType<PerformanceTracker['export']>;
  } {
    const prompts: Record<Role, any> = {} as Record<Role, any>;
    
    for (const role of ['planner', 'analyzer', 'creator', 'tester', 'inspector', 'documenter'] as Role[]) {
      prompts[role] = this.promptOptimizer.getVersionHistory(role);
    }

    return {
      feedback: this.feedbackCollector.export(),
      patterns: this.patternDetector.export(),
      prompts,
      performance: this.performanceTracker.export(),
    };
  }
}

export const learningEngine = new LearningEngine();