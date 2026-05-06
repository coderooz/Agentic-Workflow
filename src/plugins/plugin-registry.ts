import { Logger } from '../utils/logger.js';
import type {
  Plugin,
  PluginInstance,
  PluginRegistryEntry,
  PluginConfig,
  PluginCapability,
  PluginMethod,
  PluginExecutionContext,
} from './plugin-types.js';

export class PluginRegistry {
  private plugins: Map<string, PluginRegistryEntry>;
  private logger: Logger;
  private capabilityIndex: Map<string, string>;

  constructor() {
    this.plugins = new Map();
    this.capabilityIndex = new Map();
    this.logger = new Logger();
  }

  register(plugin: PluginInstance, config: PluginConfig = {}): void {
    if (this.plugins.has(plugin.id)) {
      this.logger.warn(`Plugin ${plugin.id} already registered, replacing`);
    }

    this.plugins.set(plugin.id, {
      plugin,
      registeredAt: Date.now(),
    });

    this.indexCapabilities(plugin);

    this.logger.info(`[PluginRegistry] Registered: ${plugin.name} v${plugin.version} (priority: ${config.priority || plugin.priority})`);
  }

  unregister(pluginId: string): boolean {
    const entry = this.plugins.get(pluginId);
    if (!entry) {
      return false;
    }

    this.removeCapabilities(entry.plugin);

    entry.plugin.destroy().catch(err => {
      this.logger.error(`[PluginRegistry] Error destroying plugin ${pluginId}:`, err);
    });

    this.plugins.delete(pluginId);
    this.logger.info(`[PluginRegistry] Unregistered: ${pluginId}`);

    return true;
  }

  get(pluginId: string): PluginInstance | null {
    return this.plugins.get(pluginId)?.plugin || null;
  }

  list(): Plugin[] {
    return Array.from(this.plugins.values()).map(entry => entry.plugin);
  }

  getByType(type: string): Plugin[] {
    return this.list().filter(p => p.type === type);
  }

  findCapability(capabilityName: string): PluginInstance | null {
    const pluginId = this.capabilityIndex.get(capabilityName);
    if (!pluginId) return null;

    return this.get(pluginId);
  }

  findCapabilities(category: string): Plugin[] {
    const result: Plugin[] = [];

    for (const entry of this.plugins.values()) {
      const hasCategory = entry.plugin.capabilities.some(c => c.category === category);
      if (hasCategory) {
        result.push(entry.plugin);
      }
    }

    return result.sort((a, b) => {
      if (a.priority !== b.priority) return b.priority - a.priority;
      return a.name.localeCompare(b.name);
    });
  }

  updatePriority(pluginId: string, newPriority: number): boolean {
    const entry = this.plugins.get(pluginId);
    if (!entry) return false;

    entry.plugin.priority = newPriority;
    entry.lastUsed = Date.now();

    return true;
  }

  isReady(): boolean {
    for (const entry of this.plugins.values()) {
      if (!entry.plugin.initialized) {
        return false;
      }
    }
    return true;
  }

  private indexCapabilities(plugin: PluginInstance): void {
    for (const cap of plugin.capabilities) {
      const key = `${cap.category}:${cap.name}`;
      this.capabilityIndex.set(key, plugin.id);
    }
  }

  private removeCapabilities(plugin: PluginInstance): void {
    for (const cap of plugin.capabilities) {
      const key = `${cap.category}:${cap.name}`;
      this.capabilityIndex.delete(key);
    }
  }
}