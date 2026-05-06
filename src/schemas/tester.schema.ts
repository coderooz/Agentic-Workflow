import { z } from 'zod';

export const TestCaseSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string(),
  description: z.string(),
  type: z.enum(['unit', 'integration', 'e2e']),
  status: z.enum(['pending', 'passed', 'failed', 'skipped']).optional().default('pending'),
  file: z.string().optional(),
  assertions: z.number().optional().default(0),
  error: z.string().optional(),
});

export const TestSuiteSchema = z.object({
  name: z.string(),
  file: z.string(),
  cases: z.array(TestCaseSchema),
  status: z.enum(['pending', 'passed', 'failed']).optional().default('pending'),
  duration: z.number().optional().default(0),
});

export const TestOutputSchema = z.object({
  suites: z.array(TestSuiteSchema),
  totalTests: z.number().optional().default(0),
  passedTests: z.number().optional().default(0),
  failedTests: z.number().optional().default(0),
  skippedTests: z.number().optional().default(0),
  duration: z.number().optional().default(0),
  exitCode: z.number().optional().default(0),
  logs: z.string().optional().default(''),
  coverage: z.object({
    lines: z.number().optional(),
    functions: z.number().optional(),
    branches: z.number().optional(),
    statements: z.number().optional(),
  }).optional(),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type TestOutput = z.infer<typeof TestOutputSchema>;
export type TestCase = z.infer<typeof TestCaseSchema>;
export type TestSuite = z.infer<typeof TestSuiteSchema>;