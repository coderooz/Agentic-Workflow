import { Role } from '../roles/planner/types.js';

export interface ModelConfig {
  name: string;
  size?: number;
  quantization?: string;
  temperature?: number;
  topP?: number;
  topK?: number;
  repeatPenalty?: number;
  contextWindow?: number;
}

export const MODELS: Record<Role, ModelConfig> = {
  planner: {
    name: 'llama3.1:8b',
    temperature: 0.1,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 8192,
  },
  analyzer: {
    name: 'qwen2.5-coder:7b',
    temperature: 0.1,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 8192,
  },
  creator: {
    name: 'deepseek-coder:6.7b',
    temperature: 0.2,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 16384,
  },
  tester: {
    name: 'qwen2.5-coder:3b',
    temperature: 0.1,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 4096,
  },
  inspector: {
    name: 'llama3.1:8b',
    temperature: 0.05,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 8192,
  },
  documenter: {
    name: 'qwen2.5-coder:7b',
    temperature: 0.2,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 8192,
  },
};

export const EMBEDDING_MODEL: ModelConfig = {
  name: 'nomic-embed-text',
  quantization: 'f16',
};

export const DEFAULT_TIMEOUTS: Record<Role, number> = {
  planner: 60000,
  analyzer: 60000,
  creator: 120000,
  tester: 60000,
  inspector: 60000,
  documenter: 60000,
};

export const MAX_TOKENS: Record<Role, number> = {
  planner: 4096,
  analyzer: 4096,
  creator: 8192,
  tester: 4096,
  inspector: 4096,
  documenter: 4096,
};

export function getModelConfig(role: Role): ModelConfig {
  return MODELS[role];
}

export function getModelForRole(role: Role): string {
  return MODELS[role].name;
}

export function getTimeoutForRole(role: Role): number {
  return DEFAULT_TIMEOUTS[role];
}