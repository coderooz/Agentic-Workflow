export type PluginType = 'mcp' | 'tool' | 'capability';

export interface PluginCapability {
  name: string;
  category: 'context' | 'memory' | 'session' | 'tool' | 'filesystem' | 'terminal' | 'browser' | 'custom';
  methods: string[];
  priority: number;
}

export interface Plugin {
  id: string;
  type: PluginType;
  name: string;
  version: string;
  description?: string;
  capabilities: PluginCapability[];
  priority: number;
  metadata?: Record<string, unknown>;
}

export interface PluginInitializeResult {
  success: boolean;
  error?: string;
}

export interface PluginExecutionContext {
  sessionId?: string;
  params?: Record<string, unknown>;
  capabilities?: string[];
}

export interface PluginExecutor {
  (context: PluginExecutionContext): Promise<unknown>;
}

export interface PluginMethod {
  name: string;
  description?: string;
  parameters?: Record<string, unknown>;
  executor: PluginExecutor;
}

export interface PluginInstance extends Plugin {
  initialized: boolean;
  methods: Map<string, PluginMethod>;
  init(): Promise<PluginInitializeResult>;
  destroy(): Promise<void>;
  execute(method: string, context: PluginExecutionContext): Promise<unknown>;
}

export interface PluginRegistryEntry {
  plugin: PluginInstance;
  registeredAt: number;
  lastUsed?: number;
}

export interface PluginConfig {
  autoInit?: boolean;
  priority?: number;
  metadata?: Record<string, unknown>;
}

export interface PluginLoadResult {
  success: boolean;
  plugin?: PluginInstance;
  error?: string;
}