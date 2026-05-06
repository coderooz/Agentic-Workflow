import { RoleRouter } from './role-router.js';
import { ExecutionEngine } from './execution-engine.js';
import { RetryManager } from './retry-manager.js';
import { StateManager, PipelineState } from './state-manager.js';
import { MemoryRetriever } from '../memory/retriever.js';
import { PipelineEngine, PipelineStage } from './pipeline/pipeline-engine.js';
import { MCPServer, type MCPServerConfig, type MCPToolHandler } from '../mcp/server.js';
import { type Session, SessionStore } from '../mcp/session-store.js';
import { Logger } from '../utils/logger.js';
import { OutputValidator } from '../mcp/output-validator.js';
import type { Role } from '../roles/planner/types.js';

export interface MCOrchestratorConfig {
  maxRetries: number;
  timeout: number;
  ollamaUrl: string;
  sessionStorageDir?: string;
}

export interface MCOrchestratorInput {
  task: string;
  sessionId?: string;
}

export interface RoleResult {
  role: Role;
  output: unknown;
  success: boolean;
  retries: number;
  duration: number;
  error?: string;
}

export class MCOrchestrator {
  private config: MCOrchestratorConfig;
  private roleRouter: RoleRouter;
  private executionEngine: ExecutionEngine;
  private retryManager: RetryManager;
  private stateManager: StateManager;
  private memoryRetriever: MemoryRetriever;
  private pipelineEngine: PipelineEngine;
  private sessionStore: SessionStore;
  private mcpServer: MCPServer;
  private logger: Logger;
  private currentSessionId: string | null;

  constructor(config: Partial<MCOrchestratorConfig> = {}) {
    this.config = {
      maxRetries: config.maxRetries ?? 5,
      timeout: config.timeout ?? 120000,
      ollamaUrl: config.ollamaUrl ?? 'http://localhost:11434',
      sessionStorageDir: config.sessionStorageDir ?? './sessions',
    };

    this.roleRouter = new RoleRouter(this.config.ollamaUrl);
    this.executionEngine = new ExecutionEngine(this.config.ollamaUrl, this.logger);
    this.retryManager = new RetryManager(this.config.maxRetries);
    this.stateManager = new StateManager();
    this.memoryRetriever = new MemoryRetriever();
    this.pipelineEngine = new PipelineEngine();
    this.sessionStore = new SessionStore({ storageDir: this.config.sessionStorageDir });
    this.logger = new Logger();
    this.currentSessionId = null;

    const mcpConfig: MCPServerConfig = {
      name: 'agentic-workflow',
      version: '1.0.0',
      protocolVersion: '2024-11-05',
    };
    this.mcpServer = new MCPServer(mcpConfig);
    this.registerTools();
  }

  async initialize(): Promise<void> {
    await this.sessionStore.initialize();
    this.logger.info('MCOrchestrator initialized');
  }

  async run(input: MCOrchestratorInput): Promise<PipelineState> {
    const startTime = Date.now();
    this.logger.info(`Starting orchestrator for task: ${input.task}`);

    let session: Session;

    if (input.sessionId) {
      session = await this.sessionStore.getSession(input.sessionId) as Session;
      if (!session) {
        throw new Error(`Session not found: ${input.sessionId}`);
      }
      this.logger.info(`Resuming session: ${input.sessionId}`);
    } else {
      session = await this.sessionStore.createSession(input.task);
    }

    this.currentSessionId = session.id;

    const savedContext: Record<string, unknown> = {};
    const roles: Role[] = ['planner', 'analyzer', 'creator', 'tester', 'inspector', 'documenter'];
    for (const role of roles) {
      const roleOutput = session.context[role]?.output;
      if (roleOutput !== undefined) {
        savedContext[role] = roleOutput;
      }
    }

    let state = await this.stateManager.createState(input.task, savedContext);

    const pipeline = this.pipelineEngine.getPipeline();

    for (const stage of pipeline.stages) {
      this.logger.info(`Executing stage: ${stage.name}`);

      state = await this.executeStage(stage, state);

      const roleOutput = state.context[stage.role]?.output;
      this.logger.debug(`[MCOrchestrator] Role ${stage.role} output: ${JSON.stringify(roleOutput)?.substring(0, 200)}`);

      await this.sessionStore.addRoleOutput(
        session.id,
        stage.role,
        roleOutput
      );

      if (state.error) {
        this.logger.error(`Stage ${stage.name} failed: ${state.error}`);
        await this.sessionStore.completeStage(session.id, stage.name, true);
        if (stage.failureRules.includes(state.error)) {
          await this.sessionStore.updateSession(session.id, { error: state.error });
          throw new Error(`Pipeline failed at stage ${stage.name}: ${state.error}`);
        }
      } else {
        await this.sessionStore.completeStage(session.id, stage.name, false);
      }
    }

    const finalState = await this.sessionStore.getSession(session.id);
    if (finalState) {
      await this.sessionStore.updateSession(session.id, {
        error: undefined,
      });
    }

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

      state = await this.stateManager.updateState(state, {
        error: feedback,
        metadata: { ...state.metadata, totalRetries: retries },
      });
    }

