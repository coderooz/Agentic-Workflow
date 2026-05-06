import { Logger } from '../utils/logger.js';

export interface OutputContract {
  status: 'success' | 'failure';
  data?: unknown;
  errors: string[];
  metadata?: Record<string, unknown>;
}

export interface ValidationResult {
  valid: boolean;
  contract: OutputContract | null;
  errors: string[];
  sanitizedOutput: unknown;
}

export class OutputValidator {
  private logger: Logger;
  private maxRetries: number;
  private strictMode: boolean;

  constructor(maxRetries: number = 3, strictMode: boolean = true) {
    this.logger = new Logger();
    this.maxRetries = maxRetries;
    this.strictMode = strictMode;
  }

  validate(rawOutput: unknown, role: string): ValidationResult {
    if (!rawOutput) {
      return this.createFailureResult('Empty output received', null);
    }

    let parsed: unknown;
    let parseError: string | null = null;

    if (typeof rawOutput === 'string') {
      try {
        parsed = this.sanitizeAndParse(rawOutput);
      } catch (e) {
        parseError = e instanceof Error ? e.message : String(e);
        parsed = null;
      }
    } else {
      parsed = rawOutput;
    }

    if (!parsed || typeof parsed !== 'object') {
      return this.createFailureResult(
        parseError ? `Parse error: ${parseError}` : 'Invalid output format',
        parsed
      );
    }

    const contract = this.buildContract(parsed as Record<string, unknown>, role);
    
    const errors = this.validateContract(contract, role);
    
    if (errors.length > 0) {
      return {
        valid: false,
        contract,
        errors,
        sanitizedOutput: parsed,
      };
    }

    return {
      valid: true,
      contract,
      errors: [],
      sanitizedOutput: parsed,
    };
  }

  private sanitizeAndParse(raw: string): unknown {
    const cleaned = raw
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    return JSON.parse(cleaned);
  }

  private buildContract(output: Record<string, unknown>, role: string): OutputContract {
    const contract: OutputContract = {
      status: 'success',
      data: output,
      errors: [],
      metadata: {
        role,
        validatedAt: Date.now(),
        outputKeys: Object.keys(output),
      },
    };

    return contract;
  }

  private validateContract(contract: OutputContract, role: string): string[] {
    const errors: string[] = [];

    const requiredFields = this.getRequiredFieldsForRole(role);
    
    if (!contract.data || typeof contract.data !== 'object') {
      errors.push('Output must be an object');
      return errors;
    }

    const data = contract.data as Record<string, unknown>;

    for (const field of requiredFields) {
      if (!(field in data)) {
        errors.push(`Missing required field: ${field}`);
      }
    }

    return errors;
  }

  private getRequiredFieldsForRole(role: string): string[] {
    const roleRequirements: Record<string, string[]> = {
      planner: ['tasks', 'executionOrder'],
      analyzer: ['requirements', 'dependencies', 'techStack'],
      creator: ['files'],
      tester: ['suites'],
      inspector: ['decision', 'issues', 'summary'],
      documenter: ['readme', 'generatedFiles'],
    };

    return roleRequirements[role] || [];
  }

  private createFailureResult(error: string, sanitizedOutput: unknown): ValidationResult {
    return {
      valid: false,
      contract: {
        status: 'failure',
        data: sanitizedOutput,
        errors: [error],
        metadata: { validatedAt: Date.now() },
      },
      errors: [error],
      sanitizedOutput,
    };
  }

  generateRetryPrompt(role: string, errors: string[], context: string): string {
    const requiredFields = this.getRequiredFieldsForRole(role).join(', ');
    
    return `The previous output for role '${role}' had the following validation errors:
${errors.map(e => `- ${e}`).join('\n')}

Required fields: ${requiredFields}

Previous context:
${context}

Please generate a valid response with ALL required fields. Output ONLY valid JSON.`;
  }
}