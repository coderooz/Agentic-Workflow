import { z } from 'zod';

export const ProjectTypeSchema = z.enum([
  'website',
  'api',
  'library',
  'cli',
  'mobile-app',
  'desktop-app',
  'fullstack',
]);

export const TechStackSchema = z.object({
  language: z.string().min(1),
  framework: z.string().optional(),
  runtime: z.string().optional(),
  packageManager: z.enum(['npm', 'yarn', 'pnpm']).default('npm'),
  styling: z.string().optional(),
  database: z.string().optional(),
  testing: z.string().optional(),
});

export const ProjectSpecSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  type: ProjectTypeSchema,
  techStack: TechStackSchema,
  features: z.array(z.string()).default([]),
  requirements: z.array(z.string()).default([]),
  outputDir: z.string().default('./output'),
});

export const CreateProjectRequestSchema = z.object({
  spec: ProjectSpecSchema,
  sessionId: z.string().optional(),
  options: z.object({
    verbose: z.boolean().default(false),
    skipTests: z.boolean().default(false),
    skipDocs: z.boolean().default(false),
  }).optional(),
});

export const ProjectStatusSchema = z.object({
  sessionId: z.string(),
  task: z.string(),
  currentStage: z.string(),
  status: z.enum(['pending', 'running', 'completed', 'failed', 'paused']),
  progress: z.number().min(0).max(100),
  files: z.array(z.object({
    path: z.string(),
    status: z.enum(['pending', 'created', 'failed']),
  })),
  error: z.string().optional(),
  startedAt: z.number(),
  completedAt: z.number().optional(),
});

export type ProjectType = z.infer<typeof ProjectTypeSchema>;
export type TechStack = z.infer<typeof TechStackSchema>;
export type ProjectSpec = z.infer<typeof ProjectSpecSchema>;
export type CreateProjectRequest = z.infer<typeof CreateProjectRequestSchema>;
export type ProjectStatus = z.infer<typeof ProjectStatusSchema>;

export function createProjectSpec(input: {
  name: string;
  type?: string;
  language?: string;
  framework?: string;
  description?: string;
}): ProjectSpec {
  return ProjectSpecSchema.parse({
    name: input.name,
    description: input.description,
    type: input.type as ProjectType || 'website',
    techStack: {
      language: input.language || 'typescript',
      framework: input.framework,
    },
    features: [],
    requirements: [],
  });
}