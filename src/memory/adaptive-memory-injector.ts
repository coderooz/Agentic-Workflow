import type { MemoryEntry } from './memory-scorer.js';
import type { Role } from '../roles/planner/types.js';
import { Logger } from '../utils/logger.js';

export interface InjectionContext {
  role: Role;
  taskType: string;
  retryCount: number;
  stage: string;
  previousFailures: string[];
}

export interface InjectionOptions {
  maxFailures?: number;
  maxSuccesses?: number;
  maxInstructions?: number;
  failureWeight?: number;
}

const DEFAULT_INJECTION_OPTIONS: InjectionOptions = {
  maxFailures: 3,
  maxSuccesses: 5,
  maxInstructions: 2,
  failureWeight: 0.7,
};

const ROLE_INJECTION_PROFILES: Record<Role, { includeFailures: boolean; includeSuccesses: boolean; includeInstructions: boolean }> = {
  planner: { includeFailures: true, includeSuccesses: true, includeInstructions: true },
  analyzer: { includeFailures: true, includeSuccesses: true, includeInstructions: false },
  creator: { includeFailures: true, includeSuccesses: true, includeInstructions: true },
  tester: { includeFailures: true, includeSuccesses: true, includeInstructions: true },
  inspector: { includeFailures: true, includeSuccesses: false, includeInstructions: true },
  documenter: { includeFailures: false, includeSuccesses: true, includeInstructions: true },
};

export class AdaptiveMemoryInjector {
  private logger: Logger;
  private options: InjectionOptions;

  constructor(options: InjectionOptions = {}) {
    this.logger = new Logger();
    this.options = { ...DEFAULT_INJECTION_OPTIONS, ...options };
  }

  inject(entries: MemoryEntry[], context: InjectionContext, options: InjectionOptions = {}): string[] {
    const opts = { ...this.options, ...options };
    const profile = ROLE_INJECTION_PROFILES[context.role];

    this.logger.info(`Adaptive memory injection for role: ${context.role}, retries: ${context.retryCount}`);

    const failures = entries.filter(
      (e) => e.metadata.success === false || !!e.metadata.error
    );

    const successes = entries.filter(
      (e) => e.metadata.success === true
    );

    const instructions = entries.filter(
      (e) => e.metadata.type === 'instruction' || e.metadata.type === 'guideline'
    );

    const selected: string[] = [];

    if (profile.includeFailures && failures.length > 0) {
      const relevantFailures = this.filterByRelevance(failures, context);
      const topFailures = relevantFailures.slice(0, opts.maxFailures);

      for (const failure of topFailures) {
        const formatted = this.formatFailureContext(failure);
        selected.push(formatted);
      }
    }

    if (profile.includeSuccesses && successes.length > 0) {
      const relevantSuccesses = this.filterByRelevance(successes, context);
      const topSuccesses = relevantSuccesses.slice(0, opts.maxSuccesses);

      for (const success of topSuccesses) {
        const formatted = this.formatSuccessContext(success);
        selected.push(formatted);
      }
    }

    if (profile.includeInstructions && instructions.length > 0) {
      const topInstructions = instructions.slice(0, opts.maxInstructions);

      for (const instruction of topInstructions) {
        selected.push(instruction.text);
      }
    }

    if (context.retryCount > 0) {
      const retryBoost = this.generateRetryContext(context);
      if (retryBoost) {
        selected.unshift(retryBoost);
      }
    }

    this.logger.info(`Injected ${selected.length} context entries for ${context.role}`);

    return selected;
  }

  private filterByRelevance(entries: MemoryEntry[], context: InjectionContext): MemoryEntry[] {
    return entries
      .map((entry) => ({
        entry,
        relevance: this.calculateRelevance(entry, context),
      }))
      .sort((a, b) => b.relevance - a.relevance)
      .map((item) => item.entry);
  }

  private calculateRelevance(entry: MemoryEntry, context: InjectionContext): number {
    let score = 0;

    if (entry.metadata.role === context.role) {
      score += 0.4;
    }

    if (entry.metadata.stage === context.stage) {
      score += 0.3;
    }

    const retries = (entry.metadata.retries as number) || 0;
    if (context.retryCount > 0 && retries > 0) {
      score += 0.2;
    }

    const text = entry.text.toLowerCase();
    const taskTerms = context.taskType.toLowerCase().split(/\s+/).filter((t) => t.length > 3);
    for (const term of taskTerms) {
      if (text.includes(term)) {
        score += 0.1;
      }
    }

    return score;
  }

  private formatFailureContext(entry: MemoryEntry): string {
    const role = entry.metadata.role || 'unknown';
    const stage = entry.metadata.stage || 'unknown';
    const error = entry.metadata.error || 'Unknown error';
    const retries = entry.metadata.retries || 0;

    return `[Previous Failure: ${role} @ ${stage}]\nError: ${error}\nRetries: ${retries}\nContext: ${entry.text.substring(0, 500)}`;
  }

  private formatSuccessContext(entry: MemoryEntry): string {
    const role = entry.metadata.role || 'unknown';
    const stage = entry.metadata.stage || 'unknown';

    return `[Previous Success: ${role} @ ${stage}]\n${entry.text.substring(0, 500)}`;
  }

  private generateRetryContext(context: InjectionContext): string | null {
    if (context.previousFailures.length === 0) {
      return null;
    }

    const failures = context.previousFailures.slice(0, 3).join('; ');

    return `[Retry Context: ${context.retryCount} retries detected]\nPrevious errors: ${failures}\nAvoid repeating these patterns.`;
  }

  setOptions(options: InjectionOptions): void {
    this.options = { ...this.options, ...options };
  }
}
