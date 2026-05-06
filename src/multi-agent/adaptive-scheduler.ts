import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import type { TaskNode } from './dependency-graph-engine.js';

export interface ExecutionUnit {
  nodeId: string;
  priority: number;
  estimatedDuration: number;
  dependencies: string[];
  retryCount: number;
  criticalPathMember: boolean;
}

export interface SchedulePlan {
  executionOrder: string[];
  parallelGroups: string[][];
  estimatedTotalDuration: number;
  criticalPathNodes: string[];
}

export interface SchedulingConfig {
  maxConcurrent: number;
  retryBackoffMultiplier: number;
  criticalPathPriorityBoost: number;
  resourceAware: boolean;
}

const DEFAULT_SCHEDULING_CONFIG: SchedulingConfig = {
  maxConcurrent: 3,
  retryBackoffMultiplier: 1.5,
  criticalPathPriorityBoost: 2,
  resourceAware: true,
};

export class AdaptiveScheduler extends EventEmitter {
  private logger: Logger;
  private config: SchedulingConfig;
  private executionHistory: Map<string, { attempts: number; lastAttempt: number; durations: number[] }>;
  private activeUnits: Set<string>;
  private completedUnits: Set<string>;

  constructor(config: Partial<SchedulingConfig> = {}) {
    super();
    this.logger = new Logger();
    this.config = { ...DEFAULT_SCHEDULING_CONFIG, ...config };
    this.executionHistory = new Map();
    this.activeUnits = new Set();
    this.completedUnits = new Set();
  }

  createSchedule(nodes: TaskNode[], criticalPathNodes: string[]): SchedulePlan {
    this.logger.info(`Creating schedule for ${nodes.length} nodes`);

    const executionUnits: ExecutionUnit[] = nodes.map((node) => ({
      nodeId: node.id,
      priority: this.calculatePriority(node, criticalPathNodes.includes(node.id)),
      estimatedDuration: this.getAdjustedDuration(node),
      dependencies: node.dependencies,
      retryCount: node.retryCount,
      criticalPathMember: criticalPathNodes.includes(node.id),
    }));

    const parallelGroups = this.buildParallelGroups(executionUnits);
    const executionOrder = this.flattenParallelGroups(parallelGroups);
    const estimatedTotalDuration = this.estimateTotalDuration(parallelGroups);

    this.logger.info(
      `Schedule created: ${executionOrder.length} units in ${parallelGroups.length} groups, ` +
      `est. ${estimatedTotalDuration}ms`
    );

    return {
      executionOrder,
      parallelGroups,
      estimatedTotalDuration,
      criticalPathNodes,
    };
  }

  rescheduleAfterFailure(failedNodeId: string, nodes: TaskNode[], criticalPathNodes: string[]): SchedulePlan {
    this.logger.warn(`Rescheduling after failure: ${failedNodeId}`);

    this.executionHistory.set(failedNodeId, {
      ...this.executionHistory.get(failedNodeId),
      attempts: (this.executionHistory.get(failedNodeId)?.attempts || 0) + 1,
      lastAttempt: Date.now(),
    });

    const affectedNodes = nodes.filter((node) => node.dependencies.includes(failedNodeId));

    for (const affectedNode of affectedNodes) {
      if (!this.completedUnits.has(affectedNode.id)) {
        affectedNode.status = 'pending';
      }
    }

    return this.createSchedule(nodes, criticalPathNodes);
  }

  recordExecution(nodeId: string, duration: number, success: boolean): void {
    const history = this.executionHistory.get(nodeId) || {
      attempts: 0,
      lastAttempt: 0,
      durations: [],
    };

    history.attempts++;
    history.lastAttempt = Date.now();
    history.durations.push(duration);

    this.executionHistory.set(nodeId, history);

    if (success) {
      this.completedUnits.add(nodeId);
    }

    this.activeUnits.delete(nodeId);
    this.emit('execution:recorded', { nodeId, duration, success });
  }

  startExecution(nodeId: string): void {
    this.activeUnits.add(nodeId);
    this.emit('execution:started', { nodeId });
  }

