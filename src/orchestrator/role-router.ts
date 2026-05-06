import { Role } from '../roles/planner/types.js';

export interface ModelInfo {
  name: string;
  size?: number;
  modifiedAt?: string;
}

export class RoleRouter {
  private ollamaUrl: string;
  private modelMap: Map<Role, string>;

  constructor(ollamaUrl: string = 'http://localhost:11434') {
    this.ollamaUrl = ollamaUrl;
    this.modelMap = new Map<Role, string>([
      ['planner', 'qwen2.5-coder:7b'],
      ['analyzer', 'qwen2.5-coder:7b'],
      ['creator', 'qwen2.5-coder:7b'],
      ['tester', 'qwen2.5-coder:3b'],
      ['inspector', 'qwen2.5-coder:7b'],
      ['documenter', 'qwen2.5-coder:7b'],
    ]);
  }

  getModelForRole(role: Role): string {
    return this.modelMap.get(role) || 'llama3.1:8b';
  }

  getRoleForModel(model: string): Role | undefined {
    for (const [role, modelName] of this.modelMap.entries()) {
      if (modelName === model) return role;
    }
    return undefined;
  }

  setModelForRole(role: Role, model: string): void {
    this.modelMap.set(role, model);
  }

  async checkModelAvailability(model: string): Promise<boolean> {
    try {
      const response = await fetch(`${this.ollamaUrl}/api/tags`);
      if (!response.ok) return false;
      
      const data = await response.json() as { models: ModelInfo[] };
      return data.models.some((m) => m.name === model);
    } catch {
      return false;
    }
  }

  async getAvailableModels(): Promise<string[]> {
    try {
      const response = await fetch(`${this.ollamaUrl}/api/tags`);
      if (!response.ok) return [];
      
      const data = await response.json() as { models: ModelInfo[] };
      return data.models.map((m) => m.name);
    } catch {
      return [];
    }
  }

  async getOptimalModelForRole(role: Role): Promise<string> {
    const preferred = this.getModelForRole(role);
    const available = await this.getAvailableModels();
    
    if (available.includes(preferred)) {
      return preferred;
    }
    
    const fallback: Record<Role, string> = {
      planner: 'qwen2.5-coder:7b',
      analyzer: 'qwen2.5-coder:7b',
      creator: 'qwen2.5-coder:7b',
      tester: 'qwen2.5-coder:3b',
      inspector: 'qwen2.5-coder:7b',
      documenter: 'qwen2.5-coder:7b',
    };
    
    const fb = fallback[role];
    if (available.includes(fb)) {
      return fb;
    }
    
    return available[0] || 'llama3.1:8b';
  }
}