import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export interface DependencyResolutionMetric {
  taskId: string;
  resolutionTime: number;
  graphSize: number;
  cyclesDetected: number;
  cyclesBroken: number;
  timestamp: number;
}

export interface CoordinationMetric {
  sessionId: string;
  negotiationCount: number;
  negotiationSuccessRate: number;
  signalCount: number;
  conflictCount: number;
  overheadTime: number;
  timestamp: number;
}

export interface RetryPropagationMetric {
  nodeId: string;
  originalRetries: number;
  downstreamAffected: number;
  totalRetryTime: number;
  resolutionSuccess: boolean;
  timestamp: number;
}

export interface ExecutionThroughputMetric {
  sessionId: string;
  totalTasks: number;
  completedTasks: number;
  failedTasks: number;
  parallelTasks: number;
  totalDuration: number;
  throughput: number;
  timestamp: number;
}

export interface PlannerRefinementMetric {
  taskId: string;
  originalPlan: unknown;
  refinedPlan: unknown;
  refinementIterations: number;
  qualityBefore: number;
  qualityAfter: number;
  improvement: number;
  timestamp: number;
}

export interface DistributedCognitionMetrics {
  dependencyResolutions: DependencyResolutionMetric[];
  coordinations: CoordinationMetric[];
  retryPropagations: RetryPropagationMetric[];
  executionThroughputs: ExecutionThroughputMetric[];
  plannerRefinements: PlannerRefinementMetric[];
}

export class CognitionPerformanceMetrics extends EventEmitter {
  private logger: Logger;
  private metrics: DistributedCognitionMetrics;

  constructor() {
    super();
    this.logger = new Logger();
    this.metrics = {
      dependencyResolutions: [],
      coordinations: [],
      retryPropagations: [],
      executionThroughputs: [],
      plannerRefinements: [],
    };
  }

  recordDependencyResolution(metric: Omit<DependencyResolutionMetric, 'timestamp'>): void {
    const fullMetric: DependencyResolutionMetric = { ...metric, timestamp: Date.now() };
    this.metrics.dependencyResolutions.push(fullMetric);
    this.logger.info(
      `Dependency resolution: ${metric.taskId} in ${metric.resolutionTime}ms, ` +
      `graph size: ${metric.graphSize}`
    );
    this.emit('metric:dependencyResolution', fullMetric);
  }

  recordCoordination(metric: Omit<CoordinationMetric, 'timestamp'>): void {
    const fullMetric: CoordinationMetric = { ...metric, timestamp: Date.now() };
    this.metrics.coordinations.push(fullMetric);
    this.logger.info(
      `Coordination: ${metric.sessionId}, negotiations: ${metric.negotiationCount}, ` +
      `success rate: ${(metric.negotiationSuccessRate * 100).toFixed(1)}%`
    );
    this.emit('metric:coordination', fullMetric);
  }

  recordRetryPropagation(metric: Omit<RetryPropagationMetric, 'timestamp'>): void {
    const fullMetric: RetryPropagationMetric = { ...metric, timestamp: Date.now() };
    this.metrics.retryPropagations.push(fullMetric);
    this.logger.info(
      `Retry propagation: ${metric.nodeId}, downstream affected: ${metric.downstreamAffected}`
    );
    this.emit('metric:retryPropagation', fullMetric);
  }

  recordExecutionThroughput(metric: Omit<ExecutionThroughputMetric, 'timestamp' | 'throughput'>): void {
    const throughput =
      metric.totalDuration > 0
        ? metric.completedTasks / (metric.totalDuration / 1000)
        : 0;

    const fullMetric: ExecutionThroughputMetric = {
      ...metric,
      throughput,
      timestamp: Date.now(),
    };

    this.metrics.executionThroughputs.push(fullMetric);
    this.logger.info(
      `Execution throughput: ${metric.completedTasks}/${metric.totalTasks} tasks, ` +
      `${throughput.toFixed(2)} tasks/sec`
    );
    this.emit('metric:executionThroughput', fullMetric);
  }