  getExecutionHistory(nodeId: string): { attempts: number; lastAttempt: number; durations: number[] } | undefined {
    return this.executionHistory.get(nodeId);
  }

  getActiveExecutions(): string[] {
    return Array.from(this.activeUnits);
  }

  getCompletedExecutions(): string[] {
    return Array.from(this.completedUnits);
  }

  private calculatePriority(node: TaskNode, isCriticalPath: boolean): number {
    let priority = node.retryCount * this.config.retryBackoffMultiplier;

    if (isCriticalPath) {
      priority *= this.config.criticalPathPriorityBoost;
    }

    const basePriority = this.getBasePriorityForRole(node.role);
    priority += basePriority;

    return priority;
  }

  private getBasePriorityForRole(role: string): number {
    const priorities: Record<string, number> = {
      planner: 10,
      analyzer: 9,
      creator: 8,
      tester: 7,
      inspector: 6,
      documenter: 5,
    };
    return priorities[role] || 5;
  }

  private getAdjustedDuration(node: TaskNode): number {
    const history = this.executionHistory.get(node.id);

    if (history && history.durations.length > 0) {
      const avgDuration = history.durations.reduce((sum, d) => sum + d, 0) / history.durations.length;
      const retryFactor = Math.pow(this.config.retryBackoffMultiplier, node.retryCount);
      return avgDuration * retryFactor;
    }

    return node.estimatedDuration;
  }

  private buildParallelGroups(units: ExecutionUnit[]): string[][] {
    const levels: Map<string, number> = new Map();
    const assigned = new Set<string>();

    const getLevel = (nodeId: string): number => {
      if (levels.has(nodeId)) return levels.get(nodeId)!;
      if (assigned.has(nodeId)) return levels.get(nodeId)!;

      const unit = units.find((u) => u.nodeId === nodeId);
      if (!unit || unit.dependencies.length === 0) {
        levels.set(nodeId, 0);
        assigned.add(nodeId);
        return 0;
      }

      let maxDepLevel = -1;
      for (const depId of unit.dependencies) {
        maxDepLevel = Math.max(maxDepLevel, getLevel(depId));
      }

      const level = maxDepLevel + 1;
      levels.set(nodeId, level);
      assigned.add(nodeId);
      return level;
    };

    for (const unit of units) {
      getLevel(unit.nodeId);
    }

    const groups: Map<number, string[]> = new Map();

    for (const [nodeId, level] of levels) {
      if (!groups.has(level)) {
        groups.set(level, []);
      }

      const group = groups.get(level)!;

      if (this.config.resourceAware && group.length >= this.config.maxConcurrent) {
        const nextLevel = level + 1;
        if (!groups.has(nextLevel)) {
          groups.set(nextLevel, []);
        }
        groups.get(nextLevel)!.push(nodeId);
      } else {
        group.push(nodeId);
      }
    }

    return Array.from(groups.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([, nodes]) => this.sortByPriority(nodes, units));
  }

  private sortByPriority(nodeIds: string[], units: ExecutionUnit[]): string[] {
    return nodeIds.sort((a, b) => {
      const unitA = units.find((u) => u.nodeId === a);
      const unitB = units.find((u) => u.nodeId === b);
      return (unitB?.priority || 0) - (unitA?.priority || 0);
    });
  }

  private flattenParallelGroups(groups: string[][]): string[] {
    const order: string[] = [];
    for (const group of groups) {
      order.push(...group);
    }
    return order;
  }

  private estimateTotalDuration(groups: string[][]): number {
    let total = 0;

    for (const group of groups) {
      const maxDuration = Math.max(
        ...group.map((nodeId) => {
          const history = this.executionHistory.get(nodeId);
          if (history && history.durations.length > 0) {
            return history.durations[history.durations.length - 1];
          }
          return 10000;
        })
      );
      total += maxDuration;
    }

    return total;
  }

  reset(): void {
    this.executionHistory.clear();
    this.activeUnits.clear();
    this.completedUnits.clear();
    this.logger.info('Scheduler reset');
  }
}
