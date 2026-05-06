import { validateWithSchema } from '../utils/validator.js';
import {
  MCPRequestSchema,
  MCPResponseSchema,
  MCPNotificationSchema,
  MCPErrorSchema,
  type MCPRequest,
  type MCPResponse,
  type MCPNotification,
  type MCPTool,
  type MCPToolCallParams,
} from './types.js';
import { Logger } from '../utils/logger.js';

export interface MCPServerConfig {
  name: string;
  version: string;
  protocolVersion?: string;
}

export interface MCPToolHandler {
  (params: Record<string, unknown>, sessionId: string): Promise<{
    content: Array<{ type: string; text?: string }>;
    isError?: boolean;
  }>;
}

export class MCPServer {
  private config: MCPServerConfig;
  private tools: Map<string, MCPTool>;
  private handlers: Map<string, MCPToolHandler>;
  private logger: Logger;
  private initialized: boolean;
  private capabilities: {
    tools: boolean;
    resources?: boolean;
    prompts?: boolean;
  };

  constructor(config: MCPServerConfig) {
    this.config = config;
    this.tools = new Map();
    this.handlers = new Map();
    this.logger = new Logger();
    this.initialized = false;
    this.capabilities = { tools: true };
  }

  registerTool(tool: MCPTool, handler: MCPToolHandler): void {
    this.tools.set(tool.name, tool);
    this.handlers.set(tool.name, handler);
    this.logger.info(`Registered tool: ${tool.name}`);
  }

  async handleMessage(
    message: unknown,
    sessionId: string
  ): Promise<MCPResponse | MCPResponse[]> {
    try {
      if (this.isNotification(message)) {
        const notification = validateWithSchema(MCPNotificationSchema, message);
        await this.handleNotification(notification);
        return this.createResponse(message, undefined);
      }

      const request = validateWithSchema(MCPRequestSchema, message);
      return await this.handleRequest(request, sessionId);
    } catch (e) {
      this.logger.error(`Message handling error: ${e}`);
      return this.createErrorResponse(message, 'internalError', String(e));
    }
  }

  private isNotification(message: unknown): boolean {
    return typeof message === 'object' && message !== null && !('id' in message);
  }

  private async handleRequest(request: MCPRequest, sessionId: string): Promise<MCPResponse> {
    const method = request.method;

    switch (method) {
      case 'initialize':
        return this.handleInitialize(request);

      case 'tools/list':
        return this.handleToolsList(request);

      case 'tools/call':
        return await this.handleToolCall(request, sessionId);

      case 'ping':
        return this.createResponse(request, { pong: true });

      default:
        return this.createErrorResponse(request, 'methodNotFound', `Unknown method: ${method}`);
    }
  }

  private handleInitialize(request: MCPRequest): MCPResponse {
    this.initialized = true;
    return this.createResponse(request, {
      protocolVersion: this.config.protocolVersion || '2024-11-05',
      capabilities: this.capabilities,
      serverInfo: {
        name: this.config.name,
        version: this.config.version,
      },
    });
  }

  private handleToolsList(request: MCPRequest): MCPResponse {
    const tools = Array.from(this.tools.values());
    return this.createResponse(request, { tools });
  }

  private async handleToolCall(
    request: MCPRequest,
    sessionId: string
  ): Promise<MCPResponse> {
    const params = request.params as MCPToolCallParams | undefined;
    if (!params) {
      return this.createErrorResponse(request, 'invalidParams', 'Missing tool params');
    }

    const toolName = params.name;
    const handler = this.handlers.get(toolName);

    if (!handler) {
      return this.createErrorResponse(request, 'methodNotFound', `Unknown tool: ${toolName}`);
    }

    try {
      const result = await handler(params.arguments || {}, sessionId);
      return this.createResponse(request, result);
    } catch (e) {
      return this.createResponse(request, {
        content: [{ type: 'text', text: String(e) }],
        isError: true,
      });
    }
  }

  private async handleNotification(notification: MCPNotification): Promise<void> {
    const method = notification.method;

    if (method === 'initialized' || method === 'notifications/initialized') {
      this.logger.info('Client initialized');
    }
  }

  private createResponse(
    request: MCPRequest | unknown,
    result?: unknown
  ): MCPResponse {
    const id = typeof request === 'object' && request !== null
      ? (request as MCPRequest).id
      : undefined;

    return {
      jsonrpc: '2.0',
      id,
      result,
    };
  }

  private createErrorResponse(
    request: MCPRequest | unknown,
    code: string,
    message: string
  ): MCPResponse {
    const id = typeof request === 'object' && request !== null
      ? (request as MCPRequest).id
      : undefined;

    return {
      jsonrpc: '2.0',
      id,
      error: {
        code: code as never,
        message,
      },
    };
  }

  isReady(): boolean {
    return this.initialized;
  }
}