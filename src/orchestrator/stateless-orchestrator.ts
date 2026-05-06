import { EventEmitter } from 'events';
import { MCPAdapter } from '../mcp/adapter.js';
import { MCPServer, type MCPServerConfig } from '../mcp/server.js';
import { MCPContextProvider } from '../mcp/context-provider.js';
import { OutputValidator, type ValidationResult } from '../mcp/output-validator.js';
import { PipelineEngine, type PipelineStage } from '../orchestrator/pipeline/pipeline-engine.js';
import { RoleRouter } from '../orchestrator/role-router.js';
import { ExecutionEngine } from '../orchestrator/execution-engine.js';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';
import type { Session } from '../mcp/session-store.js';

export interface StatelessOrchestratorConfig {
  ollamaUrl: string;
  sessionStorageDir: string;
  maxRetries: number;
  timeout: number;
  mcpAdapter: MCPAdapter;
}

export interface StatelessOrchestratorInput {
  task: string;
  sessionId?: string;
}

export interface RoleExecutionResult {
  role: Role;
  output: unknown;
  success: boolean;
  validation: ValidationResult;
  retries: number;
  duration: number;
  error?: string;
}

export class StatelessOrchestrator extends EventEmitter {
  private config: StatelessOrchestratorConfig;
  private mcpAdapter: MCPAdapter;
  private contextProvider: MCPContextProvider;
  private outputValidator: OutputValidator;
  private pipelineEngine: PipelineEngine;
  private roleRouter: RoleRouter;
  private executionEngine: ExecutionEngine;
  private logger: Logger;
  private currentSessionId: string | null;

  constructor(config: StatelessOrchestratorConfig) {
    super();

    this.config = config;
    this.mcpAdapter = config.mcpAdapter;
    this.contextProvider = new MCPContextProvider(this.mcpAdapter.getSessionStore());
    this.outputValidator = new OutputValidator(config.maxRetries);
    this.pipelineEngine = new PipelineEngine();
    this.roleRouter = new RoleRouter(config.ollamaUrl);
    this.executionEngine = new ExecutionEngine(config.ollamaUrl);
    this.logger = new Logger();
    this.currentSessionId = null;
  }

  async initialize(): Promise<void> {
    await this.mcpAdapter.initialize();
    await this.contextProvider.initialize();
    this.logger.info('[StatelessOrchestrator] Initialized with MCP Adapter');
  }

  async run(input: StatelessOrchestratorInput): Promise<Session> {
    const startTime = Date.now();
    const sessionId = await this.ensureSession(input);

    this.logger.info(`[StatelessOrchestrator:${sessionId}] Starting task: ${input.task}`);
    this.emit('task:start', { sessionId, task: input.task });

    const pipeline = this.pipelineEngine.getPipeline();

    for (const stage of pipeline.stages) {
      this.logger.info(`[StatelessOrchestrator:${sessionId}] Stage: ${stage.name}`);
      this.emit('stage:start', { sessionId, stage: stage.name });

      const result = await this.executeStageWithMCP(sessionId, stage);

      await this.mcpAdapter.addContextToSession(sessionId, stage.role, result.output);
      await this.mcpAdapter.completeStage(sessionId, stage.name, !result.success);

      if (!result.success) {
        this.logger.error(`[StatelessOrchestrator:${sessionId}] Stage ${stage.name} failed: ${result.error}`);
        
        if (stage.failureRules.includes(result.error || '')) {
          await this.mcpAdapter.updateSession(sessionId, { error: result.error });
          throw new Error(`Pipeline failed at stage ${stage.name}: ${result.error}`);
        }
      } else {
        this.logger.info(`[StatelessOrchestrator:${sessionId}] Stage ${stage.name} completed`);
        this.emit('stage:complete', { sessionId, stage: stage.name, output: result.output });
      }
    }

    const finalSession = await this.mcpAdapter.getSession(sessionId);
    const duration = Date.now() - startTime;

    this.logger.info(`[StatelessOrchestrator:${sessionId}] Pipeline completed in ${duration}ms`);
    this.emit('task:complete', { sessionId, duration });

    return finalSession!;
  }

  private async ensureSession(input: StatelessOrchestratorInput): Promise<string> {
    if (input.sessionId) {
      const session = await this.mcpAdapter.getSession(input.sessionId);
      if (!session) {
        throw new Error(`Session not found: ${input.sessionId}`);
      }
      this.currentSessionId = session.id;
      return session.id;
    }

    const session = await this.mcpAdapter.createSession(input.task);
    this.currentSessionId = session.id;
    return session.id;
  }

