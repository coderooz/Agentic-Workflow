import type { Role } from '../planner/types.js';
import { ROLE_CONFIGS } from '../planner/types.js';
import { DocumenterOutputSchema, type DocumenterOutput } from '../../schemas/documenter.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class DocumenterExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    fullContext: Record<Role, unknown>;
    retrievedContext?: string[];
  }): Promise<DocumenterOutput> {
    this.logger.info(`Executing DOCUMENTER for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.documenter;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(DocumenterOutputSchema, parsed);

    this.logger.info(`Documenter completed, generated ${validated.generatedFiles.length} files`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    fullContext: Record<string, unknown>;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.fullContext) {
      contextSection = `\nProject context:\n${JSON.stringify(input.fullContext, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    const installCmd = "npm install";
    const importCode = "import { }";
    
    return `You are a DOCUMENTER agent. Your role is to generate comprehensive documentation.

Task: ${input.task}
${contextSection}

Generate documentation for the project:

Output ONLY a valid JSON object matching this exact schema:
{
  "readme": {
    "title": "Project Title",
    "description": "Project description",
    "installation": "\\\`\`\`bash\\n${installCmd}\\n\\\`\`\`",
    "usage": "\\\`\`\`typescript\\n${importCode}\\n\\\`\`\`",
    "api": "API documentation summary"
  },
  "modules": [
    {
      "name": "module-name",
      "description": "module description",
      "filePath": "src/module.ts",
      "exports": [
        {
          "name": "exportName",
          "type": "function",
          "description": "export description"
        }
      ]
    }
  ],
  "apiEndpoints": [
    {
      "method": "GET|POST|PUT|PATCH|DELETE",
      "path": "/api/endpoint",
      "description": "endpoint description",
      "requestBody": "JSON schema",
      "response": "response schema",
      "statusCodes": [200, 404]
    }
  ],
  "changelog": {
    "version": "0.1.0",
    "changes": ["initial release"],
    "date": "2026-05-03"
  },
  "generatedFiles": ["README.md", "docs/api.md"]
}

Create complete, professional documentation.`;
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