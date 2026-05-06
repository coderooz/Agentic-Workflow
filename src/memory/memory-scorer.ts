import type { Role } from '../roles/planner/types.js';
import { Logger } from '../utils/logger.js';

export interface MemoryScore {
  relevanceScore: number;
  successScore: number;
  recencyScore: number;
  roleAffinity: Role[];
  compositeScore: number;
}

export interface MemoryEntry {
  id: string;
  text: string;
  metadata: {
    role?: Role;
    stage?: string;
    success?: boolean;
    error?: string;
    retries?: number;
    taskId?: string;
    sessionId?: string;
    type?: string;
    createdAt?: number;
    usageCount?: number;
    [key: string]: unknown;
  };
}

export interface ScoringWeights {
  semanticWeight: number;
  recencyWeight: number;
  successWeight: number;
  roleRelevanceWeight: number;
  failureBoostWeight: number;
}

const DEFAULT_WEIGHTS: ScoringWeights = {
  semanticWeight: 0.35,
  recencyWeight: 0.15,
  successWeight: 0.15,
  roleRelevanceWeight: 0.20,
  failureBoostWeight: 0.15,
};

const FAILURE_KEYWORDS = [
  'failed', 'error', 'timeout', 'rejected', 'invalid',
  'exception', 'crash', 'breakdown', 'malformed', 'parse',
];

const ROLE_RELEVANCE_MAP: Record<Role, string[]> = {
  planner: ['task', 'plan', 'graph', 'decompose', 'dependency', 'execution', 'order', 'pipeline', 'stage'],
  analyzer: ['requirement', 'dependency', 'tech', 'stack', 'analyze', 'architecture', 'constraint', 'interface'],
  creator: ['file', 'code', 'implement', 'function', 'module', 'class', 'create', 'generate', 'export'],
  tester: ['test', 'suite', 'case', 'assert', 'expect', 'unit', 'integration', 'mock', 'validate'],
  inspector: ['review', 'validate', 'security', 'quality', 'issue', 'decision', 'approved', 'score', 'inspect'],
  documenter: ['document', 'readme', 'guide', 'api', 'doc', 'example', 'usage', 'install', 'description'],
};

export class MemoryScoringEngine {
  private weights: ScoringWeights;
  private logger: Logger;
  private halfLifeMs: number;

  constructor(weights: Partial<ScoringWeights> = {}, halfLifeHours: number = 24) {
    this.weights = { ...DEFAULT_WEIGHTS, ...weights };
    this.logger = new Logger();
    this.halfLifeMs = halfLifeHours * 60 * 60 * 1000;
  }

  score(entry: MemoryEntry, query: string, currentRole: Role, semanticSimilarity: number = 0.5): MemoryScore {
    const relevanceScore = this.calculateRelevance(entry, query, semanticSimilarity);
    const successScore = this.calculateSuccessScore(entry);
    const recencyScore = this.calculateRecencyScore(entry);
    const roleAffinity = this.calculateRoleAffinity(entry);
    const compositeScore = this.calculateComposite(relevanceScore, successScore, recencyScore, roleAffinity, entry, currentRole);

    return {
      relevanceScore,
      successScore,
      recencyScore,
      roleAffinity,
      compositeScore,
    };
  }

  private calculateRelevance(entry: MemoryEntry, query: string, semanticSimilarity: number): number {
    const queryLower = query.toLowerCase();
    const textLower = entry.text.toLowerCase();

    const queryTerms = new Set(queryLower.split(/\s+/).filter((t) => t.length > 3));
    const entryTerms = new Set(textLower.split(/\s+/).filter((t) => t.length > 3));

    let overlapCount = 0;
    for (const term of queryTerms) {
      if (entryTerms.has(term)) {
        overlapCount++;
      }
    }

    const lexicalScore = queryTerms.size > 0 ? overlapCount / queryTerms.size : 0;
    return Math.min(1, semanticSimilarity * 0.6 + lexicalScore * 0.4);
  }

  private calculateSuccessScore(entry: MemoryEntry): number {
    if (entry.metadata.success === true) {
      return 0.7;
    }
    if (entry.metadata.success === false) {
      return 0.3;
    }
    if (entry.metadata.error || this.containsFailureKeywords(entry.text)) {
      return 0.5;
    }
    return 0.5;
  }

  private calculateRecencyScore(entry: MemoryEntry): number {
    const createdAt = entry.metadata.createdAt as number | undefined;
    if (!createdAt) {
      return 0.5;
    }

    const ageMs = Date.now() - createdAt;
    return Math.pow(0.5, ageMs / this.halfLifeMs);
  }

  private calculateRoleAffinity(entry: MemoryEntry): Role[] {
    const roles: Role[] = [];
    const text = entry.text.toLowerCase();

    if (entry.metadata.role) {
      roles.push(entry.metadata.role as Role);
    }

    for (const role of ['planner', 'analyzer', 'creator', 'tester', 'inspector', 'documenter'] as Role[]) {
      const keywords = ROLE_RELEVANCE_MAP[role];
      const matchCount = keywords.filter((kw) => text.includes(kw)).length;
      if (matchCount >= 2) {
        roles.push(role);
      }
    }

    return [...new Set(roles)];
  }

  private calculateComposite(
    relevanceScore: number,
    successScore: number,
    recencyScore: number,
    roleAffinity: Role[],
    entry: MemoryEntry,
    currentRole: Role
  ): number {
    let composite =
      relevanceScore * this.weights.semanticWeight +
      recencyScore * this.weights.recencyWeight +
      successScore * this.weights.successWeight;

    const roleRelevance = roleAffinity.includes(currentRole) ? 1.0 : 0.3;
    composite += roleRelevance * this.weights.roleRelevanceWeight;

    const failureBoost = this.calculateFailureBoost(entry, currentRole);
    composite += failureBoost * this.weights.failureBoostWeight;

    return Math.min(1, composite);
  }

  private calculateFailureBoost(entry: MemoryEntry, currentRole: Role): number {
    const retries = (entry.metadata.retries as number) || 0;
    const hasError = !!entry.metadata.error || this.containsFailureKeywords(entry.text);
    const isRoleRelevant = entry.metadata.role === currentRole || this.calculateRoleAffinity(entry).includes(currentRole);

    if (hasError && retries > 0 && isRoleRelevant) {
      return Math.min(1, retries * 0.3 + 0.2);
    }

    return 0;
  }

  private containsFailureKeywords(text: string): boolean {
    const lowerText = text.toLowerCase();
    return FAILURE_KEYWORDS.some((keyword) => lowerText.includes(keyword));
  }

  setWeights(weights: Partial<ScoringWeights>): void {
    this.weights = { ...this.weights, ...weights };
  }

  getWeights(): ScoringWeights {
    return { ...this.weights };
  }
}