  private async executeStageWithMCP(
    sessionId: string,
    stage: PipelineStage
  ): Promise<RoleExecutionResult> {
    const startTime = Date.now();
    let retries = 0;
    let lastError: string | undefined;

    while (retries < stage.maxRetries) {
      const result = await this.executeRoleWithMCP(sessionId, stage.role);

      if (result.validation.valid) {
        return {
          ...result,
          duration: Date.now() - startTime,
        };
      }

      retries++;
      lastError = result.validation.errors.join('; ');

      this.logger.warn(`[StatelessOrchestrator:${sessionId}] Retry ${retries}/${stage.maxRetries}: ${lastError}`);

      if (retries < stage.maxRetries) {
        await this.delay(1000 * retries);
      }
    }

    return {
      role: stage.role,
      output: null,
      success: false,
      validation: {
        valid: false,
        contract: null,
        errors: [lastError || 'Max retries exceeded'],
        sanitizedOutput: null,
      },
      retries,
      duration: Date.now() - startTime,
      error: lastError,
    };
  }

  private async executeRoleWithMCP(
    sessionId: string,
    role: Role
  ): Promise<RoleExecutionResult> {
    const startTime = Date.now();

    const context = await this.contextProvider.getContext(sessionId, role);
    const model = this.roleRouter.getModelForRole(role);

    this.logger.info(`[StatelessOrchestrator:${sessionId}] Executing role: ${role} with model: ${model}`);

    const prompt = this.buildMCPPrompt(role, context);
    let rawOutput: unknown;
    let executionError: string | undefined;

    try {
      rawOutput = await this.executionEngine.execute(role, prompt, model, this.config.timeout);
    } catch (e) {
      executionError = e instanceof Error ? e.message : String(e);
    }

    const validation = this.outputValidator.validate(rawOutput, role);

    if (validation.valid) {
      await this.contextProvider.addContextEntry(
        sessionId,
        JSON.stringify(validation.sanitizedOutput),
        { role, stage: role }
      );
    }

    return {
      role,
      output: validation.sanitizedOutput,
      success: validation.valid,
      validation,
      retries: 0,
      duration: Date.now() - startTime,
      error: executionError || (validation.valid ? undefined : validation.errors.join('; ')),
    };
  }

  private buildMCPPrompt(role: Role, context: {
    task: string;
    previousOutputs: Record<Role, unknown>;
    memoryContext: string[];
    sessionContext?: {
      planner?: unknown;
      analyzer?: unknown;
      creator?: unknown;
      tester?: unknown;
      inspector?: unknown;
      documenter?: unknown;
    };
  }): string {
    const roleTemplates: Record<Role, string> = {
      planner: `You are a Planner. Given the task: "${context.task}"

Previous outputs: ${JSON.stringify(context.previousOutputs, null, 2)}
Memory context: ${context.memoryContext.join('\n') || 'No prior memory'}

Generate a task graph with at least one task. Each task should have:
- id (UUID)
- name
- description
- dependencies (array of task IDs)
- priority

Output ONLY valid JSON:
{"tasks": [{"id": "uuid", "name": "string", "description": "string", "dependencies": [], "priority": "medium"}], "executionOrder": ["id1", "id2"]}`,

      analyzer: `You are an Analyzer. Given the task: "${context.task}"

Previous planner output: ${JSON.stringify(context.previousOutputs.planner || {})}
Memory context: ${context.memoryContext.join('\n') || 'No prior memory'}

Analyze requirements, dependencies, and tech stack.

Output ONLY valid JSON:
{"requirements": [{"id": "uuid", "description": "string", "type": "feature", "priority": "medium"}], "dependencies": [{"name": "string", "version": "string"}], "techStack": {"language": "typescript"}}`,

      creator: `You are a Creator. Given the task: "${context.task}"

Analysis: ${JSON.stringify(context.previousOutputs.analyzer || {})}
Memory context: ${context.memoryContext.join('\n') || 'No prior memory'}

Files to create based on requirements.

Output ONLY valid JSON:
{"files": [{"path": "src/index.ts", "operation": "create", "content": "// code here"}]}`,

      tester: `You are a Tester. Create tests for the generated code.

Project context: ${JSON.stringify(context.previousOutputs.creator || {})}
Memory context: ${context.memoryContext.join('\n') || 'No prior memory'}

Output ONLY valid JSON:
{"suites": [{"name": "main", "file": "tests/main.test.ts", "cases": [{"id": "uuid", "name": "test", "description": "test", "type": "unit"}]}]}`,

      inspector: `You are an Inspector. Validate the output.

Creator output: ${JSON.stringify(context.previousOutputs.creator || {})}
Tester output: ${JSON.stringify(context.previousOutputs.tester || {})}

Review architecture, security, code quality.

Output ONLY valid JSON:
{"decision": "approved", "issues": [], "summary": "string", "architectureScore": 80}`,

      documenter: `You are a Documenter. Generate documentation.

Project: ${JSON.stringify(context.previousOutputs)}
Memory context: ${context.memoryContext.join('\n') || 'No prior memory'}

Output ONLY valid JSON:
{"readme": {"title": "string", "description": "string"}, "generatedFiles": ["README.md"]}`,
    };

    return roleTemplates[role] || `Execute role ${role} for task: ${context.task}`;
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async handleMCPMessage(message: unknown, sessionId: string): Promise<unknown> {
    return this.mcpAdapter.getPrimaryMCP().server.handleMessage(message, sessionId);
  }

  getMCPAdapter(): MCPAdapter {
    return this.mcpAdapter;
  }
}
