import type { Role } from '../roles/planner/types.js';
import { Logger } from '../utils/logger.js';

export interface RetrievalMetrics {
  totalRetrievals: number;
  successfulRetrievals: number;
  failedRetrievals: number;
  avgContextQuality: number;
  avgTokenEfficiency: number;
}

export interface PromptMetrics {
  totalPrompts: number;
  successfulOutputs: number;
  hallucinationCount: number;
  retryCount: number;
  avgRetryReduction: number;
}

export interface ContextQualityMetrics {
  totalContextEntries: number;
  rejectedEntries: number;
  avgRelevanceScore: number;
  compressionRatio: number;
}

export interface MemoryAnalyticsData {
  retrieval: RetrievalMetrics;
  prompts: PromptMetrics;
  contextQuality: ContextQualityMetrics;
  roleStats: Map<Role, { retrievals: number; avgQuality: number; retryReduction: number }>;
  sessionStats: Map<string, { contextEntries: number; promptSuccess: boolean }>;
}

export class MemoryAnalytics {
  private logger: Logger;
  private retrievalMetrics: RetrievalMetrics;
  private promptMetrics: PromptMetrics;
  private contextQualityMetrics: ContextQualityMetrics;
  private roleStats: Map<Role, { retrievals: number; avgQuality: number; retryReduction: number }>;
  private sessionStats: Map<string, { contextEntries: number; promptSuccess: boolean }>;

  constructor() {
    this.logger = new Logger();
    this.retrievalMetrics = {
      totalRetrievals: 0,
      successfulRetrievals: 0,
      failedRetrievals: 0,
      avgContextQuality: 0,
      avgTokenEfficiency: 0,
    };
    this.promptMetrics = {
      totalPrompts: 0,
      successfulOutputs: 0,
      hallucinationCount: 0,
      retryCount: 0,
      avgRetryReduction: 0,
    };
    this.contextQualityMetrics = {
      totalContextEntries: 0,
      rejectedEntries: 0,
      avgRelevanceScore: 0,
      compressionRatio: 1,
    };
    this.roleStats = new Map();
    this.sessionStats = new Map();
  }

  recordRetrieval(role: Role, contextSize: number, avgQuality: number, estimatedTokens: number, originalTokens: number): void {
    this.retrievalMetrics.totalRetrievals++;

    if (contextSize > 0) {
      this.retrievalMetrics.successfulRetrievals++;
    } else {
      this.retrievalMetrics.failedRetrievals++;
    }

    const tokenEfficiency = originalTokens > 0 ? estimatedTokens / originalTokens : 1;

    this.retrievalMetrics.avgContextQuality =
      (this.retrievalMetrics.avgContextQuality * (this.retrievalMetrics.totalRetrievals - 1) + avgQuality) /
      this.retrievalMetrics.totalRetrievals;

    this.retrievalMetrics.avgTokenEfficiency =
      (this.retrievalMetrics.avgTokenEfficiency * (this.retrievalMetrics.totalRetrievals - 1) + tokenEfficiency) /
      this.retrievalMetrics.totalRetrievals;

    const roleStat = this.roleStats.get(role) || { retrievals: 0, avgQuality: 0, retryReduction: 0 };
    roleStat.retrievals++;
    roleStat.avgQuality = (roleStat.avgQuality * (roleStat.retrievals - 1) + avgQuality) / roleStat.retrievals;
    this.roleStats.set(role, roleStat);
  }

  recordPromptResult(role: Role, success: boolean, isHallucination: boolean, retries: number): void {
    this.promptMetrics.totalPrompts++;

    if (success) {
      this.promptMetrics.successfulOutputs++;
    }

    if (isHallucination) {
      this.promptMetrics.hallucinationCount++;
    }

    this.promptMetrics.retryCount += retries;

    const totalSuccessful = this.promptMetrics.successfulOutputs;
    if (totalSuccessful > 0) {
      this.promptMetrics.avgRetryReduction = this.promptMetrics.retryCount / totalSuccessful;
    }
  }

  recordContextQuality(totalEntries: number, rejectedCount: number, avgRelevance: number, compressionRatio: number): void {
    this.contextQualityMetrics.totalContextEntries += totalEntries;
    this.contextQualityMetrics.rejectedEntries += rejectedCount;
    this.contextQualityMetrics.avgRelevanceScore =
      (this.contextQualityMetrics.avgRelevanceScore + avgRelevance) / 2;
    this.contextQualityMetrics.compressionRatio = compressionRatio;
  }

  recordSessionContext(sessionId: string, contextEntries: number, promptSuccess: boolean): void {
    this.sessionStats.set(sessionId, { contextEntries, promptSuccess });
  }

  getRetrievalMetrics(): RetrievalMetrics {
    return { ...this.retrievalMetrics };
  }

  getPromptMetrics(): PromptMetrics {
    return { ...this.promptMetrics };
  }

  getContextQualityMetrics(): ContextQualityMetrics {
    return { ...this.contextQualityMetrics };
  }

  getRoleMetrics(role: Role): { retrievals: number; avgQuality: number; retryReduction: number } | undefined {
    return this.roleStats.get(role);
  }

  getAllMetrics(): MemoryAnalyticsData {
    return {
      retrieval: { ...this.retrievalMetrics },
      prompts: { ...this.promptMetrics },
      contextQuality: { ...this.contextQualityMetrics },
      roleStats: new Map(this.roleStats),
      sessionStats: new Map(this.sessionStats),
    };
  }

  exportMetrics(): string {
    const data = this.getAllMetrics();
    return JSON.stringify({
      retrieval: data.retrieval,
      prompts: data.prompts,
      contextQuality: data.contextQuality,
      roleStats: Object.fromEntries(data.roleStats),
      sessionStats: Object.fromEntries(data.sessionStats),
    }, null, 2);
  }

  reset(): void {
    this.retrievalMetrics = {
      totalRetrievals: 0,
      successfulRetrievals: 0,
      failedRetrievals: 0,
      avgContextQuality: 0,
      avgTokenEfficiency: 0,
    };
    this.promptMetrics = {
      totalPrompts: 0,
      successfulOutputs: 0,
      hallucinationCount: 0,
      retryCount: 0,
      avgRetryReduction: 0,
    };
    this.contextQualityMetrics = {
      totalContextEntries: 0,
      rejectedEntries: 0,
      avgRelevanceScore: 0,
      compressionRatio: 1,
    };
    this.roleStats.clear();
    this.sessionStats.clear();
  }
}
