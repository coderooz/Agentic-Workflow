import { EventEmitter } from 'events';
import { SessionStore, type Session } from '../mcp/session-store.js';
import { MCPServer, type MCPServerConfig, type MCPToolHandler } from '../mcp/server.js';
import { MCPContextProvider } from '../mcp/context-provider.js';
import { OutputValidator, type ValidationResult } from '../mcp/output-validator.js';
import { MemoryRetriever } from '../memory/retriever.js';
import { PipelineEngine, type PipelineStage } from '../orchestrator/pipeline/pipeline-engine.js';
import { RoleRouter } from '../orchestrator/role-router.js';
import { ExecutionEngine } from '../orchestrator/execution-engine.js';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export interface MCPCentralConfig {
  ollamaUrl: string;
  sessionStorageDir: string;
  maxRetries: number;
  timeout: number;
}

export interface MCPCentralInput {
  task: string;
  sessionId?: string;
}

export interface MCPRoleResult {
  role: Role;
  output: unknown;
  success: boolean;
  validation: ValidationResult;
  retries: number;
  duration: number;
  error?: string;
}

export class MCPCentralHub extends EventEmitter {
  private config: MCPCentralConfig;
  private sessionStore: SessionStore;
  private mcpServer: MCPServer;
  private contextProvider: MCPContextProvider;
  private outputValidator: OutputValidator;
  private memoryRetriever: MemoryRetriever;
  private pipelineEngine: PipelineEngine;
  private roleRouter: RoleRouter;
  private executionEngine: ExecutionEngine;
  private logger: Logger;
  private currentSessionId: string | null;

  constructor(config: Partial<MCPCentralConfig> = {}) {
    super();

    this.config = {
      ollamaUrl: config.ollamaUrl ?? 'http://localhost:11434',
      sessionStorageDir: config.sessionStorageDir ?? './sessions',
      maxRetries: config.maxRetries ?? 3,
      timeout: config.timeout ?? 60000,
    };

    this.sessionStore = new SessionStore({ storageDir: this.config.sessionStorageDir });
    this.mcpServer = this.createMCPServer();
    this.contextProvider = new MCPContextProvider(this.sessionStore);
    this.outputValidator = new OutputValidator(this.config.maxRetries);
    this.memoryRetriever = new MemoryRetriever();
    this.pipelineEngine = new PipelineEngine();
    this.roleRouter = new RoleRouter(this.config.ollamaUrl);
    this.executionEngine = new ExecutionEngine(this.config.ollamaUrl);
    this.logger = new Logger();
    this.currentSessionId = null;

    this.registerTools();
  }

  private createMCPServer(): MCPServer {
    const mcpConfig: MCPServerConfig = {
      name: 'agentic-workflow-central',
      version: '1.0.0',
      protocolVersion: '2024-11-05',
    };
    return new MCPServer(mcpConfig);
  }

  async initialize(): Promise<void> {
    await this.sessionStore.initialize();
    await this.contextProvider.initialize();
    this.logger.info('MCPCentralHub initialized');
  }

  async run(input: MCPCentralInput): Promise<Session> {
    const startTime = Date.now();
    const sessionId = await this.ensureSession(input);
    
    this.logger.info(`[MCP:${sessionId}] Starting pipeline for task: ${input.task}`);
    this.emit('session:start', { sessionId, task: input.task });

    const pipeline = this.pipelineEngine.getPipeline();

    for (const stage of pipeline.stages) {
      this.logger.info(`[MCP:${sessionId}] Executing stage: ${stage.name}`);
      this.emit('stage:start', { sessionId, stage: stage.name });

      const result = await this.executeStageWithMCP(sessionId, stage);

      await this.sessionStore.addRoleOutput(sessionId, stage.role, result.output);

      if (!result.success) {
        this.logger.error(`[MCP:${sessionId}] Stage ${stage.name} failed: ${result.error}`);
        await this.sessionStore.completeStage(sessionId, stage.name, true);
        
        if (stage.failureRules.includes(result.error || '')) {
          await this.sessionStore.updateSession(sessionId, { error: result.error });
          throw new Error(`Pipeline failed at stage ${stage.name}: ${result.error}`);
        }
      } else {
        await this.sessionStore.completeStage(sessionId, stage.name, false);
        this.logger.info(`[MCP:${sessionId}] Stage ${stage.name} completed successfully`);
        this.emit('stage:complete', { sessionId, stage: stage.name, output: result.output });
      }
    }

    const finalSession = await this.sessionStore.getSession(sessionId);
    const duration = Date.now() - startTime;
    
    this.logger.info(`[MCP:${sessionId}] Pipeline completed in ${duration}ms`);
    this.emit('session:complete', { sessionId, duration });

    return finalSession!;
  }

  private async ensureSession(input: MCPCentralInput): Promise<string> {
    if (input.sessionId) {
      const session = await this.sessionStore.getSession(input.sessionId);
      if (!session) {
        throw new Error(`Session not found: ${input.sessionId}`);
      }
      this.currentSessionId = session.id;
      return session.id;
    }

    const session = await this.sessionStore.createSession(input.task);
    this.currentSessionId = session.id;
    return session.id;
  }

