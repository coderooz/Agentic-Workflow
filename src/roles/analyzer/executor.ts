import { ROLE_CONFIGS } from '../planner/types.js';
import { AnalyzerOutputSchema, type AnalyzerOutput } from '../../schemas/analyzer.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class AnalyzerExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    plannerOutput: unknown;
    retrievedContext?: string[];
  }): Promise<AnalyzerOutput> {
    this.logger.info(`Executing ANALYZER for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.analyzer;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(AnalyzerOutputSchema, parsed);

    this.logger.info(`Analyzer completed, defined ${validated.requirements.length} requirements`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    plannerOutput: unknown;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.plannerOutput) {
      contextSection = `\nPlanner output:\n${JSON.stringify(input.plannerOutput, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    return `You are an ANALYZER agent. Your role is to analyze requirements and define technical specifications.

Task: ${input.task}
${contextSection}

Analyze and produce a detailed specification:

Output ONLY a valid JSON object matching this exact schema:
{
  "requirements": [
    {
      "id": "uuid-string",
      "description": "requirement description",
      "type": "feature|fix|enhancement|refactor",
      "priority": "low|medium|high|critical",
      "status": "pending",
      "tasks": ["task-id"],
      "validation": "how to validate this requirement"
    }
  ],
  "dependencies": [
    {
      "name": "package-name",
      "version": "1.0.0",
      "resolved": false,
      "source": "npm|yarn|pnpm|local|builtin"
    }
  ],
  "techStack": {
    "language": "typescript",
    "framework": "framework-name",
    "runtime": "node-version",
    "packageManager": "npm|yarn|pnpm",
    "testing": "jest|vitest|mocha",
    "database": "optional-db"
  },
  "constraints": ["constraint-1", "constraint-2"],
  "estimatedComplexity": "low|medium|high"
}

Analyze dependencies, tech stack, and constraints thoroughly.`;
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