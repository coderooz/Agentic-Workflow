import { Logger } from '../utils/logger.js';
import type { FailurePattern } from './pattern-detector.js';
import type { Role } from '../roles/planner/types.js';

export interface PromptVersion {
  version: number;
  role: Role;
  prompt: string;
  timestamp: number;
  reason?: string;
  isActive: boolean;
}

export interface PromptOptimization {
  role: Role;
  oldPrompt: string;
  newPrompt: string;
  reason: string;
  confidence: number;
  version: number;
}

export class PromptOptimizer {
  private logger: Logger;
  private promptVersions: Map<Role, PromptVersion[]>;
  private currentVersions: Map<Role, number>;
  private maxVersionsPerRole: number;

  constructor(maxVersionsPerRole: number = 5) {
    this.maxVersionsPerRole = maxVersionsPerRole;
    this.promptVersions = new Map();
    this.currentVersions = new Map();
    this.logger = new Logger();
    
    this.initializeDefaultPrompts();
  }

  private initializeDefaultPrompts(): void {
    const defaultPrompts: Record<Role, string> = {
      planner: `You are a Planner. Given the task: "{task}"

Previous outputs: {previous_outputs}
Memory context: {memory_context}

Generate a task graph with at least one task. Each task should have:
- id (UUID)
- name
- description
- dependencies (array of task IDs)
- priority

Output ONLY valid JSON matching this schema:
{"tasks": [{"id": "uuid", "name": "string", "description": "string", "dependencies": [], "priority": "medium"}], "executionOrder": ["id1", "id2"]}`,

      analyzer: `You are an Analyzer. Given the task: "{task}"

Previous planner output: {previous_planner}
Memory context: {memory_context}

Analyze requirements, dependencies, and tech stack.

Output ONLY valid JSON:
{"requirements": [{"id": "uuid", "description": "string", "type": "feature", "priority": "medium"}], "dependencies": [{"name": "string", "version": "string"}], "techStack": {"language": "typescript"}}`,

      creator: `You are a Creator. Given the task: "{task}"

Analysis: {analysis}
Memory context: {memory_context}

Files to create based on requirements.

Output ONLY valid JSON:
{"files": [{"path": "src/index.ts", "operation": "create", "content": "// code here"}]}`,

      tester: `You are a Tester. Create tests for the generated code.

Project context: {creator_context}
Memory context: {memory_context}

Output ONLY valid JSON:
{"suites": [{"name": "main", "file": "tests/main.test.ts", "cases": [{"id": "uuid", "name": "test", "description": "test", "type": "unit"}]}]}`,

      inspector: `You are an Inspector. Validate the output.

Creator output: {creator_output}
Tester output: {tester_output}

Review architecture, security, code quality. Output ONLY valid JSON:
{"decision": "approved", "issues": [], "summary": "string", "architectureScore": 80}`,

      documenter: `You are a Documenter. Generate documentation.

Project: {project_context}
Memory context: {memory_context}

Output ONLY valid JSON:
{"readme": {"title": "string", "description": "string"}, "generatedFiles": ["README.md"]}`,
    };

    for (const [role, prompt] of Object.entries(defaultPrompts)) {
      const version: PromptVersion = {
        version: 1,
        role: role as Role,
        prompt,
        timestamp: Date.now(),
        isActive: true,
      };
      
      this.promptVersions.set(role as Role, [version]);
      this.currentVersions.set(role as Role, 1);
    }
  }

  getPrompt(role: Role): string {
    const versions = this.promptVersions.get(role);
    if (!versions || versions.length === 0) {
      return '';
    }
    
    const currentVersion = this.currentVersions.get(role) || 1;
    const active = versions.find(v => v.version === currentVersion && v.isActive);
    
    return active?.prompt || versions[0].prompt;
  }

