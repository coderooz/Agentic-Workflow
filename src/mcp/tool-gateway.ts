import { Logger } from '../utils/logger.js';

export interface MCPToolDescriptor {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  category: 'filesystem' | 'terminal' | 'browser' | 'custom';
}

export interface MCPToolResult {
  success: boolean;
  data?: unknown;
  error?: string;
}

export class MCPToolGateway {
  private logger: Logger;
  private toolHandlers: Map<string, (params: Record<string, unknown>, sessionId: string) => Promise<MCPToolResult>>;
  private toolRegistry: Map<string, MCPToolDescriptor>;
  private accessLog: Array<{ tool: string; sessionId: string; timestamp: number; success: boolean }>;

  constructor() {
    this.logger = new Logger();
    this.toolHandlers = new Map();
    this.toolRegistry = new Map();
    this.accessLog = [];
  }

  registerTool(
    descriptor: MCPToolDescriptor,
    handler: (params: Record<string, unknown>, sessionId: string) => Promise<MCPToolResult>
  ): void {
    this.toolRegistry.set(descriptor.name, descriptor);
    this.toolHandlers.set(descriptor.name, handler);
    this.logger.info(`[MCP Gateway] Registered tool: ${descriptor.name} (${descriptor.category})`);
  }

  async executeTool(
    toolName: string,
    params: Record<string, unknown>,
    sessionId: string
  ): Promise<MCPToolResult> {
    const descriptor = this.toolRegistry.get(toolName);
    if (!descriptor) {
      const result = { success: false, error: `Tool not found: ${toolName}` };
      this.logAccess(toolName, sessionId, false);
      return result;
    }

    const handler = this.toolHandlers.get(toolName);
    if (!handler) {
      const result = { success: false, error: `No handler for tool: ${toolName}` };
      this.logAccess(toolName, sessionId, false);
      return result;
    }

    this.logger.info(`[MCP Gateway:${sessionId}] Executing tool: ${toolName}`);
    
    try {
      const result = await handler(params, sessionId);
      this.logAccess(toolName, sessionId, result.success);
      return result;
    } catch (e) {
      const error = e instanceof Error ? e.message : String(e);
      this.logger.error(`[MCP Gateway:${sessionId}] Tool error: ${toolName}`, error);
      this.logAccess(toolName, sessionId, false);
      return { success: false, error };
    }
  }

  private logAccess(tool: string, sessionId: string, success: boolean): void {
    this.accessLog.push({
      tool,
      sessionId,
      timestamp: Date.now(),
      success,
    });

    if (this.accessLog.length > 1000) {
      this.accessLog.shift();
    }
  }

  getToolDescriptor(name: string): MCPToolDescriptor | undefined {
    return this.toolRegistry.get(name);
  }

  listTools(category?: string): MCPToolDescriptor[] {
    const tools = Array.from(this.toolRegistry.values());
    if (category) {
      return tools.filter(t => t.category === category);
    }
    return tools;
  }

  getAccessLog(sessionId?: string): Array<{ tool: string; sessionId: string; timestamp: number; success: boolean }> {
    if (sessionId) {
      return this.accessLog.filter(log => log.sessionId === sessionId);
    }
    return [...this.accessLog];
  }

  clearAccessLog(): void {
    this.accessLog = [];
  }
}

export const mcpToolGateway = new MCPToolGateway();