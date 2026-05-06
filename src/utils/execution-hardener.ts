import { Logger } from '../utils/logger.js';

export interface ParseAttempt {
  strategy: string;
  success: boolean;
  result?: unknown;
  error?: string;
}

export interface ExecutionHardenerConfig {
  maxAttempts?: number;
  timeoutMs?: number;
  strictMode?: boolean;
}

export class OutputParser {
  private logger: Logger;
  private maxAttempts: number;
  private strictMode: boolean;

  constructor(maxAttempts: number = 3, strictMode: boolean = true) {
    this.logger = new Logger();
    this.maxAttempts = maxAttempts;
    this.strictMode = strictMode;
  }

  parseWithRecovery(raw: unknown): ParseAttempt {
    const attempts: ParseAttempt[] = [];

    if (!raw || typeof raw === 'object' && Object.keys(raw).length === 0) {
      return { strategy: 'input_check', success: false, error: 'Empty or invalid input' };
    }

    const stringInput = typeof raw === 'string' ? raw : String(raw);

    const result = this.tryParseStrategies(stringInput, attempts);

    if (result.success) {
      return { ...result, strategy: attempts[attempts.length - 1].strategy };
    }

    return {
      strategy: 'exhausted',
      success: false,
      error: `Failed after ${attempts.length} attempts: ${attempts.map(a => a.error).join('; ')}`,
    };
  }

  private tryParseStrategies(input: string, attempts: ParseAttempt[]): ParseAttempt {
    const strategies = [
      () => this.parseDirect(input),
      () => this.extractJsonBlock(input),
      () => this.fixJsonStructure(input),
      () => this.stripMarkdown(input),
      () => this.parseLoose(input),
    ];

    for (let i = 0; i < strategies.length && attempts.length < this.maxAttempts; i++) {
      try {
        const result = strategies[i]();
        attempts.push(result);

        if (result.success) {
          return result;
        }
      } catch (e) {
        attempts.push({
          strategy: `strategy_${i}`,
          success: false,
          error: e instanceof Error ? e.message : String(e),
        });
      }
    }

    return { strategy: 'exhausted', success: false, error: 'All strategies failed' };
  }

  private parseDirect(input: string): ParseAttempt {
    const trimmed = input.trim();
    const parsed = JSON.parse(trimmed);
    return { strategy: 'direct', success: true, result: parsed };
  }

  private extractJsonBlock(input: string): ParseAttempt {
    const patterns = [
      /\{[\s\S]*\}[\s\S]*\}?/,
      /\[[\s\S]*\]/,
    ];

    for (const pattern of patterns) {
      const match = input.match(pattern);
      if (match) {
        const parsed = JSON.parse(match[0]);
        return { strategy: 'extract_json_block', success: true, result: parsed };
      }
    }

    throw new Error('No JSON block found');
  }

  private fixJsonStructure(input: string): ParseAttempt {
    let fixed = input
      .replace(/,\s*}/g, '}')
      .replace(/,\s*]/g, ']')
      .replace(/([{,]\s*)(\w+)\s*:/g, '$1"$2":')
      .replace(/:\s*"([^"]*?)"/g, (match, p1, p2) => {
        const escaped = p2.replace(/"/g, '\\"');
        return `: "${escaped}"`;
      })
      .replace(/(?<!\\)(?<!")"(?!:)\s*(?=,)/g, '\\"')
      .trim();

    try {
      const parsed = JSON.parse(fixed);
      return { strategy: 'fix_structure', success: true, result: parsed };
    } catch {
      throw new Error('Structure fix failed');
    }
  }

  private stripMarkdown(input: string): ParseAttempt {
    const cleaned = input
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .replace(/^```[a-z]*\n?/gim, '')
      .replace(/```$/gm, '')
      .trim();

    const parsed = JSON.parse(cleaned);
    return { strategy: 'strip_markdown', success: true, result: parsed };
  }

  private parseLoose(input: string): ParseAttempt {
    const cleaned = input.replace(/[\u0000-\u001F\u007F-\u009F]/g, '');

    const tryRegex = /\{[\s\S]*\}/;
    const match = cleaned.match(tryRegex);

    if (match) {
      const parsed = JSON.parse(match[0]);
      return { strategy: 'loose_regex', success: true, result: parsed };
    }

    throw new Error('Loose parsing failed');
  }
}

