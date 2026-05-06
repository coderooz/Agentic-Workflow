import { z } from 'zod';

export const ModuleDocSchema = z.object({
  name: z.string(),
  description: z.string(),
  filePath: z.string(),
  exports: z.array(z.object({
    name: z.string(),
    type: z.string(),
    description: z.string(),
  })).optional().default([]),
});

export const ApiEndpointSchema = z.object({
  method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
  path: z.string(),
  description: z.string(),
  requestBody: z.string().optional(),
  response: z.string().optional(),
  statusCodes: z.array(z.number()).optional().default([200]),
});

export const DocumenterOutputSchema = z.object({
  readme: z.object({
    title: z.string(),
    description: z.string(),
    installation: z.string().optional(),
    usage: z.string().optional(),
    api: z.string().optional(),
  }),
  modules: z.array(ModuleDocSchema).optional().default([]),
  apiEndpoints: z.array(ApiEndpointSchema).optional().default([]),
  changelog: z.object({
    version: z.string(),
    changes: z.array(z.string()),
    date: z.string(),
  }).optional(),
  generatedFiles: z.array(z.string()),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type DocumenterOutput = z.infer<typeof DocumenterOutputSchema>;
export type ModuleDoc = z.infer<typeof ModuleDocSchema>;
export type ApiEndpoint = z.infer<typeof ApiEndpointSchema>;