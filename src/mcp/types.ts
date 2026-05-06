import { z } from 'zod';

export const MCPErrorCodeSchema = z.enum([
  'parseError',
  'invalidRequest',
  'methodNotFound',
  'invalidParams',
  'internalError',
]);

export type MCPErrorCode = z.infer<typeof MCPErrorCodeSchema>;

export const MCPErrorSchema = z.object({
  code: MCPErrorCodeSchema,
  message: z.string(),
  data: z.unknown().optional(),
});

export type MCPError = z.infer<typeof MCPErrorSchema>;

export const MCPRequestSchema = z.object({
  jsonrpc: z.literal('2.0'),
  id: z.union([z.string(), z.number(), z.null()]),
  method: z.string(),
  params: z.record(z.unknown()).optional(),
});

export type MCPRequest = z.infer<typeof MCPRequestSchema>;

export const MCPResponseSchema = z.object({
  jsonrpc: z.literal('2.0'),
  id: z.union([z.string(), z.number(), z.null()]),
  result: z.unknown().optional(),
  error: MCPErrorSchema.optional(),
});

export type MCPResponse = z.infer<typeof MCPResponseSchema>;

export const MCPNotificationSchema = z.object({
  jsonrpc: z.literal('2.0'),
  method: z.string(),
  params: z.record(z.unknown()).optional(),
});

export type MCPNotification = z.infer<typeof MCPNotificationSchema>;

export const MCPInitializeParamsSchema = z.object({
  protocolVersion: z.string().optional(),
  capabilities: z.object({
    tools: z.boolean().optional(),
    resources: z.boolean().optional(),
    prompts: z.boolean().optional(),
  }).optional(),
  clientInfo: z.object({
    name: z.string(),
    version: z.string(),
  }).optional(),
});

export type MCPInitializeParams = z.infer<typeof MCPInitializeParamsSchema>;

export const MCPInitializedResultSchema = z.object({
  protocolVersion: z.string(),
  capabilities: z.object({
    tools: z.boolean(),
    resources: z.boolean().optional(),
    prompts: z.boolean().optional(),
  }),
  serverInfo: z.object({
    name: z.string(),
    version: z.string(),
  }),
});

export type MCPInitializedResult = z.infer<typeof MCPInitializedResultSchema>;

export const MCPToolSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  inputSchema: z.object({
    type: z.literal('object'),
    properties: z.record(z.unknown()).optional(),
    required: z.array(z.string()).optional(),
  }),
});

export type MCPTool = z.infer<typeof MCPToolSchema>;

export const MCPToolsListSchema = z.object({
  tools: z.array(MCPToolSchema),
});

export type MCPToolsList = z.infer<typeof MCPToolsListSchema>;

export const MCPToolCallParamsSchema = z.object({
  name: z.string(),
  arguments: z.record(z.unknown()).optional(),
});

export type MCPToolCallParams = z.infer<typeof MCPToolCallParamsSchema>;

export const MCPToolCallResultSchema = z.object({
  content: z.array(z.object({
    type: z.enum(['text', 'image', 'audio']),
    text: z.string().optional(),
    data: z.string().optional(),
    mimeType: z.string().optional(),
  })),
  isError: z.boolean().optional(),
});

export type MCPToolCallResult = z.infer<typeof MCPToolCallResultSchema>;

export interface MCPEvent {
  method: string;
  params?: Record<string, unknown>;
}

export interface MCPMessageHandler {
  (message: MCPRequest | MCPNotification): Promise<MCPResponse | void>;
}

export interface MCPConnection {
  send(message: MCPResponse): void;
  onMessage(handler: MCPMessageHandler): void;
  close(): void;
}