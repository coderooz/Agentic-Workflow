import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';

export interface Conflict {
  id: string;
  type: 'duplicate_modification' | 'incompatible_plan' | 'contradictory_output' | 'circular_dependency';
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: string;
  target: string;
  description: string;
  details: Record<string, unknown>;
  timestamp: number;
  resolved: boolean;
  resolution?: string;
}

export interface FileModification {
  path: string;
  modifiedBy: string;
  operation: 'create' | 'update' | 'delete';
  timestamp: number;
  content?: string;
}

export interface PlanComparison {
  planA: Record<string, unknown>;
  planB: Record<string, unknown>;
  sourceA: string;
  sourceB: string;
}

export class ConflictDetector extends EventEmitter {
  private logger: Logger;
  private fileModifications: Map<string, FileModification[]>;
  private detectedConflicts: Map<string, Conflict>;
  private conflictCounter: number;

  constructor() {
    super();
    this.logger = new Logger();
    this.fileModifications = new Map();
    this.detectedConflicts = new Map();
    this.conflictCounter = 0;
  }

  detectFileModificationConflicts(modification: FileModification): Conflict[] {
    const conflicts: Conflict[] = [];

    const existingMods = this.fileModifications.get(modification.path) || [];

    for (const existing of existingMods) {
      if (existing.modifiedBy !== modification.modifiedBy) {
        if (
          (existing.operation === 'delete' && modification.operation !== 'create') ||
          (modification.operation === 'delete' && existing.operation !== 'create')
        ) {
          const conflict = this.createConflict(
            'duplicate_modification',
            'high',
            existing.modifiedBy,
            modification.modifiedBy,
            `Conflicting file modifications on ${modification.path}: ${existing.operation} vs ${modification.operation}`,
            {
              path: modification.path,
              operation1: existing.operation,
              operation2: modification.operation,
            }
          );

          conflicts.push(conflict);
        } else if (
          existing.operation === 'create' &&
          modification.operation === 'create'
        ) {
          const conflict = this.createConflict(
            'duplicate_modification',
            'medium',
            existing.modifiedBy,
            modification.modifiedBy,
            `Duplicate file creation on ${modification.path}`,
            {
              path: modification.path,
              operation1: 'create',
              operation2: 'create',
            }
          );

          conflicts.push(conflict);
        }
      }
    }

    existingMods.push(modification);
    this.fileModifications.set(modification.path, existingMods);

    for (const conflict of conflicts) {
      this.detectedConflicts.set(conflict.id, conflict);
      this.emit('conflict:detected', conflict);
    }

    return conflicts;
  }

  detectIncompatiblePlans(comparison: PlanComparison): Conflict[] {
    const conflicts: Conflict[] = [];

    const incompatibilities = this.findIncompatibilities(comparison.planA, comparison.planB);

    for (const incompatibility of incompatibilities) {
      const conflict = this.createConflict(
        'incompatible_plan',
        incompatibility.severity,
        comparison.sourceA,
        comparison.sourceB,
        `Incompatible plans: ${incompatibility.description}`,
        {
          field: incompatibility.field,
          valueA: incompatibility.valueA,
          valueB: incompatibility.valueB,
        }
      );

      conflicts.push(conflict);
    }

    for (const conflict of conflicts) {
      this.detectedConflicts.set(conflict.id, conflict);
      this.emit('conflict:detected', conflict);
    }

    return conflicts;
  }

  detectContradictoryOutputs(outputA: unknown, outputB: unknown, sourceA: string, sourceB: string): Conflict[] {
    const conflicts: Conflict[] = [];

    if (
      typeof outputA === 'object' &&
      outputA !== null &&
      typeof outputB === 'object' &&
      outputB !== null
    ) {
      const objA = outputA as Record<string, unknown>;
      const objB = outputB as Record<string, unknown>;

      for (const key of Object.keys(objA)) {
        if (key in objB && objA[key] !== objB[key]) {
          const conflict = this.createConflict(
            'contradictory_output',
            'medium',
            sourceA,
            sourceB,
            `Contradictory outputs for field: ${key}`,
            {
              field: key,
              valueA: objA[key],
              valueB: objB[key],
            }
          );

          conflicts.push(conflict);
        }
      }
    }

    for (const conflict of conflicts) {
      this.detectedConflicts.set(conflict.id, conflict);
      this.emit('conflict:detected', conflict);
    }

    return conflicts;
  }

