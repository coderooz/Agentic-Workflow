import { Logger } from '../utils/logger.js';
import type { SubtaskResult } from './parallel-executor.js';
import type { Role } from '../roles/planner/types.js';

export interface AggregatedResult {
  role: Role;
  output: unknown;
  confidence: number;
  source: string;
}

export interface ConflictResolution {
  field: string;
  value1: unknown;
  value2: unknown;
  resolvedValue: unknown;
  method: 'inspector' | 'timestamp' | 'priority';
}

export class ResultAggregator {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  aggregate(results: SubtaskResult[]): Record<Role, AggregatedResult> {
    const aggregated: Record<Role, AggregatedResult> = {} as Record<Role, AggregatedResult>;

    for (const result of results) {
      if (!result.success || !result.result) {
        continue;
      }

      const role = this.extractRole(result.subtaskId);
      
      aggregated[role] = {
        role,
        output: result.result,
        confidence: this.calculateConfidence(result),
        source: result.agentId || 'direct',
      };
    }

    this.logger.info(`[ResultAggregator] Aggregated ${results.length} results into ${Object.keys(aggregated).length} roles`);
    return aggregated;
  }

  private extractRole(subtaskId: string): Role {
    const roles: Role[] = ['planner', 'analyzer', 'creator', 'tester', 'inspector', 'documenter'];
    
    for (const role of roles) {
      if (subtaskId.toLowerCase().includes(role)) {
        return role;
      }
    }
    
    return 'creator';
  }

  private calculateConfidence(result: SubtaskResult): number {
    if (!result.success) {
      return 0;
    }

    if (result.duration < 10000) {
      return 0.9;
    }
    if (result.duration < 30000) {
      return 0.8;
    }
    return 0.7;
  }

  detectConflicts(results: SubtaskResult[]): ConflictResolution[] {
    const conflicts: ConflictResolution[] = [];
    const successes = results.filter(r => r.success && r.result);

    if (successes.length < 2) {
      return conflicts;
    }

    for (let i = 0; i < successes.length; i++) {
      for (let j = i + 1; j < successes.length; j++) {
        const result1 = successes[i].result as Record<string, unknown>;
        const result2 = successes[j].result as Record<string, unknown>;

        const fieldConflicts = this.findFieldConflicts(result1, result2);
        conflicts.push(...fieldConflicts);
      }
    }

    if (conflicts.length > 0) {
      this.logger.warn(`[ResultAggregator] Detected ${conflicts.length} conflicts`);
    }

    return conflicts;
  }

  private findFieldConflicts(obj1: Record<string, unknown>, obj2: Record<string, unknown>): ConflictResolution[] {
    const conflicts: ConflictResolution[] = [];
    const allKeys = new Set([...Object.keys(obj1), ...Object.keys(obj2)]);

    for (const key of allKeys) {
      const val1 = obj1[key];
      const val2 = obj2[key];

      if (val1 !== undefined && val2 !== undefined && val1 !== val2) {
        conflicts.push({
          field: key,
          value1: val1,
          value2: val2,
          resolvedValue: val2,
          method: 'inspector',
        });
      }
    }

    return conflicts;
  }

  resolveConflict(conflict: ConflictResolution): unknown {
    switch (conflict.method) {
      case 'timestamp':
        return conflict.value1;
      case 'priority':
        return conflict.value2;
      case 'inspector':
      default:
        return conflict.resolvedValue;
    }
  }

  normalizeOutput(output: unknown, role: Role): unknown {
    const normalizedOutputs: Record<Role, (o: unknown) => unknown> = {
      planner: (o) => this.normalizeJSON(o, ['tasks', 'executionOrder']),
      analyzer: (o) => this.normalizeJSON(o, ['requirements', 'dependencies', 'techStack']),
      creator: (o) => this.normalizeFiles(o),
      tester: (o) => this.normalizeJSON(o, ['suites']),
      inspector: (o) => this.normalizeJSON(o, ['decision', 'issues', 'summary']),
      documenter: (o) => this.normalizeJSON(o, ['readme', 'generatedFiles']),
    };

    return normalizedOutputs[role]?.(output) || output;
  }

  private normalizeJSON(output: unknown, requiredFields: string[]): unknown {
    if (!output || typeof output !== 'object') {
      return { data: output };
    }

    const obj = output as Record<string, unknown>;
    const normalized: Record<string, unknown> = {};

    for (const field of requiredFields) {
      if (field in obj) {
        normalized[field] = obj[field];
      }
    }

    return { ...obj, ...normalized };
  }

  private normalizeFiles(output: unknown): unknown {
    if (!output || typeof output !== 'object') {
      return output;
    }

    const obj = output as Record<string, unknown>;
    
    if (Array.isArray(obj.files)) {
      return {
        files: obj.files.map((f: unknown) => {
          if (typeof f === 'object' && f !== null) {
            const file = f as Record<string, unknown>;
            return {
              path: file.path || 'unknown',
              operation: file.operation || 'create',
              content: file.content || '',
            };
          }
          return f;
        }),
      };
    }

    return obj;
  }

  mergeOutputs(outputs: Map<Role, AggregatedResult>): Record<Role, unknown> {
    const merged: Record<Role, unknown> = {} as Record<Role, unknown>;

    for (const [role, result] of outputs) {
      merged[role] = this.normalizeOutput(result.output, role);
    }

    this.logger.info(`[ResultAggregator] Merged ${outputs.size} outputs`);
    return merged;
  }
}

export const resultAggregator = new ResultAggregator();