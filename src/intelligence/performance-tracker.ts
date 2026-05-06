import { Logger } from '../utils/logger.js';

export interface PerformanceMetric {
  timestamp: number;
  stage: string;
  role: string;
  duration: number;
  retries: number;
  success: boolean;
}

export interface StagePerformance {
  role: string;
  totalExecutions: number;
  successCount: number;
  failureCount: number;
  successRate: number;
  avgDuration: number;
  avgRetries: number;
  minDuration: number;
  maxDuration: number;
  lastExecution: number;
}

export interface ModelPerformance {
  model: string;
  role: string;
  totalExecutions: number;
  successCount: number;
  avgDuration: number;
  successRate: number;
}

export interface OverallPerformance {
  totalTasks: number;
  successCount: number;
  failureCount: number;
  successRate: number;
  avgStageDuration: number;
  avgRetries: number;
}

export class PerformanceTracker {
  private logger: Logger;
  private metrics: PerformanceMetric[];
  private maxMetrics: number;
  private modelRoleMap: Map<string, string>;

  constructor(maxMetrics: number = 1000) {
    this.maxMetrics = maxMetrics;
    this.metrics = [];
    this.modelRoleMap = new Map();
    this.logger = new Logger();
  }

  record(metric: Omit<PerformanceMetric, 'timestamp'>): void {
    this.metrics.push({
      ...metric,
      timestamp: Date.now(),
    });

    if (this.metrics.length > this.maxMetrics) {
      this.metrics.shift();
    }
  }

  recordSuccess(stage: string, role: string, duration: number, retries: number): void {
    this.record({ stage, role, duration, retries, success: true });
  }

  recordFailure(stage: string, role: string, duration: number, retries: number): void {
    this.record({ stage, role, duration, retries, success: false });
  }

  registerModelRole(model: string, role: string): void {
    this.modelRoleMap.set(model, role);
  }

  getStagePerformance(role: string): StagePerformance | null {
    const stageMetrics = this.metrics.filter(m => m.role === role);

    if (stageMetrics.length === 0) {
      return null;
    }

    const successes = stageMetrics.filter(m => m.success);
    const failures = stageMetrics.filter(m => !m.success);
    const durations = stageMetrics.map(m => m.duration);
    const retries = stageMetrics.map(m => m.retries);

    return {
      role,
      totalExecutions: stageMetrics.length,
      successCount: successes.length,
      failureCount: failures.length,
      successRate: successes.length / stageMetrics.length,
      avgDuration: durations.reduce((a, b) => a + b, 0) / stageMetrics.length,
      avgRetries: retries.reduce((a, b) => a + b, 0) / stageMetrics.length,
      minDuration: Math.min(...durations),
      maxDuration: Math.max(...durations),
      lastExecution: stageMetrics[stageMetrics.length - 1].timestamp,
    };
  }

  getAllStagePerformance(): StagePerformance[] {
    const roles = [...new Set(this.metrics.map(m => m.role))];
    const results: StagePerformance[] = [];

    for (const role of roles) {
      const perf = this.getStagePerformance(role);
      if (perf) {
        results.push(perf);
      }
    }

    return results.sort((a, b) => b.successRate - a.successRate);
  }

  getModelPerformance(model: string): ModelPerformance | null {
    const role = this.modelRoleMap.get(model);
    if (!role) return null;

    const modelMetrics = this.metrics.filter(m => m.role === role);
    if (modelMetrics.length === 0) return null;

    const successes = modelMetrics.filter(m => m.success);
    const durations = modelMetrics.map(m => m.duration);

    return {
      model,
      role,
      totalExecutions: modelMetrics.length,
      successCount: successes.length,
      avgDuration: durations.reduce((a, b) => a + b, 0) / modelMetrics.length,
      successRate: successes.length / modelMetrics.length,
    };
  }

  getOverallPerformance(): OverallPerformance {
    if (this.metrics.length === 0) {
      return {
        totalTasks: 0,
        successCount: 0,
        failureCount: 0,
        successRate: 0,
        avgStageDuration: 0,
        avgRetries: 0,
      };
    }

    const successes = this.metrics.filter(m => m.success);
    const failures = this.metrics.filter(m => !m.success);
    const durations = this.metrics.map(m => m.duration);
    const retries = this.metrics.map(m => m.retries);

    return {
      totalTasks: this.metrics.length,
      successCount: successes.length,
      failureCount: failures.length,
      successRate: successes.length / this.metrics.length,
      avgStageDuration: durations.reduce((a, b) => a + b, 0) / this.metrics.length,
      avgRetries: retries.reduce((a, b) => a + b, 0) / this.metrics.length,
    };
  }

  getRecommendations(): string[] {
    const recommendations: string[] = [];
    const stagePerf = this.getAllStagePerformance();

    for (const perf of stagePerf) {
      if (perf.successRate < 0.7) {
        recommendations.push(`Role ${perf.role} has low success rate (${(perf.successRate * 100).toFixed(1)}%) - consider prompt optimization`);
      }
      
      if (perf.avgRetries > 2) {
        recommendations.push(`Role ${perf.role} has high retry count (${perf.avgRetries.toFixed(1)}) - consider timeout adjustment`);
      }
      
      if (perf.avgDuration > 60000) {
        recommendations.push(`Role ${perf.role} has slow execution (${(perf.avgDuration / 1000).toFixed(1)}s) - consider model change`);
      }
    }

    if (recommendations.length === 0) {
      recommendations.push('All stages performing within acceptable parameters');
    }

    return recommendations;
  }

  export(): PerformanceMetric[] {
    return [...this.metrics];
  }

  clear(): void {
    this.metrics = [];
    this.logger.info('[PerformanceTracker] Cleared all metrics');
  }
}

export const performanceTracker = new PerformanceTracker();