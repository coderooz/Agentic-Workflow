import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export interface CognitionSignal {
  id: string;
  type: 'plan_update' | 'dependency_change' | 'execution_signal' | 'reasoning_update' | 'conflict_alert';
  source: string;
  target?: string;
  payload: Record<string, unknown>;
  timestamp: number;
  priority: 'low' | 'normal' | 'high' | 'critical';
}

export interface SharedReasoningState {
  taskId: string;
  currentPlan: Record<string, unknown>;
  dependencyStatus: Map<string, 'pending' | 'ready' | 'completed' | 'failed'>;
  activeConflicts: string[];
  reasoningSnapshot: string;
  lastUpdated: number;
}

export interface CognitionSubscription {
  agentId: string;
  roles: Role[];
  signalTypes: CognitionSignal['type'][];
}

export class CognitionBus extends EventEmitter {
  private logger: Logger;
  private signalQueue: CognitionSignal[];
  private maxQueueSize: number;
  private subscriptions: Map<string, CognitionSubscription>;
  private sharedStates: Map<string, SharedReasoningState>;
  private processing: boolean;

  constructor(maxQueueSize: number = 200) {
    super();
    this.logger = new Logger();
    this.signalQueue = [];
    this.maxQueueSize = maxQueueSize;
    this.subscriptions = new Map();
    this.sharedStates = new Map();
    this.processing = false;
  }

  subscribe(agentId: string, subscription: CognitionSubscription): void {
    this.subscriptions.set(agentId, {
      ...subscription,
      roles: [...subscription.roles],
      signalTypes: [...subscription.signalTypes],
    });

    this.logger.info(`Agent ${agentId} subscribed to cognition bus`);
    this.emit('subscription:added', { agentId, subscription });
  }

  unsubscribe(agentId: string): void {
    this.subscriptions.delete(agentId);
    this.logger.info(`Agent ${agentId} unsubscribed from cognition bus`);
  }

  publishSignal(signal: Omit<CognitionSignal, 'id' | 'timestamp'>): string {
    const fullSignal: CognitionSignal = {
      ...signal,
      id: `sig_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: Date.now(),
    };

    this.signalQueue.push(fullSignal);

    if (this.signalQueue.length > this.maxQueueSize) {
      const removed = this.signalQueue.shift();
      this.logger.warn(`Dropped oldest signal: ${removed?.id}`);
    }

    this.logger.debug(
      `[CognitionBus] ${signal.source} published: ${signal.type} (${signal.priority})`
    );

    this.distributeSignal(fullSignal);
    this.emit('signal:published', fullSignal);

    return fullSignal.id;
  }

  updateSharedState(taskId: string, updates: Partial<SharedReasoningState>): void {
    const existing = this.sharedStates.get(taskId);

    if (!existing) {
      this.sharedStates.set(taskId, {
        taskId,
        currentPlan: updates.currentPlan || {},
        dependencyStatus: updates.dependencyStatus || new Map(),
        activeConflicts: updates.activeConflicts || [],
        reasoningSnapshot: updates.reasoningSnapshot || '',
        lastUpdated: Date.now(),
      });
    } else {
      if (updates.currentPlan) {
        existing.currentPlan = { ...existing.currentPlan, ...updates.currentPlan };
      }
      if (updates.dependencyStatus) {
        for (const [key, value] of updates.dependencyStatus) {
          existing.dependencyStatus.set(key, value);
        }
      }
      if (updates.activeConflicts) {
        existing.activeConflicts = [...updates.activeConflicts];
      }
      if (updates.reasoningSnapshot) {
        existing.reasoningSnapshot = updates.reasoningSnapshot;
      }
      existing.lastUpdated = Date.now();
    }

    this.logger.info(`Shared state updated for task: ${taskId}`);
    this.emit('state:updated', { taskId, updates });
  }

  getSharedState(taskId: string): SharedReasoningState | undefined {
    return this.sharedStates.get(taskId);
  }

  getAllSharedStates(): SharedReasoningState[] {
    return Array.from(this.sharedStates.values());
  }

  getSignalsForAgent(agentId: string, limit: number = 50): CognitionSignal[] {
    const subscription = this.subscriptions.get(agentId);
    if (!subscription) return [];

    return this.signalQueue
      .filter((signal) => {
        if (signal.target && signal.target !== agentId) return false;
        if (subscription.signalTypes.length > 0 && !subscription.signalTypes.includes(signal.type)) return false;
        return true;
      })
      .slice(-limit);
  }

  clearSignals(): void {
    const count = this.signalQueue.length;
    this.signalQueue = [];
    this.logger.info(`Cleared ${count} signals from cognition bus`);
  }

  clearSharedStates(): void {
    this.sharedStates.clear();
    this.logger.info('Cleared all shared reasoning states');
  }

  private distributeSignal(signal: CognitionSignal): void {
    for (const [agentId, subscription] of this.subscriptions) {
      if (signal.target && signal.target !== agentId) continue;

      if (subscription.signalTypes.length > 0 && !subscription.signalTypes.includes(signal.type)) {
        continue;
      }

      this.emit(`signal:${agentId}`, signal);
    }

    if (!signal.target) {
      this.emit('signal:broadcast', signal);
    }
  }

  getSignalCount(): number {
    return this.signalQueue.length;
  }

  getSubscriptionCount(): number {
    return this.subscriptions.size;
  }

  export(): { signals: CognitionSignal[]; states: SharedReasoningState[] } {
    return {
      signals: [...this.signalQueue],
      states: Array.from(this.sharedStates.values()),
    };
  }
}
