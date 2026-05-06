import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import { MCPServer, type MCPToolHandler } from './server.js';
import { SessionStore, type Session } from './session-store.js';
import type { MCPTool } from './types.js';

export interface MCPCapability {
  name: string;
  category: 'context' | 'memory' | 'session' | 'tool' | 'filesystem' | 'terminal' | 'browser' | 'custom';
  mcpSource: string;
  tools: string[];
  priority: number;
}

export interface MCPConnection {
  id: string;
  name: string;
  type: 'primary' | 'external';
  server: MCPServer;
  capabilities: MCPCapability[];
  connected: boolean;
  metadata?: Record<string, unknown>;
}

export interface MCPAdapterConfig {
  primaryMCPConfig: {
    name: string;
    version: string;
    sessionStorageDir: string;
  };
  discoveryIntervalMs?: number;
}

export interface MCPRequest {
  type: 'context' | 'session' | 'tool' | 'capability';
  target?: string;
  payload: Record<string, unknown>;
}

export class MCPAdapter extends EventEmitter {
  private logger: Logger;
  private primaryMCP: MCPConnection;
  private externalMCPs: Map<string, MCPConnection>;
  private capabilityRegistry: Map<string, MCPCapability>;
  private sessionStore: SessionStore;
  private toolCache: Map<string, { mcpId: string; tool: any }>;
  private config: MCPAdapterConfig;
  private discoveryInterval?: NodeJS.Timeout;

  constructor(config: MCPAdapterConfig) {
    super();

    this.config = config;
    this.logger = new Logger();
    this.externalMCPs = new Map();
    this.capabilityRegistry = new Map();
    this.toolCache = new Map();

    this.sessionStore = new SessionStore({
      storageDir: config.primaryMCPConfig.sessionStorageDir,
    });

    const primaryServer = new MCPServer({
      name: config.primaryMCPConfig.name,
      version: config.primaryMCPConfig.version,
    });

    this.primaryMCP = {
      id: 'primary',
      name: config.primaryMCPConfig.name,
      type: 'primary',
      server: primaryServer,
      capabilities: [],
      connected: true,
    };

    this.registerPrimaryCapabilities();
  }

  private registerPrimaryCapabilities(): void {
    const primaryCapabilities: MCPCapability[] = [
      {
        name: 'session_management',
        category: 'session',
        mcpSource: 'primary',
        tools: ['create_session', 'resume_session', 'get_session', 'list_sessions', 'delete_session'],
        priority: 100,
      },
      {
        name: 'context_management',
        category: 'context',
        mcpSource: 'primary',
        tools: ['get_context', 'save_context', 'clear_context'],
        priority: 100,
      },
      {
        name: 'pipeline_execution',
        category: 'tool',
        mcpSource: 'primary',
        tools: ['run_pipeline', 'execute_stage', 'validate_output'],
        priority: 100,
      },
      {
        name: 'task_queue',
        category: 'tool',
        mcpSource: 'primary',
        tools: ['enqueue_task', 'dequeue_task', 'get_task_status'],
        priority: 90,
      },
    ];

    for (const cap of primaryCapabilities) {
      this.capabilityRegistry.set(cap.name, cap);
    }

    this.primaryMCP.capabilities = primaryCapabilities;
  }

  async initialize(): Promise<void> {
    await this.sessionStore.initialize();
    this.registerPrimaryTools();
    this.logger.info('MCP Adapter initialized with primary MCP');
    this.emit('initialized');
  }

  private registerPrimaryTools(): void {
    this.primaryMCP.server.registerTool(
      {
        name: 'create_session',
        description: 'Create a new workflow session',
        inputSchema: {
          type: 'object',
          properties: { task: { type: 'string' } },
          required: ['task'],
        },
      },
      async (params) => {
        const session = await this.sessionStore.createSession(params.task as string);
        return { content: [{ type: 'text', text: JSON.stringify({ sessionId: session.id }) }] };
      }
    );

    this.primaryMCP.server.registerTool(
      {
        name: 'get_session',
        description: 'Get session by ID',
        inputSchema: {
          type: 'object',
          properties: { sessionId: { type: 'string' } },
          required: ['sessionId'],
        },
      },
      async (params) => {
        const session = await this.sessionStore.getSession(params.sessionId as string);
        return { content: [{ type: 'text', text: JSON.stringify(session) }] };
      }
    );

    this.primaryMCP.server.registerTool(
      {
        name: 'list_sessions',
        description: 'List all sessions',
        inputSchema: { type: 'object' },
      },
      async () => {
        const sessions = await this.sessionStore.listSessions();
        return { content: [{ type: 'text', text: JSON.stringify(sessions) }] };
      }
    );

    this.primaryMCP.server.registerTool(
      {
        name: 'resume_session',
        description: 'Resume an existing session',
        inputSchema: {
          type: 'object',
          properties: { sessionId: { type: 'string' } },
          required: ['sessionId'],
        },
      },
      async (params) => {
        const session = await this.sessionStore.getSession(params.sessionId as string);
        return { content: [{ type: 'text', text: JSON.stringify(session) }] };
      }
    );
  }

