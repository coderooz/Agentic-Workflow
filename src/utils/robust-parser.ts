import { Logger } from '../utils/logger.js';

export interface ParseResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  raw?: string;
}

export class RobustParser {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  parse<T>(text: string, schema: (data: unknown) => T): ParseResult<T> {
    const cleaned = this.preprocess(text);
    
    const jsonMatch = this.extractJSON(cleaned);
    if (!jsonMatch) {
      this.logger.warn('No JSON found in response');
      return { success: false, error: 'No valid JSON found', raw: text };
    }

    try {
      const parsed = JSON.parse(jsonMatch);
      const validated = schema(parsed);
      return { success: true, data: validated, raw: jsonMatch };
    } catch (e) {
      const errorMsg = e instanceof Error ? e.message : String(e);
      this.logger.warn(`JSON parse failed: ${errorMsg}`);
      
      // Try to fix common issues
      const fixed = this.fixJSON(jsonMatch);
      if (fixed !== jsonMatch) {
        try {
          const parsed = JSON.parse(fixed);
          const validated = schema(parsed);
          return { success: true, data: validated, raw: fixed };
        } catch {
          // Still failed
        }
      }
      
      return { success: false, error: errorMsg, raw: jsonMatch };
    }
  }

  private preprocess(text: string): string {
    let cleaned = text.trim();
    
    // Remove markdown code blocks
    if (cleaned.startsWith('```')) {
      const firstNewline = cleaned.indexOf('\n');
      const lastBacktick = cleaned.lastIndexOf('```');
      if (lastBacktick > firstNewline) {
        cleaned = cleaned.substring(firstNewline + 1, lastBacktick).trim();
      }
    }

    // Remove any leading text before first {
    const firstBrace = cleaned.indexOf('{');
    if (firstBrace > 0) {
      cleaned = cleaned.substring(firstBrace);
    }

    // Remove trailing text after last }
    const lastBrace = cleaned.lastIndexOf('}');
    if (lastBrace >= 0 && lastBrace < cleaned.length - 1) {
      cleaned = cleaned.substring(0, lastBrace + 1);
    }

    return cleaned;
  }

  private extractJSON(text: string): string | null {
    // Simple extraction - find first { and last }
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    
    if (start >= 0 && end > start) {
      return text.substring(start, end + 1);
    }
    
    return null;
  }

  private fixJSON(json: string): string {
    let fixed = json;

    // Fix common issues
    
    // 1. Remove trailing commas
    fixed = fixed.replace(/,(\s*[}\]])/g, '$1');
    
    // 2. Fix unquoted keys
    fixed = fixed.replace(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_]*)(\s*:)/g, '$1"$2"$3');
    
    // 3. Fix single quotes to double quotes
    fixed = fixed.replace(/'([^']*)'/g, '"$1"');
    
    // 4. Fix comments
    fixed = fixed.replace(/\/\/.*$/gm, '');
    fixed = fixed.replace(/\/\*[\s\S]*?\*\//g, '');
    
    // 5. Fix trailing backslashes in content
    fixed = fixed.replace(/\\"/g, '"');
    
    // 6. Fix missing commas between array elements (basic)
    fixed = fixed.replace(/"\s*]\s*\{/g, '", {');
    
    return fixed;
  }

  extractFiles(text: string): Array<{ path: string; operation: string; content?: string }> {
    const result = this.parse(text, (data: unknown) => {
      const obj = data as Record<string, unknown>;
      
      if (Array.isArray(obj.files)) {
        return obj.files;
      }
      if (obj.files && typeof obj.files === 'object') {
        return Object.entries(obj.files).map(([path, content]) => ({
          path,
          operation: 'create',
          content: String(content),
        }));
      }
      return [];
    });

    return result.success ? result.data! : [];
  }
}