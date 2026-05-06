import { ROLE_CONFIGS } from '../planner/types.js';
import { InspectorOutputSchema, type InspectorOutput } from '../../schemas/inspector.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class InspectorExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    creatorOutput: unknown;
    testerOutput: unknown;
    retrievedContext?: string[];
  }): Promise<InspectorOutput> {
    this.logger.info(`Executing INSPECTOR for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.inspector;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(InspectorOutputSchema, parsed);

    this.logger.info(`Inspector completed: ${validated.decision} with ${validated.issues.length} issues`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    creatorOutput: unknown;
    testerOutput: unknown;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.creatorOutput) {
      contextSection += `\nCreator output:\n${JSON.stringify(input.creatorOutput, null, 2)}\n`;
    }
    
    if (input.testerOutput) {
      contextSection += `\nTester output:\n${JSON.stringify(input.testerOutput, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    return `You are an INSPECTOR agent. Your role is to validate architecture, security, and code quality.

Task: ${input.task}
${contextSection}

Review and validate the generated code:

Output ONLY a valid JSON object matching this exact schema:
{
  "decision": "approved|rejected|needs_revision",
  "issues": [
    {
      "id": "uuid-string",
      "title": "issue title",
      "description": "issue description",
      "severity": "critical|high|medium|low|info",
      "category": "architecture|security|performance|code_quality|test|documentation",
      "location": "file:line",
      "rule": "rule-name",
      "suggestion": "how to fix",
      "autoFixable": false
    }
  ],
  "summary": "overall summary",
  "feedback": "actionable feedback",
  "architectureScore": 85,
  "securityScore": 90,
  "codeQualityScore": 80,
  "testCoverageScore": 75
}

Be strict. Only approve if no critical or high issues.`;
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
            temperature: 0.05,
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