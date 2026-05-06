import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import { SessionStore } from '../mcp/session-store.js';
import { MCPContextProvider } from '../mcp/context-provider.js';
import { PipelineEngine } from '../orchestrator/pipeline/pipeline-engine.js';
import { RoleRouter } from '../orchestrator/role-router.js';
import { ExecutionEngine } from '../orchestrator/execution-engine.js';
import type {
  Plugin,
  PluginCapability,
  PluginMethod,
  PluginExecutionContext,
  PluginInitializeResult,
} from './plugin-types.js';
import type { Role } from '../roles/planner/types.js';

export interface MCPPluginConfig {
  ollamaUrl: string;
  sessionStorageDir: string;
  maxRetries: number;
  timeout: number;
}

export class MCPPlugin extends EventEmitter implements Plugin {
  id: string;
  type: 'mcp' = 'mcp';
  name: string;
  version: string;
  description: string;
  capabilities: PluginCapability[];
  priority: number;
  metadata: Record<string, unknown>;

  private config: MCPPluginConfig;
  private sessionStore: SessionStore;
  private contextProvider: MCPContextProvider;
  private pipelineEngine: PipelineEngine;
  private roleRouter: RoleRouter;
  private executionEngine: ExecutionEngine;
  private logger: Logger;
  private currentSessionId: string | null;

  initialized: boolean = false;
  methods: Map<string, PluginMethod>;

  constructor(config: MCPPluginConfig) {
    super();

    this.id = 'mcp-core';
    this.name = 'MCP Core Plugin';
    this.version = '1.0.0';
    this.description = 'Core MCP capabilities for session, context, and pipeline execution';

    this.config = config;
    this.sessionStore = new SessionStore({ storageDir: config.sessionStorageDir });
    this.contextProvider = new MCPContextProvider(this.sessionStore);
    this.pipelineEngine = new PipelineEngine();
    this.roleRouter = new RoleRouter(config.ollamaUrl);
    this.executionEngine = new ExecutionEngine(config.ollamaUrl);
    this.logger = new Logger();
    this.currentSessionId = null;
    this.methods = new Map();

    this.capabilities = [
      {
        name: 'session_management',
        category: 'session',
        methods: ['createSession', 'getSession', 'updateSession', 'listSessions', 'deleteSession'],
        priority: 100,
      },
      {
        name: 'context_management',
        category: 'context',
        methods: ['getContext', 'saveContext', 'clearContext'],
        priority: 100,
      },
      {
        name: 'pipeline_execution',
        category: 'tool',
        methods: ['executePipeline', 'executeStage', 'validateOutput'],
        priority: 100,
      },
    ];

    this.metadata = {
      ollamaUrl: config.ollamaUrl,
      sessionStorageDir: config.sessionStorageDir,
    };

    this.registerMethods();
  }

  private registerMethods(): void {
    this.methods.set('createSession', {
      name: 'createSession',
      executor: async (ctx) => {
        const task = ctx.params?.task as string;
        if (!task) throw new Error('Task required');
        return this.sessionStore.createSession(task);
      },
    });

    this.methods.set('getSession', {
      name: 'getSession',
      executor: async (ctx) => {
        const sessionId = ctx.params?.sessionId as string;
        if (!sessionId) throw new Error('Session ID required');
        return this.sessionStore.getSession(sessionId);
      },
    });

    this.methods.set('listSessions', {
      name: 'listSessions',
      executor: async () => {
        return this.sessionStore.listSessions();
      },
    });

    this.methods.set('getContext', {
      name: 'getContext',
      executor: async (ctx) => {
        const sessionId = ctx.params?.sessionId as string;
        const role = ctx.params?.role as Role;
        if (!sessionId) throw new Error('Session ID required');
        return this.contextProvider.getContext(sessionId, role || 'planner');
      },
    });

    this.methods.set('executePipeline', {
      name: 'executePipeline',
      executor: async (ctx) => {
        const task = ctx.params?.task as string;
        const sessionId = ctx.params?.sessionId as string | undefined;
        if (!task) throw new Error('Task required');
        return this.executePipeline(task, sessionId);
      },
    });
  }