  optimize(role: Role, patterns: FailurePattern[]): PromptOptimization | null {
    const relevantPatterns = patterns.filter(p => 
      p.affectedRoles.includes(role) && p.confidence > 0.3 && p.solution
    );

    if (relevantPatterns.length === 0) {
      this.logger.info(`[PromptOptimizer] No patterns requiring optimization for role: ${role}`);
      return null;
    }

    const currentPrompt = this.getPrompt(role);
    let newPrompt = currentPrompt;
    const reasons: string[] = [];

    for (const pattern of relevantPatterns) {
      if (pattern.id === 'parse_json') {
        newPrompt = this.addJsonStrictness(newPrompt);
        reasons.push(`${pattern.type}: added strict JSON instruction`);
      }
      
      if (pattern.id === 'parse_missing_tasks') {
        newPrompt = this.enforceField(newPrompt, 'tasks');
        reasons.push(`field_missing: enforced "tasks" field`);
      }
      
      if (pattern.id === 'parse_missing_executionOrder') {
        newPrompt = this.enforceField(newPrompt, 'executionOrder');
        reasons.push(`field_missing: enforced "executionOrder" field`);
      }
      
      if (pattern.id === 'parse_missing_files') {
        newPrompt = this.enforceField(newPrompt, 'files');
        reasons.push(`field_missing: enforced "files" field`);
      }
      
      if (pattern.id === 'timeout_exceeded') {
        newPrompt = this.reduceComplexity(newPrompt);
        reasons.push(`timeout: reduced task complexity instruction`);
      }
    }

    if (newPrompt === currentPrompt) {
      return null;
    }

    const newVersion = (this.currentVersions.get(role) || 0) + 1;
    const version: PromptVersion = {
      version: newVersion,
      role,
      prompt: newPrompt,
      timestamp: Date.now(),
      reason: reasons.join('; '),
      isActive: true,
    };

    const versions = this.promptVersions.get(role) || [];
    for (const v of versions) {
      v.isActive = false;
    }
    
    versions.push(version);
    
    if (versions.length > this.maxVersionsPerRole) {
      versions.shift();
    }
    
    this.promptVersions.set(role, versions);
    this.currentVersions.set(role, newVersion);

    this.logger.info(`[PromptOptimizer] Optimized ${role} prompt (v${newVersion}): ${reasons.join('; ')}`);

    const avgConfidence = relevantPatterns.reduce((sum, p) => sum + p.confidence, 0) / relevantPatterns.length;

    return {
      role,
      oldPrompt: currentPrompt,
      newPrompt,
      reason: reasons.join('; '),
      confidence: avgConfidence,
      version: newVersion,
    };
  }

  private addJsonStrictness(prompt: string): string {
    const instruction = 'CRITICAL: Output ONLY valid JSON. Do not include markdown code blocks, explanations, or any other text.';
    
    if (prompt.includes(instruction)) {
      return prompt;
    }
    
    return prompt.replace('Output ONLY valid JSON', instruction + '\n\nOutput ONLY valid JSON');
  }

  private enforceField(prompt: string, field: string): string {
    const instruction = `CRITICAL: The JSON MUST contain a "${field}" field.`;
    
    if (prompt.includes(instruction)) {
      return prompt;
    }
    
    return prompt.replace(
      'Output ONLY valid JSON',
      `${instruction}\n\nOutput ONLY valid JSON`
    );
  }

  private reduceComplexity(prompt: string): string {
    return prompt.replace(
      'Generate a task graph with at least one task',
      'Generate a simple task'
    );
  }

  rollback(role: Role, toVersion?: number): boolean {
    const versions = this.promptVersions.get(role);
    if (!versions || versions.length === 0) {
      return false;
    }

    const targetVersion = toVersion || versions[0].version;
    
    for (const v of versions) {
      v.isActive = v.version === targetVersion;
    }
    
    this.currentVersions.set(role, targetVersion);
    this.logger.info(`[PromptOptimizer] Rolled back ${role} to version ${targetVersion}`);
    
    return true;
  }

  getVersionHistory(role: Role): PromptVersion[] {
    return this.promptVersions.get(role) || [];
  }

  getCurrentVersion(role: Role): number {
    return this.currentVersions.get(role) || 1;
  }
}

export const promptOptimizer = new PromptOptimizer();