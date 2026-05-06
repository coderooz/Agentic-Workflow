import type { MemoryEntry } from './memory-scorer.js';
import { Logger } from '../utils/logger.js';

export interface ValidationOptions {
  minRelevanceThreshold?: number;
  maxDuplicateRatio?: number;
  maxTokenEstimate?: number;
  minTextLength?: number;
}

export interface ValidationResult {
  isValid: boolean;
  validEntries: MemoryEntry[];
  rejectedEntries: MemoryEntry[];
  rejectionReasons: Map<string, string>;
  metrics: {
    totalEntries: number;
    validCount: number;
    rejectedCount: number;
    estimatedTokens: number;
    duplicateRatio: number;
    avgRelevance: number;
  };
}

const DEFAULT_VALIDATION_OPTIONS: ValidationOptions = {
  minRelevanceThreshold: 0.15,
  maxDuplicateRatio: 0.3,
  maxTokenEstimate: 8000,
  minTextLength: 10,
};

export class ContextValidator {
  private logger: Logger;
  private options: ValidationOptions;

  constructor(options: ValidationOptions = {}) {
    this.logger = new Logger();
    this.options = { ...DEFAULT_VALIDATION_OPTIONS, ...options };
  }

  validate(entries: MemoryEntry[], query: string): ValidationResult {
    this.logger.info(`Validating ${entries.length} memory entries`);

    const validEntries: MemoryEntry[] = [];
    const rejectedEntries: MemoryEntry[] = [];
    const rejectionReasons = new Map<string, string>();

    let totalChars = 0;

    for (const entry of entries) {
      const rejection = this.checkEntry(entry, query, totalChars);

      if (rejection) {
        rejectedEntries.push(entry);
        rejectionReasons.set(entry.id, rejection);
      } else {
        validEntries.push(entry);
        totalChars += entry.text.length;
      }
    }

    const duplicateCount = this.countDuplicates(entries);
    const duplicateRatio = entries.length > 0 ? duplicateCount / entries.length : 0;

    const avgRelevance = validEntries.length > 0
      ? validEntries.reduce((sum, e) => {
          const metadata = e.metadata as Record<string, unknown>;
          return sum + ((metadata.relevanceScore as number) || 0.5);
        }, 0) / validEntries.length
      : 0;

    const estimatedTokens = Math.ceil(totalChars * 0.25);

    const isValid = validEntries.length > 0 && duplicateRatio <= this.options.maxDuplicateRatio!;

    const metrics = {
      totalEntries: entries.length,
      validCount: validEntries.length,
      rejectedCount: rejectedEntries.length,
      estimatedTokens,
      duplicateRatio,
      avgRelevance,
    };

    this.logger.info(
      `Validation: ${validEntries.length} valid, ${rejectedEntries.length} rejected, ` +
      `duplicate ratio: ${(duplicateRatio * 100).toFixed(1)}%`
    );

    return {
      isValid,
      validEntries,
      rejectedEntries,
      rejectionReasons,
      metrics,
    };
  }

  private checkEntry(entry: MemoryEntry, query: string, currentChars: number): string | null {
    if (entry.text.length < (this.options.minTextLength || 10)) {
      return 'text_too_short';
    }

    const estimatedTokens = Math.ceil((currentChars + entry.text.length) * 0.25);
    if (estimatedTokens > (this.options.maxTokenEstimate || 8000)) {
      return 'token_limit_exceeded';
    }

    const queryTerms = query.toLowerCase().split(/\s+/).filter((t) => t.length > 3);
    const entryTerms = entry.text.toLowerCase().split(/\s+/).filter((t) => t.length > 3);

    let overlap = 0;
    for (const term of queryTerms) {
      if (entryTerms.includes(term)) {
        overlap++;
      }
    }

    const relevance = queryTerms.length > 0 ? overlap / queryTerms.length : 0.5;
    if (relevance < (this.options.minRelevanceThreshold || 0.15)) {
      return 'low_relevance';
    }

    return null;
  }

  private countDuplicates(entries: MemoryEntry[]): number {
    let duplicates = 0;

    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        if (this.areEntriesSimilar(entries[i], entries[j])) {
          duplicates++;
        }
      }
    }

    return duplicates;
  }

  private areEntriesSimilar(a: MemoryEntry, b: MemoryEntry): boolean {
    const termsA = this.extractKeyTerms(a.text);
    const termsB = this.extractKeyTerms(b.text);

    if (termsA.size === 0 || termsB.size === 0) return false;

    let overlap = 0;
    for (const term of termsA) {
      if (termsB.has(term)) overlap++;
    }

    const minTerms = Math.min(termsA.size, termsB.size);
    return overlap / minTerms >= 0.8;
  }

  private extractKeyTerms(text: string): Set<string> {
    const stopWords = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from', 'and', 'but', 'or', 'not']);
    const terms = new Set<string>();

    for (const word of text.toLowerCase().split(/\s+/)) {
      const cleaned = word.replace(/[^a-z0-9]/g, '');
      if (cleaned.length > 3 && !stopWords.has(cleaned)) {
        terms.add(cleaned);
      }
    }

    return terms;
  }

  setOptions(options: ValidationOptions): void {
    this.options = { ...this.options, ...options };
  }
}