  async registerExternalMCP(
    id: string,
    name: string,
    server: MCPServer,
    capabilities: MCPCapability[]
  ): Promise<void> {
    const connection: MCPConnection = {
      id,
      name,
      type: 'external',
      server,
      capabilities,
      connected: true,
    };

    this.externalMCPs.set(id, connection);

    for (const cap of capabilities) {
      const existing = this.capabilityRegistry.get(cap.name);
      if (!existing || existing.priority < cap.priority) {
        this.capabilityRegistry.set(cap.name, { ...cap, mcpSource: id });
      }
    }

    this.logger.info(`[MCP Adapter] Registered external MCP: ${name} with ${capabilities.length} capabilities`);
    this.emit('mcp:registered', { id, name, capabilities });
  }

  async discoverCapabilities(): Promise<Map<string, MCPCapability>> {
    const allCapabilities = new Map<string, MCPCapability>();

    allCapabilities.set('session_management', this.capabilityRegistry.get('session_management')!);
    allCapabilities.set('context_management', this.capabilityRegistry.get('context_management')!);
    allCapabilities.set('pipeline_execution', this.capabilityRegistry.get('pipeline_execution')!);

    for (const [id, mcp] of this.externalMCPs) {
      if (mcp.connected) {
        for (const cap of mcp.capabilities) {
          allCapabilities.set(cap.name, { ...cap, mcpSource: id });
        }
      }
    }

    this.logger.info(`[MCP Adapter] Discovered ${allCapabilities.size} capabilities across ${this.externalMCPs.size + 1} MCPs`);
    return allCapabilities;
  }

  private selectMCPForTool(toolName: string): MCPConnection {
    const cached = this.toolCache.get(toolName);
    if (cached) {
      const mcp = cached.mcpId === 'primary' ? this.primaryMCP : this.externalMCPs.get(cached.mcpId);
      if (mcp) return mcp;
    }

    for (const cap of this.capabilityRegistry.values()) {
      if (cap.tools.includes(toolName)) {
        if (cap.mcpSource === 'primary') {
          return this.primaryMCP;
        }
        const extMCP = this.externalMCPs.get(cap.mcpSource);
        if (extMCP) return extMCP;
      }
    }

    return this.primaryMCP;
  }

  async callTool(
    toolName: string,
    params: Record<string, unknown>,
    sessionId?: string
  ): Promise<{ content: Array<{ type: string; text?: string }>; isError?: boolean }> {
    const mcp = this.selectMCPForTool(toolName);

    this.logger.info(`[MCP Adapter] Routing tool call '${toolName}' to MCP: ${mcp.name}`);

    try {
      const message = {
        jsonrpc: '2.0',
        id: Date.now(),
        method: 'tools/call',
        params: {
          name: toolName,
          arguments: params,
        },
      };

      const response = await mcp.server.handleMessage(message, sessionId || 'default');

      if ('error' in response) {
        return {
          content: [{ type: 'text', text: JSON.stringify(response.error) }],
          isError: true,
        };
      }

      return (response as { result: { content: Array<{ type: string; text?: string }> } }).result;
    } catch (e) {
      const error = e instanceof Error ? e.message : String(e);
      this.logger.error(`[MCP Adapter] Tool call failed: ${toolName}`, error);
      return {
        content: [{ type: 'text', text: error }],
        isError: true,
      };
    }
  }

  async createSession(task: string): Promise<Session> {
    return this.sessionStore.createSession(task);
  }

  async getSession(sessionId: string): Promise<Session | null> {
    return this.sessionStore.getSession(sessionId);
  }

  async updateSession(sessionId: string, updates: Partial<Session>): Promise<Session | null> {
    await this.sessionStore.updateSession(sessionId, updates);
    return this.sessionStore.getSession(sessionId);
  }

  async addContextToSession(
    sessionId: string,
    role: string,
    output: unknown
  ): Promise<void> {
    await this.sessionStore.addRoleOutput(sessionId, role as any, output);
  }

  async completeStage(
    sessionId: string,
    stageName: string,
    failed: boolean
  ): Promise<void> {
    await this.sessionStore.completeStage(sessionId, stageName, failed);
  }

  getCapabilityRegistry(): Map<string, MCPCapability> {
    return this.capabilityRegistry;
  }

  getPrimaryMCP(): MCPConnection {
    return this.primaryMCP;
  }

  getExternalMCPs(): Map<string, MCPConnection> {
    return this.externalMCPs;
  }

  getSessionStore(): SessionStore {
    return this.sessionStore;
  }

  isReady(): boolean {
    return this.primaryMCP.connected;
  }
}