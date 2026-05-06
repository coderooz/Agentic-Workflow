import { readFileSync } from 'fs';
import { Logger } from '../../utils/logger.js';
import { Role } from '../../roles/planner/types.js';

export interface PipelineStage {
  name: string;
  role: Role;
  entryConditions: string[];
  exitConditions: string[];
  failureRules: string[];
  maxRetries: number;
}

export interface PipelineConfig {
  stages: PipelineStage[];
  parallelExecution: boolean;
  continueOnFailure: boolean;
}

export interface PipelineState {
  currentStageIndex: number;
  completedStages: string[];
  failedStages: string[];
  data: Record<string, unknown>;
}

const DEFAULT_PIPELINE: PipelineConfig = {
  stages: [
    {
      name: 'planning',
      role: 'planner',
      entryConditions: ['task_input: true'],
      exitConditions: ['task_graph: valid'],
      failureRules: ['no task graph generated', 'invalid task structure'],
      maxRetries: 5,
    },
    {
      name: 'analysis',
      role: 'analyzer',
      entryConditions: ['task_graph: available'],
      exitConditions: ['requirements: valid', 'dependencies: resolved', 'tech_stack: defined'],
      failureRules: ['missing requirements', 'unresolved dependencies'],
      maxRetries: 5,
    },
    {
      name: 'development',
      role: 'creator',
      entryConditions: ['requirements: valid'],
      exitConditions: ['code_generated: true', 'files_created: true'],
      failureRules: ['code generation failed', 'file creation failed'],
      maxRetries: 5,
    },
    {
      name: 'testing',
      role: 'tester',
      entryConditions: ['code_generated: true'],
      exitConditions: ['tests_created: true', 'tests_executable: true'],
      failureRules: ['tests creation failed', 'test execution failed'],
      maxRetries: 5,
    },
    {
      name: 'validation',
      role: 'inspector',
      entryConditions: ['tests_passed: true'],
      exitConditions: ['approval: granted', 'issues: resolved'],
      failureRules: ['approval denied', 'critical issues'],
      maxRetries: 3,
    },
    {
      name: 'documentation',
      role: 'documenter',
      entryConditions: ['approval: granted'],
      exitConditions: ['docs_generated: true'],
      failureRules: [],
      maxRetries: 3,
    },
  ],
  parallelExecution: false,
  continueOnFailure: false,
};

export class PipelineEngine {
  private config: PipelineConfig;
  private logger: Logger;
  private state: PipelineState;

  constructor(configPath?: string) {
    this.logger = new Logger();

    if (configPath) {
      this.config = this.loadConfig(configPath);
    } else {
      this.config = DEFAULT_PIPELINE;
    }

    this.state = {
      currentStageIndex: 0,
      completedStages: [],
      failedStages: [],
      data: {},
    };
  }

  private loadConfig(configPath: string): PipelineConfig {
    try {
      const content = readFileSync(configPath, 'utf-8');
      const parsed = JSON.parse(content);
      return parsed as PipelineConfig;
    } catch (e) {
      this.logger.warn(`Failed to load config, using default: ${e}`);
      return DEFAULT_PIPELINE;
    }
  }

  async execute(
    stageName: string,
    executeRole: (role: Role, context: Record<string, unknown>) => Promise<unknown>
  ): Promise<{ success: boolean; data: unknown; error?: string }> {
    const stage = this.config.stages.find((s) => s.name === stageName);
    if (!stage) {
      throw new Error(`Unknown stage: ${stageName}`);
    }

    this.logger.info(`Executing stage: ${stageName}`);

    for (let attempt = 1; attempt <= stage.maxRetries; attempt++) {
      try {
        const result = await executeRole(stage.role, this.state.data);

        if (this.validateExitConditions(stage, result)) {
          this.state.data[stageName] = result;
          this.state.completedStages.push(stageName);
          this.state.currentStageIndex++;
          this.logger.info(`Stage ${stageName} completed successfully`);
          return { success: true, data: result };
        }
      } catch (e) {
        const error = e instanceof Error ? e.message : String(e);
        if (stage.failureRules.some((rule) => error.toLowerCase().includes(rule.toLowerCase()))) {
          this.logger.error(`Stage ${stageName} failed: ${error}`);
          this.state.failedStages.push(stageName);
          return { success: false, data: null, error };
        }
      }
    }

    const error = `Max retries (${stage.maxRetries}) reached for stage ${stageName}`;
    this.logger.error(error);
    this.state.failedStages.push(stageName);
    return { success: false, data: null, error };
  }

  async executeFullPipeline(
    executeRole: (role: Role, context: Record<string, unknown>) => Promise<unknown>
  ): Promise<{ success: boolean; stages: PipelineState['completedStages']; failed: PipelineState['failedStages'] }> {
    this.logger.info('Starting full pipeline execution');

    for (const stage of this.config.stages) {
      const result = await this.execute(stage.name, executeRole);

      if (!result.success) {
        if (!this.config.continueOnFailure) {
          this.logger.error(`Pipeline halted at stage ${stage.name}`);
          return {
            success: false,
            stages: this.state.completedStages,
            failed: this.state.failedStages,
          };
        }
      }
    }

    this.logger.info('Full pipeline completed');
    return {
      success: true,
      stages: this.state.completedStages,
      failed: this.state.failedStages,
    };
  }

  getPipeline(): PipelineConfig {
    return this.config;
  }

  getStages(): PipelineStage[] {
    return this.config.stages;
  }

  getCurrentStage(): PipelineStage | null {
    return this.config.stages[this.state.currentStageIndex] || null;
  }

  getState(): PipelineState {
    return { ...this.state };
  }

  reset(): void {
    this.state = {
      currentStageIndex: 0,
      completedStages: [],
      failedStages: [],
      data: {},
    };
    this.logger.info('Pipeline state reset');
  }

  private validateExitConditions(stage: PipelineStage, result: unknown): boolean {
    const resultStr = JSON.stringify(result);
    return stage.exitConditions.every((condition) => {
      const [key, value] = condition.split(': ');
      if (!value) return true;
      return resultStr.includes(value);
    });
  }
}

export const pipelineEngine = new PipelineEngine();