  async init(): Promise<PluginInitializeResult> {
    try {
      await this.sessionStore.initialize();
      await this.contextProvider.initialize();
      this.initialized = true;
      this.logger.info('[MCPPlugin] Initialized');
      return { success: true };
    } catch (e) {
      const error = e instanceof Error ? e.message : String(e);
      this.logger.error('[MCPPlugin] Init error:', error);
      return { success: false, error };
    }
  }

  async destroy(): Promise<void> {
    this.initialized = false;
    this.logger.info('[MCPPlugin] Destroyed');
  }

  async execute(method: string, context: PluginExecutionContext): Promise<unknown> {
    const handler = this.methods.get(method);
    if (!handler) {
      throw new Error(`Method not found: ${method}`);
    }
    return handler.executor(context);
  }

  private async executePipeline(task: string, sessionId?: string): Promise<unknown> {
    let session;

    if (sessionId) {
      session = await this.sessionStore.getSession(sessionId);
      if (!session) throw new Error(`Session not found: ${sessionId}`);
    } else {
      session = await this.sessionStore.createSession(task);
    }

    this.currentSessionId = session.id;
    const pipeline = this.pipelineEngine.getPipeline();

    for (const stage of pipeline.stages) {
      this.emit('stage:start', { sessionId: session.id, stage: stage.name });

      const context = await this.contextProvider.getContext(session.id, stage.role);
      const model = this.roleRouter.getModelForRole(stage.role);
      const prompt = this.buildPrompt(stage.role, context);

      let output: unknown;
      try {
        output = await this.executionEngine.execute(stage.role, prompt, model, this.config.timeout);
        await this.sessionStore.addRoleOutput(session.id, stage.role, output);
      } catch (e) {
        this.logger.error(`[MCPPlugin:${session.id}] Stage ${stage.name} failed:`, e);
        await this.sessionStore.completeStage(session.id, stage.name, true);
        throw e;
      }

      await this.sessionStore.completeStage(session.id, stage.name, false);
      this.emit('stage:complete', { sessionId: session.id, stage: stage.name, output });
    }

    return this.sessionStore.getSession(session.id);
  }

  private buildPrompt(role: Role, context: {
    task: string;
    previousOutputs: Record<Role, unknown>;
    memoryContext: string[];
  }): string {
    const templates: Record<Role, string> = {
      planner: `You are a Planner. Task: "${context.task}"

Previous: ${JSON.stringify(context.previousOutputs)}
Context: ${context.memoryContext.join('\n') || 'None'}

Generate JSON:
{"tasks": [{"id": "uuid", "name": "string", "description": "string", "dependencies": [], "priority": "medium"}], "executionOrder": ["id1"]}`,

      analyzer: `You are an Analyzer. Task: "${context.task}"

Analysis of: ${JSON.stringify(context.previousOutputs.planner || {})}
Context: ${context.memoryContext.join('\n') || 'None'}

JSON:
{"requirements": [{"id": "uuid", "description": "string", "type": "feature", "priority": "medium"}], "dependencies": [], "techStack": {}}`,

      creator: `You are a Creator. Task: "${context.task}"

Files: ${JSON.stringify(context.previousOutputs.analyzer || {})}

JSON:
{"files": [{"path": "src/index.ts", "operation": "create", "content": "// code"}]}`,

      tester: `You are a Tester.

JSON:
{"suites": [{"name": "main", "file": "tests/test.ts", "cases": []}]}`,

      inspector: `You are an Inspector.

JSON:
{"decision": "approved", "issues": [], "summary": "string", "architectureScore": 80}`,

      documenter: `You are a Documenter.

JSON:
{"readme": {"title": "string", "description": "string"}, "generatedFiles": []}`,
    };

    return templates[role] || `Execute ${role} for: ${context.task}`;
  }

  getSessionStore(): SessionStore {
    return this.sessionStore;
  }
}