  detectCircularDependencies(dependencyChain: string[]): Conflict[] {
    const conflicts: Conflict[] = [];

    const visited = new Set<string>();

    for (const nodeId of dependencyChain) {
      if (visited.has(nodeId)) {
        const cycleStart = dependencyChain.indexOf(nodeId);
        const cycle = dependencyChain.slice(cycleStart);

        const conflict = this.createConflict(
          'circular_dependency',
          'critical',
          cycle[0],
          cycle[cycle.length - 1],
          `Circular dependency detected: ${cycle.join(' -> ')} -> ${cycle[0]}`,
          { cycle }
        );

        conflicts.push(conflict);
        this.logger.error(`Circular dependency: ${cycle.join(' -> ')}`);
      }

      visited.add(nodeId);
    }

    for (const conflict of conflicts) {
      this.detectedConflicts.set(conflict.id, conflict);
      this.emit('conflict:detected', conflict);
    }

    return conflicts;
  }

  resolveConflict(conflictId: string, resolution: string): boolean {
    const conflict = this.detectedConflicts.get(conflictId);
    if (!conflict) return false;

    conflict.resolved = true;
    conflict.resolution = resolution;

    this.logger.info(`Conflict resolved: ${conflictId} -> ${resolution}`);
    this.emit('conflict:resolved', { conflictId, resolution });

    return true;
  }

  getActiveConflicts(): Conflict[] {
    return Array.from(this.detectedConflicts.values()).filter((c) => !c.resolved);
  }

  getResolvedConflicts(): Conflict[] {
    return Array.from(this.detectedConflicts.values()).filter((c) => c.resolved);
  }

  getAllConflicts(): Conflict[] {
    return Array.from(this.detectedConflicts.values());
  }

  getConflictsByType(type: Conflict['type']): Conflict[] {
    return Array.from(this.detectedConflicts.values()).filter((c) => c.type === type);
  }

  getConflictSummary(): {
    total: number;
    active: number;
    resolved: number;
    bySeverity: Record<string, number>;
    byType: Record<string, number>;
  } {
    const all = this.getAllConflicts();
    const active = this.getActiveConflicts();
    const resolved = this.getResolvedConflicts();

    const bySeverity: Record<string, number> = {};
    const byType: Record<string, number> = {};

    for (const conflict of all) {
      bySeverity[conflict.severity] = (bySeverity[conflict.severity] || 0) + 1;
      byType[conflict.type] = (byType[conflict.type] || 0) + 1;
    }

    return {
      total: all.length,
      active: active.length,
      resolved: resolved.length,
      bySeverity,
      byType,
    };
  }

  private findIncompatibilities(
    planA: Record<string, unknown>,
    planB: Record<string, unknown>
  ): Array<{ field: string; valueA: unknown; valueB: unknown; severity: Conflict['severity']; description: string }> {
    const incompatibilities: Array<{ field: string; valueA: unknown; valueB: unknown; severity: Conflict['severity']; description: string }> = [];

    for (const key of Object.keys(planA)) {
      if (key in planB) {
        const valueA = planA[key];
        const valueB = planB[key];

        if (typeof valueA === 'object' && valueA !== null && typeof valueB === 'object' && valueB !== null) {
          const aKeys = new Set(Object.keys(valueA as Record<string, unknown>));
          const bKeys = new Set(Object.keys(valueB as Record<string, unknown>));

          const conflictingKeys = [...aKeys].filter((k) => bKeys.has(k));

          for (const cKey of conflictingKeys) {
            const valA = (valueA as Record<string, unknown>)[cKey];
            const valB = (valueB as Record<string, unknown>)[cKey];

            if (valA !== valB) {
              incompatibilities.push({
                field: `${key}.${cKey}`,
                valueA: valA,
                valueB: valB,
                severity: 'high',
                description: `Field ${key}.${cKey} has incompatible values`,
              });
            }
          }
        } else if (valueA !== valueB) {
          incompatibilities.push({
            field: key,
            valueA,
            valueB,
            severity: 'medium',
            description: `Field ${key} has incompatible values`,
          });
        }
      }
    }

    return incompatibilities;
  }

  private createConflict(
    type: Conflict['type'],
    severity: Conflict['severity'],
    source: string,
    target: string,
    description: string,
    details: Record<string, unknown>
  ): Conflict {
    this.conflictCounter++;

    return {
      id: `conflict_${this.conflictCounter}_${Date.now()}`,
      type,
      severity,
      source,
      target,
      description,
      details,
      timestamp: Date.now(),
      resolved: false,
    };
  }

  clear(): void {
    this.fileModifications.clear();
    this.detectedConflicts.clear();
    this.conflictCounter = 0;
    this.logger.info('Conflict detector cleared');
  }
}
