export type Role = 
  | 'planner'
  | 'analyzer'
  | 'creator'
  | 'tester'
  | 'inspector'
  | 'documenter';

export const ROLES: Role[] = [
  'planner',
  'analyzer',
  'creator',
  'tester',
  'inspector',
  'documenter',
];

export interface RoleConfig {
  model: string;
  temperature: number;
  maxTokens: number;
  timeout: number;
}

export const ROLE_CONFIGS: Record<Role, RoleConfig> = {
  planner: {
    model: 'llama3.1:8b',
    temperature: 0.1,
    maxTokens: 4096,
    timeout: 60000,
  },
  analyzer: {
    model: 'qwen2.5-coder:7b',
    temperature: 0.1,
    maxTokens: 4096,
    timeout: 60000,
  },
  creator: {
    model: 'deepseek-coder:6.7b',
    temperature: 0.2,
    maxTokens: 8192,
    timeout: 120000,
  },
  tester: {
    model: 'qwen2.5-coder:3b',
    temperature: 0.1,
    maxTokens: 4096,
    timeout: 60000,
  },
  inspector: {
    model: 'llama3.1:8b',
    temperature: 0.05,
    maxTokens: 4096,
    timeout: 60000,
  },
  documenter: {
    model: 'qwen2.5-coder:7b',
    temperature: 0.2,
    maxTokens: 4096,
    timeout: 60000,
  },
};