export class StageValidator {
  private parser: OutputParser;
  private logger: Logger;

  constructor(maxAttempts: number = 3) {
    this.parser = new OutputParser(maxAttempts);
    this.logger = new Logger();
  }

  validateStageOutput(role: string, rawOutput: unknown, requiredFields: string[]): {
    valid: boolean;
    output: unknown;
    errors: string[];
    attempts: ParseAttempt[];
  } {
    const parseResult = this.parser.parseWithRecovery(rawOutput);
    const errors: string[] = [];

    if (!parseResult.success) {
      this.logger.warn(`[StageValidator:${role}] Parse failed: ${parseResult.error}`);
      return {
        valid: false,
        output: null,
        errors: [parseResult.error || 'Parse failed'],
        attempts: [],
      };
    }

    const output = parseResult.result;
    if (!output || typeof output !== 'object') {
      return {
        valid: false,
        output: null,
        errors: ['Output is not an object'],
        attempts: [],
      };
    }

    for (const field of requiredFields) {
      if (!(field in (output as Record<string, unknown>))) {
        errors.push(`Missing required field: ${field}`);
      }
    }

    if (this.parser instanceof OutputParser) {
      return {
        valid: errors.length === 0,
        output,
        errors,
        attempts: [],
      };
    }

    return {
      valid: errors.length === 0,
      output,
      errors,
      attempts: [],
    };
  }

  getRoleRequiredFields(role: string): string[] {
    const requirements: Record<string, string[]> = {
      planner: ['tasks', 'executionOrder'],
      analyzer: ['requirements', 'dependencies', 'techStack'],
      creator: ['files'],
      tester: ['suites'],
      inspector: ['decision', 'issues', 'summary'],
      documenter: ['readme', 'generatedFiles'],
    };

    return requirements[role] || [];
  }
}

export class ExecutionHardener {
  private parser: OutputParser;
  private stageValidator: StageValidator;
  private logger: Logger;
  private config: ExecutionHardenerConfig;

  constructor(config: ExecutionHardenerConfig = {}) {
    this.config = {
      maxAttempts: config.maxAttempts ?? 3,
      timeoutMs: config.timeoutMs ?? 30000,
      strictMode: config.strictMode ?? true,
    };

    this.parser = new OutputParser(this.config.maxAttempts, this.config.strictMode);
    this.stageValidator = new StageValidator(this.config.maxAttempts);
    this.logger = new Logger();
  }

  async validateRoleOutput(role: string, rawOutput: unknown): Promise<{
    valid: boolean;
    output: unknown;
    errors: string[];
    retryNeeded: boolean;
  }> {
    const requiredFields = this.stageValidator.getRoleRequiredFields(role);
    const result = this.stageValidator.validateStageOutput(role, rawOutput, requiredFields);

    if (!result.valid) {
      this.logger.warn(`[ExecutionHardener:${role}] Invalid output: ${result.errors.join(', ')}`);
    }

    return {
      valid: result.valid,
      output: result.output,
      errors: result.errors,
      retryNeeded: !result.valid && result.errors.length > 0,
    };
  }

  generateRetryPrompt(role: string, errors: string[], context: string): string {
    const requiredFields = this.stageValidator.getRoleRequiredFields(role).join(', ');

    return `The previous output for role '${role}' had validation errors:
${errors.map(e => `- ${e}`).join('\n')}

Required fields: ${requiredFields}

Context:
${context.substring(0, 1000)}

IMPORTANT: Output ONLY valid JSON with ALL required fields. Do not include any explanatory text.`;
  }
}