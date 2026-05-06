import { Logger } from '../utils/logger.js';
import { Role } from '../roles/planner/types.js';

export interface PipelineMetadata {
  startTime?: number;
  endTime?: number;
  duration?: number;
  totalRetries?: number;
}

export interface RoleOutput {
  output: unknown;
  timestamp: number;
}

export interface RoleContext {
  planner?: RoleOutput;
  analyzer?: RoleOutput;
  creator?: RoleOutput;
  tester?: RoleOutput;
  inspector?: RoleOutput;
  documenter?: RoleOutput;
}

export interface PipelineState {
  task: string;
  currentStage: string;
  completedStages: string[];
  failedStages: string[];
  metadata: PipelineMetadata;
  context: RoleContext;
  error?: string;
}

const DEFAULT_ROLE_CONTEXT: RoleContext = {};

const DEFAULT_STATE: PipelineState = {
  task: '',
  currentStage: 'idle',
  completedStages: [],
  failedStages: [],
  metadata: {
    startTime: undefined,
    endTime: undefined,
    duration: undefined,
    totalRetries: 0,
  },
  context: { ...DEFAULT_ROLE_CONTEXT },
};

export class StateManager {
  private currentState: PipelineState;
  private logger: Logger;
  private history: PipelineState[];

  constructor() {
    this.currentState = { ...DEFAULT_STATE, context: {} };
    this.logger = new Logger();
    this.history = [];
  }

  async createState(task: string, initialContext?: Record<string, unknown>): Promise<PipelineState> {
    const context: RoleContext = {};

    if (initialContext) {
      const roles: Role[] = ['planner', 'analyzer', 'creator', 'tester', 'inspector', 'documenter'];
      for (const role of roles) {
        if (initialContext[role] !== undefined) {
          context[role] = {
            output: initialContext[role],
            timestamp: Date.now(),
          };
        }
      }
    }

    this.currentState = {
      ...DEFAULT_STATE,
      task,
      currentStage: 'planning',
      metadata: {
        startTime: Date.now(),
        endTime: undefined,
        duration: undefined,
        totalRetries: 0,
      },
      context,
    };

    this.logger.info(`Created new state for task: ${task}`);
    return this.currentState;
  }

  async updateState(
    state: PipelineState,
    updates: Partial<PipelineState>
  ): Promise<PipelineState> {
    this.history.push({ ...this.currentState });

    this.currentState = {
      ...state,
      ...updates,
      metadata: {
        ...state.metadata,
        ...updates.metadata,
      },
      context: {
        ...state.context,
        ...(updates.context as Partial<RoleContext> || {}),
      },
    };

    this.logger.info('Updated state');
    return this.currentState;
  }

  async setRoleOutput(role: Role, output: unknown): Promise<PipelineState> {
    this.history.push({ ...this.currentState });

    this.currentState = {
      ...this.currentState,
      context: {
        ...this.currentState.context,
        [role]: {
          output,
          timestamp: Date.now(),
        },
      },
    };

    this.logger.info(`Set ${role} output in canonical state`);
    return this.currentState;
  }

  async getRoleOutput(role: Role): Promise<unknown> {
    return this.currentState.context[role]?.output ?? null;
  }

  async markStageComplete(stage: string): Promise<PipelineState> {
    const state = {
      ...this.currentState,
      completedStages: [...this.currentState.completedStages, stage],
      currentStage: this.getNextStage(stage),
    };

    return this.updateState(state, { currentStage: stage });
  }

  async markStageFailed(stage: string, error: string): Promise<PipelineState> {
    const state = {
      ...this.currentState,
      failedStages: [...this.currentState.failedStages, stage],
      error,
      metadata: {
        ...this.currentState.metadata,
        totalRetries: (this.currentState.metadata.totalRetries || 0) + 1,
      },
    };

    return this.updateState(state, { error });
  }

  async getCurrentState(): Promise<PipelineState> {
    return { ...this.currentState, context: { ...this.currentState.context } };
  }

  async getByRole(role: Role): Promise<unknown> {
    return this.currentState.context[role]?.output ?? null;
  }

  async snapshot(): Promise<string> {
    const snapshot = JSON.stringify(this.currentState);
    this.logger.info('Created state snapshot');
    return snapshot;
  }

  async restore(snapshot: string): Promise<void> {
    try {
      const state = JSON.parse(snapshot) as PipelineState;
      this.currentState = state;
      this.logger.info('Restored state from snapshot');
    } catch (e) {
      throw new Error(`Failed to restore state: ${e}`);
    }
  }

  async reset(): Promise<void> {
    this.history.push({ ...this.currentState });
    this.currentState = { ...DEFAULT_STATE, context: {} };
    this.logger.info('State reset');
  }

  getHistory(): PipelineState[] {
    return [...this.history];
  }

  private getNextStage(currentStage: string): string {
    const stages = [
      'planning',
      'analysis',
      'development',
      'testing',
      'validation',
      'documentation',
    ];
    const currentIndex = stages.indexOf(currentStage);
    if (currentIndex >= 0 && currentIndex < stages.length - 1) {
      return stages[currentIndex + 1];
    }
    return 'complete';
  }
}
