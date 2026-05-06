import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export interface RefinementIteration {
  iteration: number;
  reviewer: Role;
  original: unknown;
  refined: unknown;
  changes: string[];
  approved: boolean;
  timestamp: number;
}

export interface RefinementResult {
  finalOutput: unknown;
  iterations: RefinementIteration[];
  approvedBy: Role[];
  rejectedBy: Role[];
  totalIterations: number;
  qualityScore: number;
}

export interface RefinementConfig {
  maxIterations: number;
  approvalThreshold: number;
  reviewers: Role[];
}

const DEFAULT_REFINEMENT_CONFIG: RefinementConfig = {
  maxIterations: 3,
  approvalThreshold: 2,
  reviewers: ['analyzer', 'inspector', 'tester'],
};

export class CollaborativeRefinementLoop extends EventEmitter {
  private logger: Logger;
  private config: RefinementConfig;

  constructor(config: Partial<RefinementConfig> = {}) {
    super();
    this.logger = new Logger();
    this.config = { ...DEFAULT_REFINEMENT_CONFIG, ...config };
  }

  async refine(
    originalOutput: unknown,
    role: Role,
    context: Record<string, unknown>,
    reviewCallback: (
      output: unknown,
      reviewer: Role,
      context: Record<string, unknown>
    ) => Promise<{ approved: boolean; changes: string[]; refined?: unknown }>
  ): Promise<RefinementResult> {
    this.logger.info(`Starting collaborative refinement for ${role} output`);

    let currentOutput = originalOutput;
    const iterations: RefinementIteration[] = [];
    const approvedBy: Role[] = [];
    const rejectedBy: Role[] = [];

    for (const reviewer of this.config.reviewers) {
      if (iterations.length >= this.config.maxIterations) {
        this.logger.warn(`Max iterations (${this.config.maxIterations}) reached`);
        break;
      }

      const review = await reviewCallback(currentOutput, reviewer, context);

      const iteration: RefinementIteration = {
        iteration: iterations.length + 1,
        reviewer,
        original: currentOutput,
        refined: review.refined || currentOutput,
        changes: review.changes,
        approved: review.approved,
        timestamp: Date.now(),
      };

      iterations.push(iteration);

      if (review.approved) {
        approvedBy.push(reviewer);
        this.logger.info(`[${reviewer}] Approved refinement iteration ${iteration.iteration}`);
      } else {
        rejectedBy.push(reviewer);
        this.logger.info(`[${reviewer}] Rejected refinement iteration ${iteration.iteration}`);

        if (review.refined) {
          currentOutput = review.refined;
        }
      }

      this.emit('refinement:iteration', { iteration, reviewer });
    }

    const qualityScore = this.calculateQualityScore(iterations, approvedBy.length, rejectedBy.length);

    const result: RefinementResult = {
      finalOutput: currentOutput,
      iterations,
      approvedBy,
      rejectedBy,
      totalIterations: iterations.length,
      qualityScore,
    };

    this.logger.info(
      `Refinement complete: ${result.totalIterations} iterations, ` +
      `quality: ${result.qualityScore.toFixed(2)}`
    );

    this.emit('refinement:complete', result);

    return result;
  }

  private calculateQualityScore(
    iterations: RefinementIteration[],
    approvedCount: number,
    rejectedCount: number
  ): number {
    if (iterations.length === 0) return 1.0;

    const approvalRatio = approvedCount / this.config.reviewers.length;
    const iterationEfficiency = 1 - (rejectedCount / this.config.reviewers.length) * 0.5;

    const changeDepth = iterations.reduce((sum, iter) => {
      return sum + (iter.changes.length > 0 ? 0.1 : 0);
    }, 0);

    return Math.min(1, approvalRatio * 0.5 + iterationEfficiency * 0.3 + (1 - changeDepth) * 0.2);
  }

  getConfig(): RefinementConfig {
    return { ...this.config };
  }

  setConfig(config: Partial<RefinementConfig>): void {
    this.config = { ...this.config, ...config };
  }
}
