import type { MemoryEntry } from './memory-scorer.js';
import { Logger } from '../utils/logger.js';

export interface CompressionOptions {
  maxTextLength?: number;
  compressSimilarityThreshold?: number;
  summarizeRepetitiveLogs?: boolean;
  preserveFailures?: boolean;
}

export interface CompressionResult {
  compressedText: string;
  originalLength: number;
  compressedLength: number;
  compressionRatio: number;
  removedDuplicates: number;
}

const DEFAULT_COMPRESSION_OPTIONS: CompressionOptions = {
  maxTextLength: 2000,
  compressSimilarityThreshold: 0.8,
  summarizeRepetitiveLogs: true,
  preserveFailures: true,
};

export class ContextCompressor {
  private logger: Logger;
  private options: CompressionOptions;

  constructor(options: CompressionOptions = {}) {
    this.logger = new Logger();
    this.options = { ...DEFAULT_COMPRESSION_OPTIONS, ...options };
  }

  compress(entries: MemoryEntry[], query: string, options: CompressionOptions = {}): CompressionResult {
    const opts = { ...this.options, ...options };

    this.logger.info(`Compressing ${entries.length} memory entries`);

    const uniqueEntries = this.removeDuplicates(entries, opts.compressSimilarityThreshold);

    const isFailureContext = entries.some(
      (e) => e.metadata.success === false || e.metadata.error
    );

    const compressedTexts: string[] = [];

    for (const entry of uniqueEntries) {
      const shouldPreserve = opts.preserveFailures && (entry.metadata.success === false || entry.metadata.error);

      if (shouldPreserve) {
        const preservedText = this.preserveFailureContext(entry);
        compressedTexts.push(preservedText);
      } else if (opts.summarizeRepetitiveLogs) {
        const summarizedText = this.summarizeEntry(entry, opts.maxTextLength);
        compressedTexts.push(summarizedText);
      } else {
        compressedTexts.push(this.truncateText(entry.text, opts.maxTextLength));
      }
    }

    const compressedText = compressedTexts.join('\n\n---\n\n');

    const originalLength = entries.reduce((sum, entry) => sum + entry.text.length, 0);
    const compressedLength = compressedText.length;
    const compressionRatio = originalLength > 0 ? compressedLength / originalLength : 1;

    const removedDuplicates = entries.length - uniqueEntries.length;

    this.logger.info(
      `Compression: ${originalLength} -> ${compressedLength} chars (${(compressionRatio * 100).toFixed(1)}%), ` +
      `removed ${removedDuplicates} duplicates`
    );

    return {
      compressedText,
      originalLength,
      compressedLength,
      compressionRatio,
      removedDuplicates,
    };
  }

  compressToContext(entries: MemoryEntry[], query: string, options: CompressionOptions = {}): string {
    const result = this.compress(entries, query, options);
    return result.compressedText;
  }

  private removeDuplicates(entries: MemoryEntry[], threshold: number = 0.8): MemoryEntry[] {
    const unique: MemoryEntry[] = [];

    for (const entry of entries) {
      const isDuplicate = unique.some((existing) => {
        const similarity = this.calculateTextSimilarity(entry.text, existing.text);
        return similarity >= threshold;
      });

      if (!isDuplicate) {
        unique.push(entry);
      }
    }

    return unique;
  }

  private summarizeEntry(entry: MemoryEntry, maxLength: number): string {
    const text = entry.text;
    const role = entry.metadata.role || 'unknown';
    const stage = entry.metadata.stage || 'unknown';

    if (text.length <= maxLength) {
      return text;
    }

    const lines = text.split('\n');
    const summaryLines = [
      `[${role} @ ${stage}] Summary:`,
    ];

    const firstLines = lines.slice(0, Math.min(3, lines.length));
    const lastLines = lines.slice(Math.max(3, lines.length - 3));

    summaryLines.push(...firstLines);

    if (lines.length > 6) {
      summaryLines.push(`... (${lines.length - 6} lines omitted, ${text.length} chars total) ...`);
    }

    summaryLines.push(...lastLines);

    return this.truncateText(summaryLines.join('\n'), maxLength);
  }

  private preserveFailureContext(entry: MemoryEntry): string {
    const role = entry.metadata.role || 'unknown';
    const stage = entry.metadata.stage || 'unknown';
    const error = entry.metadata.error || 'Unknown error';
    const retries = entry.metadata.retries || 0;

    const header = `[FAILURE: ${role} @ ${stage}] (retries: ${retries})`;
    const errorContext = `Error: ${error}`;

    const truncatedText = this.truncateText(entry.text, this.options.maxTextLength);

    return `${header}\n${errorContext}\n${truncatedText}`;
  }

  private truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) {
      return text;
    }

    const truncated = text.substring(0, maxLength - 20);
    return truncated + '... [truncated]';
  }

  private calculateTextSimilarity(text1: string, text2: string): number {
    const terms1 = this.extractKeyTerms(text1);
    const terms2 = this.extractKeyTerms(text2);

    if (terms1.size === 0 || terms2.size === 0) {
      return 0;
    }

    let overlap = 0;
    for (const term of terms1) {
      if (terms2.has(term)) {
        overlap++;
      }
    }

    const union = new Set([...terms1, ...terms2]).size;
    return overlap / union;
  }

  private extractKeyTerms(text: string): Set<string> {
    const stopWords = new Set([
      'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been',
      'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will',
      'would', 'could', 'should', 'may', 'might', 'shall', 'can',
      'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from',
      'as', 'into', 'through', 'during', 'before', 'after', 'and',
      'but', 'or', 'nor', 'not', 'so', 'yet', 'both', 'either',
    ]);

    const terms = new Set<string>();
    const words = text.toLowerCase().split(/\s+/);

    for (const word of words) {
      const cleaned = word.replace(/[^a-z0-9]/g, '');
      if (cleaned.length > 3 && !stopWords.has(cleaned)) {
        terms.add(cleaned);
      }
    }

    return terms;
  }

  setOptions(options: CompressionOptions): void {
    this.options = { ...this.options, ...options };
  }
}
