import { Role, ROLE_CONFIGS } from '../roles/planner/types.js';

export interface RoleConfig {
  role: Role;
  model: string;
  temperature: number;
  maxTokens: number;
  timeout: number;
  priority: number;
}

export const ROLE_CONFIG_MAP: Record<Role, RoleConfig> = {
  planner: {
    role: 'planner',
    model: ROLE_CONFIGS.planner.model,
    temperature: ROLE_CONFIGS.planner.temperature,
    maxTokens: ROLE_CONFIGS.planner.maxTokens,
    timeout: ROLE_CONFIGS.planner.timeout,
    priority: 1,
  },
  analyzer: {
    role: 'analyzer',
    model: ROLE_CONFIGS.analyzer.model,
    temperature: ROLE_CONFIGS.analyzer.temperature,
    maxTokens: ROLE_CONFIGS.analyzer.maxTokens,
    timeout: ROLE_CONFIGS.analyzer.timeout,
    priority: 2,
  },
  creator: {
    role: 'creator',
    model: ROLE_CONFIGS.creator.model,
    temperature: ROLE_CONFIGS.creator.temperature,
    maxTokens: ROLE_CONFIGS.creator.maxTokens,
    timeout: ROLE_CONFIGS.creator.timeout,
    priority: 3,
  },
  tester: {
    role: 'tester',
    model: ROLE_CONFIGS.tester.model,
    temperature: ROLE_CONFIGS.tester.temperature,
    maxTokens: ROLE_CONFIGS.tester.maxTokens,
    timeout: ROLE_CONFIGS.tester.timeout,
    priority: 4,
  },
  inspector: {
    role: 'inspector',
    model: ROLE_CONFIGS.inspector.model,
    temperature: ROLE_CONFIGS.inspector.temperature,
    maxTokens: ROLE_CONFIGS.inspector.maxTokens,
    timeout: ROLE_CONFIGS.inspector.timeout,
    priority: 5,
  },
  documenter: {
    role: 'documenter',
    model: ROLE_CONFIGS.documenter.model,
    temperature: ROLE_CONFIGS.documenter.temperature,
    maxTokens: ROLE_CONFIGS.documenter.maxTokens,
    timeout: ROLE_CONFIGS.documenter.timeout,
    priority: 6,
  },
};

export function getRoleConfig(role: Role): RoleConfig {
  return ROLE_CONFIG_MAP[role];
}

export function getNextRole(currentRole: Role): Role | null {
  const next: Record<Role, Role | null> = {
    planner: 'analyzer',
    analyzer: 'creator',
    creator: 'tester',
    tester: 'inspector',
    inspector: 'documenter',
    documenter: null,
  };
  return next[currentRole];
}

export function getPreviousRole(currentRole: Role): Role | null {
  const prev: Record<Role, Role | null> = {
    planner: null,
    analyzer: 'planner',
    creator: 'analyzer',
    tester: 'creator',
    inspector: 'tester',
    documenter: 'inspector',
  };
  return prev[currentRole];
}