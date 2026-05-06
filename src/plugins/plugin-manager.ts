import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import { PluginRegistry } from './plugin-registry.js';
import type {
  Plugin,
  PluginInstance,
  PluginCapability,
  PluginExecutionContext,
  PluginMethod,
  PluginConfig,
  PluginType,
} from './plugin-types.js';

export interface PluginManagerConfig {
  autoInit?: boolean;
  defaultPriority?: number;
}

export class PluginManager extends EventEmitter {
  private registry: PluginRegistry;
  private logger: Logger;
  private config: PluginManagerConfig;
  private initialized: boolean;

  constructor(config: PluginManagerConfig = {}) {
    super();

    this.registry = new PluginRegistry();
    this.config = {
      autoInit: config.autoInit ?? true,
      defaultPriority: config.defaultPriority ?? 50,
    };
    this.logger = new Logger();
    this.initialized = false;
  }

  async initialize(): Promise<void> {
    this.initialized = true;
    this.logger.info('[PluginManager] Initialized');
  }

  async registerPlugin(
    plugin: PluginInstance,
    config: PluginConfig = {}
  ): Promise<boolean> {
    try {
      if (this.config.autoInit && !plugin.initialized) {
        const result = await plugin.init();
        if (!result.success) {
          this.logger.error(`[PluginManager] Plugin init failed: ${result.error}`);
          return false;
        }
      }

      this.registry.register(plugin, {
        priority: config.priority || this.config.defaultPriority,
        metadata: config.metadata,
      });

      this.emit('plugin:registered', { pluginId: plugin.id, name: plugin.name });
      return true;
    } catch (e) {
      this.logger.error(`[PluginManager] Registration error:`, e);
      return false;
    }
  }

  unregisterPlugin(pluginId: string): boolean {
    const result = this.registry.unregister(pluginId);
    if (result) {
      this.emit('plugin:unregistered', { pluginId });
    }
    return result;
  }

  async executeCapability(
    capabilityName: string,
    context: PluginExecutionContext
  ): Promise<unknown> {
    const plugin = this.registry.findCapability(capabilityName);
    if (!plugin) {
      throw new Error(`Capability not found: ${capabilityName}`);
    }

    const method = plugin.methods.get(capabilityName);
    if (!method) {
      const result = await plugin.execute(capabilityName, context);
      return result;
    }

    return method.executor(context);
  }

  async executeCapabilityChain(
    capabilityNames: string[],
    context: PluginExecutionContext
  ): Promise<unknown> {
    let lastResult: unknown = null;

    for (const capName of capabilityNames) {
      try {
        lastResult = await this.executeCapability(capName, context);
      } catch (e) {
        this.logger.warn(`[PluginManager] Capability ${capName} failed, trying next`);
      }
    }

    if (lastResult === null) {
      throw new Error(`No capability succeeded in chain: ${capabilityNames.join(' → ')}`);
    }

    return lastResult;
  }

  getCapability(capabilityName: string): PluginInstance | null {
    return this.registry.findCapability(capabilityName);
  }

  listPlugins(type?: PluginType): Plugin[] {
    if (type) {
      return this.registry.getByType(type);
    }
    return this.registry.list();
  }

  listCapabilities(category?: string): PluginCapability[] {
    const plugins = category ? this.registry.findCapabilities(category) : this.registry.list();
    const capabilities: PluginCapability[] = [];

    for (const plugin of plugins) {
      capabilities.push(...plugin.capabilities);
    }

    return capabilities.sort((a, b) => b.priority - a.priority);
  }

  updatePriority(pluginId: string, priority: number): boolean {
    return this.registry.updatePriority(pluginId, priority);
  }

  isReady(): boolean {
    return this.initialized && this.registry.isReady();
  }

  getRegistry(): PluginRegistry {
    return this.registry;
  }
}