  recordPlannerRefinement(metric: Omit<PlannerRefinementMetric, 'timestamp' | 'improvement'>): void {
    const improvement = metric.qualityAfter - metric.qualityBefore;

    const fullMetric: PlannerRefinementMetric = {
      ...metric,
      improvement,
      timestamp: Date.now(),
    };

    this.metrics.plannerRefinements.push(fullMetric);
    this.logger.info(
      `Planner refinement: ${metric.taskId}, quality ${metric.qualityBefore.toFixed(2)} -> ${metric.qualityAfter.toFixed(2)}, ` +
      `improvement: ${improvement.toFixed(2)}`
    );
    this.emit('metric:plannerRefinement', fullMetric);
  }

  getAverageDependencyResolutionTime(): number {
    const metrics = this.metrics.dependencyResolutions;
    if (metrics.length === 0) return 0;

    return metrics.reduce((sum, m) => sum + m.resolutionTime, 0) / metrics.length;
  }

  getAverageCoordinationOverhead(): number {
    const metrics = this.metrics.coordinations;
    if (metrics.length === 0) return 0;

    return metrics.reduce((sum, m) => sum + m.overheadTime, 0) / metrics.length;
  }

  getAverageRetryPropagationReduction(): number {
    const metrics = this.metrics.retryPropagations;
    if (metrics.length === 0) return 0;

    const successfulMetrics = metrics.filter((m) => m.resolutionSuccess);
    return successfulMetrics.length / metrics.length;
  }

  getAverageExecutionThroughput(): number {
    const metrics = this.metrics.executionThroughputs;
    if (metrics.length === 0) return 0;

    return metrics.reduce((sum, m) => sum + m.throughput, 0) / metrics.length;
  }

  getAveragePlannerRefinementImprovement(): number {
    const metrics = this.metrics.plannerRefinements;
    if (metrics.length === 0) return 0;

    return metrics.reduce((sum, m) => sum + m.improvement, 0) / metrics.length;
  }

  getAllMetrics(): DistributedCognitionMetrics {
    return {
      dependencyResolutions: [...this.metrics.dependencyResolutions],
      coordinations: [...this.metrics.coordinations],
      retryPropagations: [...this.metrics.retryPropagations],
      executionThroughputs: [...this.metrics.executionThroughputs],
      plannerRefinements: [...this.metrics.plannerRefinements],
    };
  }

  getSummary(): {
    dependencyResolutionCount: number;
    avgDependencyResolutionTime: number;
    coordinationCount: number;
    avgCoordinationOverhead: number;
    retryPropagationCount: number;
    avgRetrySuccessRate: number;
    executionThroughputCount: number;
    avgThroughput: number;
    plannerRefinementCount: number;
    avgRefinementImprovement: number;
  } {
    return {
      dependencyResolutionCount: this.metrics.dependencyResolutions.length,
      avgDependencyResolutionTime: this.getAverageDependencyResolutionTime(),
      coordinationCount: this.metrics.coordinations.length,
      avgCoordinationOverhead: this.getAverageCoordinationOverhead(),
      retryPropagationCount: this.metrics.retryPropagations.length,
      avgRetrySuccessRate: this.getAverageRetryPropagationReduction(),
      executionThroughputCount: this.metrics.executionThroughputs.length,
      avgThroughput: this.getAverageExecutionThroughput(),
      plannerRefinementCount: this.metrics.plannerRefinements.length,
      avgRefinementImprovement: this.getAveragePlannerRefinementImprovement(),
    };
  }

  exportMetrics(): string {
    return JSON.stringify({
      summary: this.getSummary(),
      metrics: this.getAllMetrics(),
    }, null, 2);
  }

  reset(): void {
    this.metrics = {
      dependencyResolutions: [],
      coordinations: [],
      retryPropagations: [],
      executionThroughputs: [],
      plannerRefinements: [],
    };
    this.logger.info('Performance metrics reset');
  }
}
