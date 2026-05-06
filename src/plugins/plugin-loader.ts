import * as fs from 'fs/promises';
import * as path from 'path';
import { Logger } from '../utils/logger.js';
import type { Plugin, PluginInstance, PluginLoadResult } from './plugin-types.js';
import type { PluginManager } from './plugin-manager.js';

export interface PluginLoaderConfig {
  pluginDir?: string;
  extensions?: string[];
}

export interface DiscoveredPlugin {
  path: string;
  name: string;
  type: string;
  version: string;
}

export class PluginLoader {
  private pluginDir: string;
  private extensions: string[];
  private logger: Logger;

  constructor(config: PluginLoaderConfig = {}) {
    this.pluginDir = config.pluginDir || './plugins';
    this.extensions = config.extensions || ['.js', '.ts'];
    this.logger = new Logger();
  }

  async initialize(): Promise<void> {
    try {
      await fs.mkdir(this.pluginDir, { recursive: true });
      this.logger.info(`[PluginLoader] Initialized: ${this.pluginDir}`);
    } catch (e) {
      this.logger.error(`[PluginLoader] Init error:`, e);
    }
  }

  async discoverPlugins(): Promise<DiscoveredPlugin[]> {
    const plugins: DiscoveredPlugin[] = [];

    try {
      const entries = await fs.readdir(this.pluginDir, { withFileTypes: true });

      for (const entry of entries) {
        if (!entry.isFile()) continue;

        const ext = path.extname(entry.name);
        if (!this.extensions.includes(ext)) continue;

        const name = path.basename(entry.name, ext);
        const [pluginName, pluginType, pluginVersion] = this.parsePluginName(name);

        if (pluginName) {
          plugins.push({
            path: path.join(this.pluginDir, entry.name),
            name: pluginName,
            type: pluginType || 'custom',
            version: pluginVersion || '1.0.0',
          });
        }
      }

      this.logger.info(`[PluginLoader] Discovered ${plugins.length} plugins`);
    } catch (e) {
      this.logger.warn(`[PluginLoader] Discover error: ${e}`);
    }

    return plugins;
  }

  async loadPlugin(pluginPath: string): Promise<PluginLoadResult> {
    try {
      const module = await import(pluginPath);

      const PluginClass = module.default || module.Plugin;
      if (!PluginClass) {
        return { success: false, error: 'No Plugin class found' };
      }

      const instance: PluginInstance = new PluginClass();
      return { success: true, plugin: instance };
    } catch (e) {
      const error = e instanceof Error ? e.message : String(e);
      this.logger.error(`[PluginLoader] Load error:`, error);
      return { success: false, error };
    }
  }

  async loadAndRegisterAll(manager: PluginManager): Promise<number> {
    const discovered = await this.discoverPlugins();
    let loaded = 0;

    for (const plugin of discovered) {
      const result = await this.loadPlugin(plugin.path);
      if (result.success && result.plugin) {
        const registered = await manager.registerPlugin(result.plugin);
        if (registered) loaded++;
      }
    }

    this.logger.info(`[PluginLoader] Loaded ${loaded}/${discovered.length} plugins`);
    return loaded;
  }

  private parsePluginName(filename: string): [string?, string?, string?] {
    const parts = filename.split('-');
    if (parts.length < 2) {
      return [filename, undefined, undefined];
    }

    const name = parts[0];
    const type = parts.includes('mcp') ? 'mcp' : parts.includes('tool') ? 'tool' : 'custom';
    const versionMatch = filename.match(/(\d+\.\d+\.\d+)/);
    const version = versionMatch ? versionMatch[1] : '1.0.0';

    return [name, type, version];
  }
}