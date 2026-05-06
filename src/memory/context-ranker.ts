import { MemoryScoringEngine, type MemoryEntry, type MemoryScore } from './memory-scorer.js';
import type { Role } from '../roles/planner/types.js';
import { Logger } from '../utils/logger.js';

export interface RankedMemory extends MemoryEntry {
  score: MemoryScore;
  rank: number;
}

export interface RankingOptions {
  topK?: number;
  currentRole?: Role;
  minScore?: number;
  failurePriority?: boolean;
}

const DEFAULT_RANKING_OPTIONS: RankingOptions = {
  topK: 10,
  minScore: 0.1,
  failurePriority: true,
};

export class ContextRanker {
  private scoringEngine: MemoryScoringEngine;
  private logger: Logger;

  constructor(scorer?: MemoryScoringEngine) {
    this.scoringEngine = scorer || new MemoryScoringEngine();
    this.logger = new Logger();
  }

  rank(entries: MemoryEntry[], query: string, options: RankingOptions = {}): RankedMemory[] {
    const opts = { ...DEFAULT_RANKING_OPTIONS, ...options };
    const currentRole = opts.currentRole || 'planner';

    this.logger.info(`Ranking ${entries.length} memory entries for role: ${currentRole}`);

    const scored: RankedMemory[] = [];

    for (const entry of entries) {
      const score = this.scoringEngine.score(entry, query, currentRole);
      scored.push({
        ...entry,
        score,
        rank: 0,
      });
    }

    if (opts.failurePriority) {
      scored.sort((a, b) => {
        const aIsFailure = this.isFailureEntry(a);
        const bIsFailure = this.isFailureEntry(b);

        if (aIsFailure && !bIsFailure) return -1;
        if (!aIsFailure && bIsFailure) return 1;

        return b.score.compositeScore - a.score.compositeScore;
      });
    } else {
      scored.sort((a, b) => b.score.compositeScore - a.score.compositeScore);
    }

    const filtered = scored.filter((entry) => entry.score.compositeScore >= opts.minScore!);

    const topK = filtered.slice(0, opts.topK);

    topK.forEach((entry, index) => {
      entry.rank = index + 1;
    });

    this.logger.info(`Ranked memory: ${topK.length} entries selected from ${entries.length}`);

    return topK;
  }

  rankByRoleRelevance(entries: MemoryEntry[], role: Role, topK: number = 5): RankedMemory[] {
    return this.rank(entries, '', { currentRole: role, topK, failurePriority: true });
  }

  rankFailures(entries: MemoryEntry[], role: Role, topK: number = 5): RankedMemory[] {
    const failures = entries.filter((entry) => this.isFailureEntry(entry));
    return this.rank(failures, '', { currentRole: role, topK, failurePriority: true });
  }

  rankSuccesses(entries: MemoryEntry[], role: Role, topK: number = 5): RankedMemory[] {
    const successes = entries.filter((entry) => entry.metadata.success === true);
    return this.rank(successes, '', { currentRole: role, topK, failurePriority: false });
  }

  private isFailureEntry(entry: MemoryEntry): boolean {
    if (entry.metadata.success === false) return true;
    if (entry.metadata.error) return true;

    const text = entry.text.toLowerCase();
    const failureKeywords = [
      'failed', 'error', 'timeout', 'invalid', 'exception',
      'crash', 'malformed', 'parse error', 'rejected',
    ];

    return failureKeywords.some((kw) => text.includes(kw));
  }

  setScoringWeights(weights: Partial<Parameters<MemoryScoringEngine['setWeights']>[0]>): void {
    this.scoringEngine.setWeights(weights);
  }
}
