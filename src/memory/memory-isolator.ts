import { VectorStore, type VectorEntry } from './vector-store.js';
import type { MemoryEntry } from './memory-scorer.js';
import type { Role } from '../roles/planner/types.js';
import { Logger } from '../utils/logger.js';

export interface IsolationConfig {
  enableGlobalSharing: boolean;
  taskLocalMemoryEnabled: boolean;
  maxSharedContextSize: number;
}

export interface TaskMemoryScope {
  taskId: string;
  sessionId: string;
  role: Role;
}

const DEFAULT_ISOLATION_CONFIG: IsolationConfig = {
  enableGlobalSharing: false,
  taskLocalMemoryEnabled: true,
  maxSharedContextSize: 50,
};

export class MemoryIsolator {
  private taskMemories: Map<string, VectorStore>;
  private globalMemory: VectorStore;
  private logger: Logger;
  private config: IsolationConfig;

  constructor(config: Partial<IsolationConfig> = {}) {
    this.taskMemories = new Map();
    this.globalMemory = new VectorStore();
    this.logger = new Logger();
    this.config = { ...DEFAULT_ISOLATION_CONFIG, ...config };
  }

  async addEntry(entry: VectorEntry, scope: TaskMemoryScope): Promise<void> {
    if (this.config.taskLocalMemoryEnabled && scope.taskId) {
      let taskStore = this.taskMemories.get(scope.taskId);
      if (!taskStore) {
        taskStore = new VectorStore();
        this.taskMemories.set(scope.taskId, taskStore);
      }
      await taskStore.add(entry);
      this.logger.debug(`Added entry to task-local memory: ${scope.taskId}`);
    }

    if (this.config.enableGlobalSharing) {
      await this.globalMemory.add(entry);
      this.logger.debug(`Added entry to global memory: ${scope.taskId}`);
    }
  }

  async search(queryEmbedding: number[], scope: TaskMemoryScope, topK: number = 10): Promise<VectorEntry[]> {
    const results: Map<string, VectorEntry> = new Map();

    if (this.config.taskLocalMemoryEnabled && scope.taskId) {
      const taskStore = this.taskMemories.get(scope.taskId);
      if (taskStore) {
        const taskResults = await taskStore.search(queryEmbedding, topK);
        for (const entry of taskResults) {
          results.set(entry.id, entry);
        }
      }
    }

    if (this.config.enableGlobalSharing) {
      const remainingK = topK - results.size;
      if (remainingK > 0) {
        const globalResults = await this.globalMemory.search(queryEmbedding, remainingK);
        for (const entry of globalResults) {
          if (!results.has(entry.id)) {
            results.set(entry.id, entry);
          }
        }
      }
    }

    return Array.from(results.values()).slice(0, topK);
  }

  async clearTaskMemory(taskId: string): Promise<void> {
    this.taskMemories.delete(taskId);
    this.logger.info(`Cleared task-local memory: ${taskId}`);
  }

  async clearAll(): Promise<void> {
    this.taskMemories.clear();
    await this.globalMemory.clear();
    this.logger.info('Cleared all memory stores');
  }

  getTaskMemoryCount(): number {
    return this.taskMemories.size;
  }

  getGlobalMemorySize(): number {
    return this.globalMemory.size();
  }

  getTaskMemorySize(taskId: string): number {
    const taskStore = this.taskMemories.get(taskId);
    return taskStore ? taskStore.size() : 0;
  }

  setConfig(config: Partial<IsolationConfig>): void {
    this.config = { ...this.config, ...config };
  }
}
