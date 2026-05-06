import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import type { Subtask, SubtaskType } from './task-decomposer.js';

export interface Agent {
  id: string;
  type: SubtaskType;
  status: 'idle' | 'busy' | 'completed' | 'failed';
  currentTask?: string;
  result?: unknown;
  error?: string;
  startedAt?: number;
  completedAt?: number;
}

export interface AgentConfig {
  type: SubtaskType;
  maxConcurrent?: number;
}

export interface AgentManagerConfig {
  maxAgents?: number;
  idleTimeout?: number;
}

export class AgentManager extends EventEmitter {
  private logger: Logger;
  private agents: Map<string, Agent>;
  private config: AgentManagerConfig;
  private availableTypes: Set<SubtaskType>;

  constructor(config: AgentManagerConfig = {}) {
    super();

    this.config = {
      maxAgents: config.maxAgents ?? 10,
      idleTimeout: config.idleTimeout ?? 300000,
    };

    this.agents = new Map();
    this.availableTypes = new Set(['planner', 'analyzer', 'creator', 'tester', 'inspector', 'documenter']);
    this.logger = new Logger();
  }

  initialize(): void {
    this.logger.info('[AgentManager] Initialized');
  }

  registerAgent(type: SubtaskType, id?: string): string {
    const agentId = id || `agent_${type}_${Date.now()}`;

    if (this.agents.size >= (this.config.maxAgents || 10)) {
      const idleAgent = this.findIdleAgent(type);
      if (idleAgent) {
        this.logger.warn(`[AgentManager] Reusing idle agent: ${idleAgent.id}`);
        return idleAgent.id;
      }
      this.logger.warn(`[AgentManager] Max agents reached, waiting`);
      return '';
    }

    const agent: Agent = {
      id: agentId,
      type,
      status: 'idle',
    };

    this.agents.set(agentId, agent);
    this.logger.info(`[AgentManager] Registered agent: ${agentId} (${type})`);

    this.emit('agent:registered', { agentId, type });
    return agentId;
  }

  assignTask(agentId: string, taskId: string): boolean {
    const agent = this.agents.get(agentId);
    if (!agent) {
      this.logger.warn(`[AgentManager] Agent not found: ${agentId}`);
      return false;
    }

    if (agent.status !== 'idle') {
      this.logger.warn(`[AgentManager] Agent not idle: ${agentId}`);
      return false;
    }

    agent.status = 'busy';
    agent.currentTask = taskId;
    agent.startedAt = Date.now();

    this.logger.info(`[AgentManager] Assigned task ${taskId} to agent ${agentId}`);
    this.emit('task:assigned', { agentId, taskId });

    return true;
  }

  completeTask(agentId: string, result: unknown): boolean {
    const agent = this.agents.get(agentId);
    if (!agent) {
      return false;
    }

    agent.status = 'completed';
    agent.result = result;
    agent.completedAt = Date.now();

    this.logger.info(`[AgentManager] Agent ${agentId} completed task`);
    this.emit('task:completed', { agentId, result });

    return true;
  }

  failTask(agentId: string, error: string): boolean {
    const agent = this.agents.get(agentId);
    if (!agent) {
      return false;
    }

    agent.status = 'failed';
    agent.error = error;
    agent.completedAt = Date.now();

    this.logger.error(`[AgentManager] Agent ${agentId} failed: ${error}`);
    this.emit('task:failed', { agentId, error });

    return true;
  }

  releaseAgent(agentId: string): boolean {
    const agent = this.agents.get(agentId);
    if (!agent) {
      return false;
    }

    agent.status = 'idle';
    agent.currentTask = undefined;
    agent.result = undefined;
    agent.error = undefined;
    agent.startedAt = undefined;
    agent.completedAt = undefined;

    this.logger.info(`[AgentManager] Released agent: ${agentId}`);
    return true;
  }

  getAvailableAgent(type: SubtaskType): Agent | null {
    for (const agent of this.agents.values()) {
      if (agent.type === type && agent.status === 'idle') {
        return agent;
      }
    }
    return null;
  }

  private findIdleAgent(type?: SubtaskType): Agent | null {
    for (const agent of this.agents.values()) {
      if (agent.status === 'idle' && (!type || agent.type === type)) {
        return agent;
      }
    }
    return null;
  }

  getAgent(agentId: string): Agent | null {
    return this.agents.get(agentId) || null;
  }

  getAllAgents(): Agent[] {
    return Array.from(this.agents.values());
  }

  getAgentsByType(type: SubtaskType): Agent[] {
    return Array.from(this.agents.values()).filter(a => a.type === type);
  }

  getAgentCount(): { total: number; idle: number; busy: number; completed: number; failed: number } {
    let idle = 0, busy = 0, completed = 0, failed = 0;

    for (const agent of this.agents.values()) {
      switch (agent.status) {
        case 'idle': idle++; break;
        case 'busy': busy++; break;
        case 'completed': completed++; break;
        case 'failed': failed++; break;
      }
    }

    return {
      total: this.agents.size,
      idle,
      busy,
      completed,
      failed,
    };
  }

  clearCompleted(): number {
    let cleared = 0;
    for (const [id, agent] of this.agents) {
      if (agent.status === 'completed' || agent.status === 'failed') {
        this.agents.delete(id);
        cleared++;
      }
    }
    this.logger.info(`[AgentManager] Cleared ${cleared} completed agents`);
    return cleared;
  }

  export(): Agent[] {
    return Array.from(this.agents.values());
  }
}