import type { RankedMemory } from './context-ranker.js';
import { Logger } from '../utils/logger.js';

export interface WindowConfig {
  maxTokens: number;
  avgTokensPerChar: number;
  reserveTokens: number;
  priorityTruncationEnabled: boolean;
}

export interface WindowResult {
  selectedContext: string;
  selectedEntries: RankedMemory[];
  estimatedTokens: number;
  withinBudget: boolean;
  truncatedCount: number;
}

const DEFAULT_WINDOW_CONFIG: WindowConfig = {
  maxTokens: 4000,
  avgTokensPerChar: 0.25,
  reserveTokens: 500,
  priorityTruncationEnabled: true,
};

export class ContextWindowOptimizer {
  private config: WindowConfig;
  private logger: Logger;

  constructor(config: Partial<WindowConfig> = {}) {
    this.config = { ...DEFAULT_WINDOW_CONFIG, ...config };
    this.logger = new Logger();
  }

  optimize(entries: RankedMemory[], promptLength: number = 0): WindowResult {
    this.logger.info(`Optimizing context window for ${entries.length} entries`);

    const availableTokens = this.config.maxTokens - this.config.reserveTokens - this.estimateTokensFromText(' '.repeat(promptLength));

    const selected: RankedMemory[] = [];
    let usedTokens = 0;
    let truncatedCount = 0;

    for (const entry of entries) {
      const entryTokens = this.estimateTokensFromText(entry.text);

      if (usedTokens + entryTokens <= availableTokens) {
        selected.push(entry);
        usedTokens += entryTokens;
      } else if (this.config.priorityTruncationEnabled) {
        const remainingTokens = availableTokens - usedTokens;

        if (remainingTokens > 100) {
          const truncatedEntry = this.truncateEntry(entry, remainingTokens);
          selected.push(truncatedEntry);
          usedTokens += remainingTokens;
          truncatedCount++;
          break;
        } else {
          break;
        }
      } else {
        break;
      }
    }

    const selectedContext = this.buildContextString(selected);
    const totalTokens = this.estimateTokensFromText(selectedContext);

    this.logger.info(
      `Window optimization: ${entries.length} -> ${selected.length} entries, ` +
      `${totalTokens} tokens, truncated ${truncatedCount}`
    );

    return {
      selectedContext,
      selectedEntries: selected,
      estimatedTokens: totalTokens,
      withinBudget: totalTokens <= availableTokens,
      truncatedCount,
    };
  }

  getAvailableTokens(promptLength: number = 0): number {
    const promptTokens = this.estimateTokensFromText(' '.repeat(promptLength));
    return this.config.maxTokens - this.config.reserveTokens - promptTokens;
  }

  estimateTokens(text: string): number {
    return this.estimateTokensFromText(text);
  }

  private estimateTokensFromText(text: string): number {
    const charCount = text.length;
    return Math.ceil(charCount * this.config.avgTokensPerChar);
  }

  private truncateEntry(entry: RankedMemory, maxTokens: number): RankedMemory {
    const maxChars = Math.floor(maxTokens / this.config.avgTokensPerChar);
    const truncatedText = entry.text.substring(0, maxChars - 20) + '... [window limit]';

    return {
      ...entry,
      text: truncatedText,
    };
  }

  private buildContextString(entries: RankedMemory[]): string {
    const parts: string[] = [];

    for (const entry of entries) {
      const role = entry.metadata.role || 'unknown';
      const stage = entry.metadata.stage || 'unknown';
      const header = `[Memory: ${role} @ ${stage} (rank: ${entry.rank}, score: ${entry.score.compositeScore.toFixed(2)})]`;
      parts.push(`${header}\n${entry.text}`);
    }

    return parts.join('\n\n---\n\n');
  }

  setConfig(config: Partial<WindowConfig>): void {
    this.config = { ...this.config, ...config };
  }

  getConfig(): WindowConfig {
    return { ...this.config };
  }
}
