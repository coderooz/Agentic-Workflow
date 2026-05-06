import { z } from 'zod';

export const PlannerTaskSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1),
  description: z.string().min(1),
  dependencies: z.array(z.string()).optional().default([]),
  status: z.enum(['pending', 'in_progress', 'completed', 'failed']).optional().default('pending'),
  priority: z.enum(['low', 'medium', 'high', 'critical']).optional().default('medium'),
});

export const PlannerOutputSchema = z.object({
  tasks: z.array(PlannerTaskSchema).min(1),
  executionOrder: z.array(z.string()).min(1),
  parallelGroups: z.array(z.array(z.string())).optional().default([]),
  estimatedDuration: z.number().min(0).optional(),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type PlannerOutput = z.infer<typeof PlannerOutputSchema>;
export type PlannerTask = z.infer<typeof PlannerTaskSchema>;