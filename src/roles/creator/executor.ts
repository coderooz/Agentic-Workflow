import { ROLE_CONFIGS } from '../planner/types.js';
import { CreatorOutputSchema, type CreatorOutput } from '../../schemas/creator.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class CreatorExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    analyzerOutput: unknown;
    retrievedContext?: string[];
  }): Promise<CreatorOutput> {
    this.logger.info(`Executing CREATOR for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.creator;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(CreatorOutputSchema, parsed);

    this.logger.info(`Creator completed, generated ${validated.files.length} files`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    analyzerOutput: unknown;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.analyzerOutput) {
      contextSection = `\nAnalyzer output:\n${JSON.stringify(input.analyzerOutput, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    return `You are a CREATOR agent. Your role is to generate code files and implementations.

Task: ${input.task}
${contextSection}

Generate the necessary code files based on analysis:

Output ONLY a valid JSON object matching this exact schema:
{
  "files": [
    {
      "path": "src/index.ts",
      "operation": "create|update|delete",
      "content": "// full TypeScript code",
      "description": "file description"
    }
  ],
  "imports": [
    {
      "name": "package-name",
      "source": "npm-package",
      "defaultImport": false,
      "namedImports": ["export1", "export2"]
    }
  ],
  "codeSnippets": [
    {
      "language": "typescript",
      "framework": "optional-framework",
      "code": "code snippet",
      "description": "snippet description"
    }
  ],
  "compilationStatus": "success|failed|pending",
  "errors": [],
  "warnings": []
}

Generate complete, working code that can be compiled.`;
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
            temperature: 0.2,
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