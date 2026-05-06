import { ROLE_CONFIGS } from '../planner/types.js';
import { TestOutputSchema, type TestOutput } from '../../schemas/tester.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class TesterExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    creatorOutput: unknown;
    retrievedContext?: string[];
  }): Promise<TestOutput> {
    this.logger.info(`Executing TESTER for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.tester;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(TestOutputSchema, parsed);

    this.logger.info(`Tester completed, created ${validated.suites.length} test suites`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    creatorOutput: unknown;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.creatorOutput) {
      contextSection = `\nCreator output:\n${JSON.stringify(input.creatorOutput, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    return `You are a TESTER agent. Your role is to create and run tests for generated code.

Task: ${input.task}
${contextSection}

Create comprehensive test files:

Output ONLY a valid JSON object matching this exact schema:
{
  "suites": [
    {
      "name": "unit-tests",
      "file": "tests/unit.test.ts",
      "cases": [
        {
          "id": "uuid-string",
          "name": "test name",
          "description": "what this test validates",
          "type": "unit|integration|e2e",
          "status": "pending|passed|failed|skipped",
          "file": "path/to/test.ts",
          "assertions": 5,
          "error": "error message if failed"
        }
      ],
      "status": "pending|passed|failed",
      "duration": 100
    }
  ],
  "totalTests": 10,
  "passedTests": 8,
  "failedTests": 2,
  "skippedTests": 0,
  "duration": 5000,
  "exitCode": 0,
  "logs": "test output logs",
  "coverage": {
    "lines": 85.5,
    "functions": 90.0,
    "branches": 75.0,
    "statements": 85.0
  }
}

Create meaningful tests that cover the generated code.`;
  }

  private async callModel(prompt: string, model: string, timeout: number): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          options: {
            temperature: 0.1,
            top_p: 0.9,
            top_k: 40,
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Model request failed: ${response.status}`);
      }

      const data = await response.json() as { response: string };
      return data.response;
    } catch (e) {
      clearTimeout(timeoutId);
      throw e;
    }
  }
}