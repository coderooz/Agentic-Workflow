import { ROLE_CONFIGS } from './types.js';
import { PlannerOutputSchema, type PlannerOutput } from '../../schemas/planner.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class PlannerExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    context?: Record<string, unknown>;
    retrievedContext?: string[];
  }): Promise<PlannerOutput> {
    this.logger.info(`Executing PLANNER for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.planner;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(PlannerOutputSchema, parsed);

    this.logger.info(`Planner completed, generated ${validated.tasks.length} tasks`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    context?: Record<string, unknown>;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.context) {
      contextSection = `\nPrevious context:\n${JSON.stringify(input.context, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    return `You are a PLANNER agent. Your role is to decompose tasks into actionable execution plans.

Task: ${input.task}
${contextSection}

Based on the task above, generate a task graph with the following:
1. List all subtasks needed to complete this task
2. Define dependencies between tasks
3. Set priority levels
4. Determine execution order

Output ONLY a valid JSON object matching this exact schema:
{
  "tasks": [
    {
      "id": "uuid-string",
      "name": "task name",
      "description": "what this task does",
      "dependencies": ["task-id-1", "task-id-2"],
      "status": "pending",
      "priority": "low|medium|high|critical"
    }
  ],
  "executionOrder": ["task-id-1", "task-id-2", ...],
  "parallelGroups": [["task-id-1", "task-id-2"], ["task-id-3"]],
  "estimatedDuration": 60000
}

Ensure:
- At least one task is generated
- Dependencies reference valid task IDs
- Execution order respects dependencies
- JSON is valid and parseable`;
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