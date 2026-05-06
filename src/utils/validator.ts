import type { ZodSchema } from 'zod';
import { ZodError } from 'zod';
import { Logger } from './logger.js';

export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  errors: ValidationError[];
}

export interface ValidationError {
  path: string;
  message: string;
}

export class Validator {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  validate<T>(schema: ZodSchema<T>, data: unknown): ValidationResult<T> {
    try {
      const parsed = schema.parse(data);
      this.logger.debug('Validation passed');
      return {
        success: true,
        data: parsed,
        errors: [],
      };
    } catch (e) {
      if (e instanceof ZodError) {
        const errors = e.errors.map((err) => ({
          path: err.path.join('.'),
          message: err.message,
        }));
        
        this.logger.warn(`Validation failed with ${errors.length} errors`);
        return {
          success: false,
          errors,
        };
      }
      
      return {
        success: false,
        errors: [{
          path: 'unknown',
          message: e instanceof Error ? e.message : String(e),
        }],
      };
    }
  }

  safeParse<T>(schema: ZodSchema<T>, data: unknown): T | null {
    const result = schema.safeParse(data);
    return result.success ? result.data : null;
  }

  isValid<T>(schema: ZodSchema<T>, data: unknown): boolean {
    return schema.safeParse(data).success;
  }
}

export function validateWithSchema<T>(schema: ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  
  if (!result.success) {
    const errors = result.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ');
    throw new Error(`Schema validation failed: ${errors}`);
  }
  
  return result.data;
}

export const validator = new Validator();