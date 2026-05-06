import { Logger } from '../utils/logger.js';
import type { ExecutionFeedback } from './feedback-collector.js';

export interface FailurePattern {
  id: string;
  type: 'parse' | 'validation' | 'timeout' | 'model' | 'field_missing';
  description: string;
  occurrences: number;
  firstSeen: number;
  lastSeen: number;
  affectedRoles: string[];
  solution?: string;
  confidence: number;
}

export interface RolePattern {
  role: string;
  errorType: ExecutionFeedback['errorType'];
  count: number;
  percentage: number;
}

export interface MissingField {
  field: string;
  role: string;
  count: number;
}

export class PatternDetector {
  private logger: Logger;
  private patterns: Map<string, FailurePattern>;
  private version: number;

  constructor() {
    this.patterns = new Map();
    this.version = 1;
    this.logger = new Logger();
    
    this.initializeKnownPatterns();
  }

  private initializeKnownPatterns(): void {
    const knownPatterns: FailurePattern[] = [
      {
        id: 'parse_json',
        type: 'parse',
        description: 'JSON parsing failure - invalid JSON syntax',
        occurrences: 0,
        firstSeen: Date.now(),
        lastSeen: Date.now(),
        affectedRoles: [],
        solution: 'Ensure model outputs valid JSON without markdown code blocks',
        confidence: 0,
      },
      {
        id: 'parse_missing_tasks',
        type: 'field_missing',
        description: 'Missing required field: tasks',
        occurrences: 0,
        firstSeen: Date.now(),
        lastSeen: Date.now(),
        affectedRoles: ['planner'],
        solution: 'Add explicit "tasks" array requirement to prompt',
        confidence: 0,
      },
      {
        id: 'parse_missing_executionOrder',
        type: 'field_missing',
        description: 'Missing required field: executionOrder',
        occurrences: 0,
        firstSeen: Date.now(),
        lastSeen: Date.now(),
        affectedRoles: ['planner'],
        solution: 'Add explicit "executionOrder" array requirement to prompt',
        confidence: 0,
      },
      {
        id: 'parse_missing_files',
        type: 'field_missing',
        description: 'Missing required field: files',
        occurrences: 0,
        firstSeen: Date.now(),
        lastSeen: Date.now(),
        affectedRoles: ['creator'],
        solution: 'Add explicit "files" array requirement to prompt',
        confidence: 0,
      },
      {
        id: 'parse_missing_requirements',
        type: 'field_missing',
        description: 'Missing required field: requirements',
        occurrences: 0,
        firstSeen: Date.now(),
        lastSeen: Date.now(),
        affectedRoles: ['analyzer'],
        solution: 'Add explicit "requirements" array requirement to prompt',
        confidence: 0,
      },
      {
        id: 'validation_empty',
        type: 'validation',
        description: 'Empty output after validation',
        occurrences: 0,
        firstSeen: Date.now(),
        lastSeen: Date.now(),
        affectedRoles: [],
        solution: 'Increase timeout or simplify task',
        confidence: 0,
      },
      {
        id: 'timeout_exceeded',
        type: 'timeout',
        description: 'Model execution timeout',
        occurrences: 0,
        firstSeen: Date.now(),
        lastSeen: Date.now(),
        affectedRoles: [],
        solution: 'Increase timeout or use faster model',
        confidence: 0,
      },
      {
        id: 'model_error',
        type: 'model',
        description: 'Model returned error',
        occurrences: 0,
        firstSeen: Date.now(),
        lastSeen: Date.now(),
        affectedRoles: [],
        solution: 'Switch to different model',
        confidence: 0,
      },
    ];

    for (const pattern of knownPatterns) {
      this.patterns.set(pattern.id, pattern);
    }
  }

  analyze(feedbackList: ExecutionFeedback[]): FailurePattern[] {
    const rolePatterns = new Map<string, number>();
    const errorTypeCounts = new Map<string, number>();
    const fieldMissingPatterns = new Map<string, number>();

    for (const fb of feedbackList) {
      if (!fb.success && fb.error) {
        const errorLower = fb.error.toLowerCase();
        
        if (errorLower.includes('json') || errorLower.includes('parse')) {
          const id = 'parse_json';
          this.incrementPattern(id, fb.role);
          errorTypeCounts.set('parse', (errorTypeCounts.get('parse') || 0) + 1);
        }
        
        if (errorLower.includes('tasks')) {
          const id = 'parse_missing_tasks';
          this.incrementPattern(id, fb.role);
          fieldMissingPatterns.set('tasks', (fieldMissingPatterns.get('tasks') || 0) + 1);
        }
        
        if (errorLower.includes('executionorder') || errorLower.includes('execution order')) {
          const id = 'parse_missing_executionOrder';
          this.incrementPattern(id, fb.role);
        }
        
        if (errorLower.includes('files')) {
          const id = 'parse_missing_files';
          this.incrementPattern(id, fb.role);
          fieldMissingPatterns.set('files', (fieldMissingPatterns.get('files') || 0) + 1);
        }
        
        if (errorLower.includes('timeout')) {
          const id = 'timeout_exceeded';
          this.incrementPattern(id, fb.role);
          errorTypeCounts.set('timeout', (errorTypeCounts.get('timeout') || 0) + 1);
        }

        if (fb.errorType === 'validation') {
          const id = 'validation_empty';
          this.incrementPattern(id, fb.role);
          errorTypeCounts.set('validation', (errorTypeCounts.get('validation') || 0) + 1);
        }

        rolePatterns.set(fb.role, (rolePatterns.get(fb.role) || 0) + 1);
      }
    }

    this.updateConfidence();

    const detectedPatterns = Array.from(this.patterns.values())
      .filter(p => p.occurrences > 0)
      .sort((a, b) => b.confidence - a.confidence);

    this.logger.info(`[PatternDetector] Analyzed ${feedbackList.length} feedback entries, found ${detectedPatterns.length} patterns`);
    return detectedPatterns;
  }

  private incrementPattern(patternId: string, role: string): void {
    const pattern = this.patterns.get(patternId);
    if (pattern) {
      pattern.occurrences++;
      pattern.lastSeen = Date.now();
      if (!pattern.affectedRoles.includes(role)) {
        pattern.affectedRoles.push(role);
      }
    }
  }

  private updateConfidence(): void {
    for (const pattern of this.patterns.values()) {
      if (pattern.occurrences > 0) {
        pattern.confidence = Math.min(1, pattern.occurrences / 10);
      }
    }
  }

  getPatterns( minConfidence?: number ): FailurePattern[] {
    const patterns = Array.from(this.patterns.values());
    
    if (minConfidence !== undefined) {
      return patterns.filter(p => p.confidence >= minConfidence);
    }
    
    return patterns.sort((a, b) => b.confidence - a.confidence);
  }

  getHighConfidencePatterns(): FailurePattern[] {
    return this.getPatterns(0.5);
  }

  getPattern(patternId: string): FailurePattern | undefined {
    return this.patterns.get(patternId);
  }

  getSolution(patternId: string): string | undefined {
    const pattern = this.patterns.get(patternId);
    return pattern?.solution;
  }

  getRolePatterns(role: string): FailurePattern[] {
    return Array.from(this.patterns.values())
      .filter(p => p.affectedRoles.includes(role))
      .sort((a, b) => b.confidence - a.confidence);
  }

  export(): FailurePattern[] {
    return Array.from(this.patterns.values());
  }
}

export const patternDetector = new PatternDetector();