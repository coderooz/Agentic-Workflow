import { z } from 'zod';

export const FileChangeSchema = z.object({
  path: z.string(),
  operation: z.enum(['create', 'update', 'delete']),
  content: z.string().optional(),
  description: z.string().optional(),
});

export const ImportSchema = z.object({
  name: z.string(),
  source: z.string(),
  defaultImport: z.boolean().optional().default(false),
  namedImports: z.array(z.string()).optional().default([]),
});

export const CodeSnippetSchema = z.object({
  language: z.string(),
  framework: z.string().optional(),
  code: z.string(),
  description: z.string().optional(),
});

export const CreatorOutputSchema = z.object({
  files: z.array(FileChangeSchema),
  imports: z.array(ImportSchema).optional().default([]),
  codeSnippets: z.array(CodeSnippetSchema).optional().default([]),
  compilationStatus: z.enum(['success', 'failed', 'pending']).optional().default('pending'),
  errors: z.array(z.string()).optional().default([]),
  warnings: z.array(z.string()).optional().default([]),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type CreatorOutput = z.infer<typeof CreatorOutputSchema>;
export type FileChange = z.infer<typeof FileChangeSchema>;
export type Import = z.infer<typeof ImportSchema>;
export type CodeSnippet = z.infer<typeof CodeSnippetSchema>;