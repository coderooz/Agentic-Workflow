import { EventEmitter } from 'events';
import { RoleRouter } from './role-router.js';
import { ExecutionEngine } from './execution-engine.js';
import { RetryManager } from './retry-manager.js';
import { StateManager, PipelineState } from './state-manager.js';
import { MemoryRetriever } from '../memory/retriever.js';
import { PipelineEngine, PipelineStage } from './pipeline/pipeline-engine.js';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';
import type { QueueTask, TaskPriority } from '../queue/task-queue.js';
import { OrchestratorQueue } from '../queue/orchestrator-queue.js';

export interface OrchestratorConfig {
  maxRetries: number;
  timeout: number;
  ollamaUrl: string;
}

export interface OrchestratorInput {
  task: string;
  context?: Record<string, unknown>;
}

export interface RoleResult {
  role: Role;
  output: unknown;
  success: boolean;
  retries: number;
  duration: number;
  error?: string;
}

export class Orchestrator extends EventEmitter {
  private config: OrchestratorConfig;
  private roleRouter: RoleRouter;
  private executionEngine: ExecutionEngine;
  private retryManager: RetryManager;
  private stateManager: StateManager;
  private memoryRetriever: MemoryRetriever;
  private pipelineEngine: PipelineEngine;
  private logger: Logger;
  private orchestratorQueue?: OrchestratorQueue;

  constructor(config: Partial<OrchestratorConfig> = {}) {
    super();

    this.config = {
      maxRetries: config.maxRetries ?? 5,
      timeout: config.timeout ?? 60000,
      ollamaUrl: config.ollamaUrl ?? 'http://localhost:11434',
    };

    this.roleRouter = new RoleRouter(this.config.ollamaUrl);
    this.executionEngine = new ExecutionEngine(this.config.ollamaUrl);
    this.retryManager = new RetryManager(this.config.maxRetries);
    this.stateManager = new StateManager();
    this.memoryRetriever = new MemoryRetriever();
    this.pipelineEngine = new PipelineEngine();
    this.logger = new Logger();
    this.orchestratorQueue = undefined;
  }

  async initializeQueue(): Promise<void> {
    this.orchestratorQueue = new OrchestratorQueue();
    await this.orchestratorQueue.initialize();
    this.orchestratorQueue.on('task', async (task: QueueTask) => {
      this.emit('queue-task', task);
    });
    this.logger.info('Queue system initialized');
  }

  async submitToQueue(task: string, priority: TaskPriority = 1, metadata?: Record<string, unknown>): Promise<QueueTask | null> {
    if (!this.orchestratorQueue) {
      await this.initializeQueue();
    }
    return this.orchestratorQueue!.submitTask(task, priority, metadata);
  }

  startQueueScheduler(): void {
    if (!this.orchestratorQueue) return;
    this.orchestratorQueue.startScheduler();
  }

  stopQueueScheduler(): void {
    if (!this.orchestratorQueue) return;
    this.orchestratorQueue.stopScheduler();
  }

  isQueueActive(): boolean {
    return this.orchestratorQueue?.isSchedulerRunning() ?? false;
  }

  async run(input: OrchestratorInput): Promise<PipelineState> {
    const startTime = Date.now();
    this.logger.info(`Starting orchestrator for task: ${input.task}`);

    let state = await this.stateManager.createState(input.task, input.context);

    const pipeline = this.pipelineEngine.getPipeline();

    for (const stage of pipeline.stages) {
      this.logger.info(`Executing stage: ${stage.name}`);

      state = await this.executeStage(stage, state);

      if (state.error) {
        this.logger.error(`Stage ${stage.name} failed: ${state.error}`);
        if (stage.failureRules.includes(state.error)) {
          throw new Error(`Pipeline failed at stage ${stage.name}: ${state.error}`);
        }
      }
    }

    state.metadata.endTime = Date.now();
    state.metadata.duration = state.metadata.endTime - startTime;

    this.logger.info(`Pipeline completed in ${state.metadata.duration}ms`);
    return state;
  }