  private async executeStageWithMCP(
    sessionId: string,
    stage: PipelineStage
  ): Promise<MCPRoleResult> {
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
      
      this.logger.warn(`[MCP:${sessionId}] Retry ${retries}/${stage.maxRetries}: ${lastError}`);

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
  ): Promise<MCPRoleResult> {
    const startTime = Date.now();
    const context = await this.contextProvider.getContext(sessionId, role);
    const model = this.roleRouter.getModelForRole(role);

    this.logger.info(`[MCP:${sessionId}] Executing role ${role} with model ${model}`);
    this.logger.info(`[MCP:${sessionId}] Context size: ${context.memoryContext.length} memory entries`);

    const prompt = this.buildMCPPrompt(role, context);
    let rawOutput: unknown;
    let error: string | undefined;

    try {
      rawOutput = await this.executionEngine.execute(role, prompt, model, this.config.timeout);
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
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
      error: validation.valid ? undefined : validation.errors.join('; '),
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
Memory context: ${context.memoryContext.join('\n')}

Generate a task graph with at least one task. Each task should have:
- id (UUID)
- name
- description
- dependencies (array of task IDs)
- priority

Output ONLY valid JSON matching this schema:
{"tasks": [{"id": "uuid", "name": "string", "description": "string", "dependencies": [], "priority": "medium"}], "executionOrder": ["id1", "id2"]}`,

      analyzer: `You are an Analyzer. Given the task: "${context.task}"

Previous planner output: ${JSON.stringify(context.previousOutputs.planner || {})}
Memory context: ${context.memoryContext.join('\n')}

Analyze requirements, dependencies, and tech stack.

Output ONLY valid JSON:
{"requirements": [{"id": "uuid", "description": "string", "type": "feature", "priority": "medium"}], "dependencies": [{"name": "string", "version": "string"}], "techStack": {"language": "typescript"}}`,

      creator: `You are a Creator. Given the task: "${context.task}"

Analysis: ${JSON.stringify(context.previousOutputs.analyzer || {})}
Memory context: ${context.memoryContext.join('\n')}

Files to create based on requirements.

Output ONLY valid JSON:
{"files": [{"path": "src/index.ts", "operation": "create", "content": "// code here"}]}`,

      tester: `You are a Tester. Create tests for the generated code.

Project context: ${JSON.stringify(context.previousOutputs.creator || {})}
Memory context: ${context.memoryContext.join('\n')}

Output ONLY valid JSON:
{"suites": [{"name": "main", "file": "tests/main.test.ts", "cases": [{"id": "uuid", "name": "test", "description": "test", "type": "unit"}]}]}`,

      inspector: `You are an Inspector. Validate the output.

Creator output: ${JSON.stringify(context.previousOutputs.creator || {})}
Tester output: ${JSON.stringify(context.previousOutputs.tester || {})}

Review architecture, security, code quality. Output ONLY valid JSON:
{"decision": "approved", "issues": [], "summary": "string", "architectureScore": 80}`,

      documenter: `You are a Documenter. Generate documentation.

Project: ${JSON.stringify(context.previousOutputs)}
Memory context: ${context.memoryContext.join('\n')}

Output ONLY valid JSON:
{"readme": {"title": "string", "description": "string"}, "generatedFiles": ["README.md"]}`,
    };

    return roleTemplates[role] || `Execute role ${role} for task: ${context.task}`;
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private registerTools(): void {
    this.mcpServer.registerTool(
      {
        name: 'mcp_execute_task',
        description: 'Execute a task through MCP central hub',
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
          const session = await this.run({
            task: params.task as string,
            sessionId: params.sessionId as string | undefined,
          });
          return {
            content: [{ type: 'text', text: JSON.stringify(session, null, 2) }],
          };
        } catch (e) {
          return {
            content: [{ type: 'text', text: String(e) }],
            isError: true,
          };
        }
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'mcp_get_context',
        description: 'Get current MCP context for a session',
        inputSchema: {
          type: 'object',
          properties: {
            sessionId: { type: 'string', description: 'The session ID' },
            role: { type: 'string', description: 'The role to get context for' },
          },
          required: ['sessionId'],
        },
      },
      async (params) => {
        const context = await this.contextProvider.getContext(
          params.sessionId as string,
          (params.role as Role) || 'planner'
        );
        return {
          content: [{ type: 'text', text: JSON.stringify(context, null, 2) }],
        };
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'mcp_validate_output',
        description: 'Validate output against role contract',
        inputSchema: {
          type: 'object',
          properties: {
            output: { type: 'string', description: 'The output to validate' },
            role: { type: 'string', description: 'The role type' },
          },
          required: ['output', 'role'],
        },
      },
      async (params) => {
        const result = this.outputValidator.validate(params.output, params.role as string);
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      }
    );
  }

  async handleMCPMessage(message: unknown, sessionId: string): Promise<unknown> {
    return this.mcpServer.handleMessage(message, sessionId);
  }

  getContextProvider(): MCPContextProvider {
    return this.contextProvider;
  }

  getSessionStore(): SessionStore {
    return this.sessionStore;
  }
}