    return await this.stateManager.updateState(state, { error: lastError });
  }

  private async executeRole(role: Role, state: PipelineState): Promise<RoleResult> {
    const startTime = Date.now();
    const model = this.roleRouter.getModelForRole(role);

    this.logger.info(`Executing role ${role} with model ${model}`);

    let context = await this.memoryRetriever.retrieve(state.task, 5);

    if (context.length === 0) {
      context = this.getFallbackContext(role, state.task);
      this.logger.info(`[MCOrchestrator] Using fallback context for ${role}: ${context.length} entries`);
    } else {
      this.logger.info(`[MCOrchestrator] Retrieved ${context.length} context entries for ${role}`);
    }

    const prompt = this.buildRolePrompt(role, state, context);

    let output: unknown;
    let success = false;
    let error: string | undefined;

    try {
      output = await this.executionEngine.execute(role, prompt, model, this.config.timeout);
      success = true;
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
      this.logger.error(`[MCOrchestrator] ${role} execution error:`, error);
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

  private getFallbackContext(role: Role, task: string): string[] {
    const fallbacks: Record<Role, string[]> = {
      planner: [
        `Task: ${task}`,
        `Required JSON structure: {"tasks": [{"id": "uuid", "name": "string", "description": "string", "dependencies": [], "priority": "medium"}], "executionOrder": ["id1", "id2"]}`,
        'Previous context: None - generate from task description',
      ],
      analyzer: [
        `Task: ${task}`,
        `Required: requirements array, dependencies array, techStack object`,
      ],
      creator: [
        `Task: ${task}`,
        `Required: files array with {path, operation, content}`,
        'Example: {"files": [{"path": "src/index.ts", "operation": "create", "content": "..."}]}',
      ],
      tester: [
        `Task: ${task}`,
        `Required: suites array with test cases`,
      ],
      inspector: [
        `Task: ${task}`,
        `Required: decision, issues array, summary`,
      ],
      documenter: [
        `Task: ${task}`,
        `Required: readme object, generatedFiles array`,
      ],
    };

    return fallbacks[role] || [`Task: ${task}`];
  }

  private registerTools(): void {
    this.mcpServer.registerTool(
      {
        name: 'create_session',
        description: 'Create a new workflow session',
        inputSchema: {
          type: 'object',
          properties: {
            task: { type: 'string', description: 'The task to execute' },
          },
          required: ['task'],
        },
      },
      async (params) => {
        const session = await this.sessionStore.createSession(params.task as string);
        return {
          content: [{ type: 'text', text: JSON.stringify({ sessionId: session.id }) }],
        };
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'resume_session',
        description: 'Resume an existing workflow session',
        inputSchema: {
          type: 'object',
          properties: {
            sessionId: { type: 'string', description: 'The session ID to resume' },
          },
          required: ['sessionId'],
        },
      },
      async (params) => {
        const session = await this.sessionStore.getSession(params.sessionId as string);
        if (!session) {
          return {
            content: [{ type: 'text', text: 'Session not found' }],
            isError: true,
          };
        }

        await this.run({ task: session.task, sessionId: session.id });
        const updatedSession = await this.sessionStore.getSession(session.id);

        return {
          content: [{ type: 'text', text: JSON.stringify(updatedSession) }],
        };
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'list_sessions',
        description: 'List all workflow sessions',
        inputSchema: {
          type: 'object',
        },
      },
      async () => {
        const sessions = await this.sessionStore.listSessions();
        return {
          content: [{ type: 'text', text: JSON.stringify(sessions) }],
        };
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'get_session',
        description: 'Get a workflow session by ID',
        inputSchema: {
          type: 'object',
          properties: {
            sessionId: { type: 'string', description: 'The session ID' },
          },
          required: ['sessionId'],
        },
      },
      async (params) => {
        const session = await this.sessionStore.getSession(params.sessionId as string);
        if (!session) {
          return {
            content: [{ type: 'text', text: 'Session not found' }],
            isError: true,
          };
        }
        return {
          content: [{ type: 'text', text: JSON.stringify(session, null, 2) }],
        };
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'delete_session',
        description: 'Delete a workflow session',
        inputSchema: {
          type: 'object',
          properties: {
            sessionId: { type: 'string', description: 'The session ID to delete' },
          },
          required: ['sessionId'],
        },
      },
      async (params) => {
        const deleted = await this.sessionStore.deleteSession(params.sessionId as string);
        return {
          content: [{ type: 'text', text: deleted ? 'Session deleted' : 'Session not found' }],
        };
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'run_pipeline',
        description: 'Run the full pipeline for a task',
        inputSchema: {
          type: 'object',
          properties: {
            task: { type: 'string', description: 'The task to execute' },
            sessionId: { type: 'string', description: 'Optional session ID to resume' },
          },
          required: ['task'],
        },
      },
      async (params, sessionId) => {
        try {
          const result = await this.run({
            task: params.task as string,
            sessionId: params.sessionId as string | undefined,
          });
          return {
            content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
          };
        } catch (e) {
          return {
            content: [{ type: 'text', text: String(e) }],
            isError: true,
          };
        }
      }
    );
  }

  async handleMCPMessage(
    message: unknown,
    sessionId: string
  ): Promise<unknown> {
    return this.mcpServer.handleMessage(message, sessionId);
  }

  async getState(): Promise<PipelineState> {
    return this.stateManager.getCurrentState();
  }

  async reset(): Promise<void> {
    await this.stateManager.reset();
    this.currentSessionId = null;
    this.logger.info('MCOrchestrator state reset');
  }
}