  private async executeStage(stage: PipelineStage, state: PipelineState): Promise<PipelineState> {
    let retries = 0;
    let lastError: string | undefined;

    while (retries < stage.maxRetries) {
      const result = await this.executeRole(stage.role, state);

      if (result.success) {
        state = await this.stateManager.setRoleOutput(stage.role, result.output);
        return state;
      }

      retries++;
      lastError = result.error;

      const feedback = this.retryManager.analyzeFailure(result.error || 'Unknown error');
      this.logger.warn(`Retry ${retries}/${stage.maxRetries}: ${feedback}`);

      const metadata = { ...state.metadata, totalRetries: retries };
      state = await this.stateManager.updateState(state, { metadata, error: feedback });
    }

    return await this.stateManager.updateState(state, { error: lastError });
  }

  private async executeRole(role: Role, state: PipelineState): Promise<RoleResult> {
    const startTime = Date.now();
    const model = this.roleRouter.getModelForRole(role);

    this.logger.info(`Executing role ${role} with model ${model}`);

    const context = await this.memoryRetriever.retrieve(state.task, 5);

    const prompt = this.buildRolePrompt(role, state, context);

    let output: unknown;
    let success = false;
    let error: string | undefined;

    try {
      output = await this.executionEngine.execute(role, prompt, model, this.config.timeout);
      success = true;
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    }

    return {
      role,
      output,
      success,
      retries: 0,
      duration: Date.now() - startTime,
      error,
    };
  }

  private getRoleOutput(state: PipelineState, role: Role): unknown {
    return state.context[role]?.output ?? null;
  }

  private buildRolePrompt(role: Role, state: PipelineState, context: string[]): string {
    const rolePrompts: Record<Role, string> = {
      planner: `You are a Planner. Given the task: "${state.task}"
        
Previous output: ${JSON.stringify(this.getRoleOutput(state, 'planner'))}
Retrieved context: ${context.join('\n')}

Generate a task graph with at least one task. Each task should have:
- id (UUID)
- name
- description
- dependencies (array of task IDs)
- priority

Output ONLY valid JSON matching this schema:
{"tasks": [{"id": "uuid", "name": "string", "description": "string", "dependencies": [], "priority": "medium"}], "executionOrder": ["id1", "id2"]}`,

      analyzer: `You are an Analyzer. Given the task: "${state.task}"

Previous: ${JSON.stringify(this.getRoleOutput(state, 'planner'))}
Retrieved context: ${context.join('\n')}

Analyze requirements, dependencies, and tech stack.

Output ONLY valid JSON:
{"requirements": [{"id": "uuid", "description": "string", "type": "feature", "priority": "medium"}], "dependencies": [{"name": "string", "version": "string"}], "techStack": {"language": "typescript"}}`,

      creator: `You are a Creator. Given the task: "${state.task}"

Analysis: ${JSON.stringify(this.getRoleOutput(state, 'analyzer'))}
Files to create based on requirements.

Output ONLY valid JSON:
{"files": [{"path": "src/index.ts", "operation": "create", "content": "// code here"}]}`,

      tester: `You are a Tester. Create tests for the generated code.

Code: ${JSON.stringify(this.getRoleOutput(state, 'creator'))}

Output ONLY valid JSON:
{"suites": [{"name": "main", "file": "tests/main.test.ts", "cases": [{"id": "uuid", "name": "test", "description": "test", "type": "unit"}]}]}`,

      inspector: `You are an Inspector. Validate the output.

Creator: ${JSON.stringify(this.getRoleOutput(state, 'creator'))}
Tester: ${JSON.stringify(this.getRoleOutput(state, 'tester'))}

Review architecture, security, code quality. Output ONLY valid JSON:
{"decision": "approved", "issues": [], "summary": "string", "architectureScore": 80}`,

      documenter: `You are a Documenter. Generate documentation.

Project: ${JSON.stringify({
        planner: this.getRoleOutput(state, 'planner'),
        analyzer: this.getRoleOutput(state, 'analyzer'),
        creator: this.getRoleOutput(state, 'creator'),
      })}

Output ONLY valid JSON:
{"readme": {"title": "string", "description": "string"}, "generatedFiles": ["README.md"]}`,
    };

    return rolePrompts[role] || `Execute role ${role} for task: ${state.task}`;
  }

  async getState(): Promise<PipelineState> {
    return this.stateManager.getCurrentState();
  }

  async reset(): Promise<void> {
    await this.stateManager.reset();
    this.logger.info('Orchestrator state reset');
  }
}

export type { PipelineState } from './state-manager.js';
