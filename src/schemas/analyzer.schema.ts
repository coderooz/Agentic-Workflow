import { z } from 'zod';

export const DependencySchema = z.object({
  name: z.string(),
  version: z.string(),
  resolved: z.boolean().optional().default(false),
  source: z.enum(['npm', 'yarn', 'pnpm', 'local', 'builtin']).optional().default('npm'),
  url: z.string().url().optional(),
});

export const TechStackSchema = z.object({
  language: z.string(),
  framework: z.string().optional(),
  runtime: z.string().optional(),
  packageManager: z.enum(['npm', 'yarn', 'pnpm']).optional().default('npm'),
  testing: z.string().optional(),
  database: z.string().optional(),
});

export const RequirementSchema = z.object({
  id: z.string().uuid().optional(),
  description: z.string().min(1),
  type: z.enum(['feature', 'fix', 'enhancement', 'refactor']),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  status: z.enum(['pending', 'analyzed', 'implemented', 'verified']).optional().default('pending'),
  tasks: z.array(z.string()).optional().default([]),
  validation: z.string().optional(),
});

export const AnalyzerOutputSchema = z.object({
  requirements: z.array(RequirementSchema).min(1),
  dependencies: z.array(DependencySchema).optional().default([]),
  techStack: TechStackSchema,
  constraints: z.array(z.string()).optional().default([]),
  estimatedComplexity: z.enum(['low', 'medium', 'high']).optional().default('medium'),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type AnalyzerOutput = z.infer<typeof AnalyzerOutputSchema>;
export type Requirement = z.infer<typeof RequirementSchema>;
export type Dependency = z.infer<typeof DependencySchema>;
export type TechStack = z.infer<typeof TechStackSchema>;