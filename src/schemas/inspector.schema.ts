import { z } from 'zod';

export const IssueSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string(),
  description: z.string(),
  severity: z.enum(['critical', 'high', 'medium', 'low', 'info']),
  category: z.enum(['architecture', 'security', 'performance', 'code_quality', 'test', 'documentation']),
  location: z.string().optional(),
  rule: z.string().optional(),
  suggestion: z.string().optional(),
  autoFixable: z.boolean().optional().default(false),
});

export const InspectorDecisionSchema = z.enum(['approved', 'rejected', 'needs_revision']);
export type InspectorDecision = z.infer<typeof InspectorDecisionSchema>;

export const InspectorOutputSchema = z.object({
  decision: InspectorDecisionSchema,
  issues: z.array(IssueSchema).optional().default([]),
  summary: z.string(),
  feedback: z.string(),
  architectureScore: z.number().min(0).max(100).optional().default(50),
  securityScore: z.number().min(0).max(100).optional().default(50),
  codeQualityScore: z.number().min(0).max(100).optional().default(50),
  testCoverageScore: z.number().min(0).max(100).optional().default(50),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type InspectorOutput = z.infer<typeof InspectorOutputSchema>;
export type Issue = z.infer<typeof IssueSchema>;