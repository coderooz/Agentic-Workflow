import * as fs from 'fs/promises';
import * as path from 'path';
import { Logger } from '../utils/logger.js';

export type TaskState = 'pending' | 'running' | 'completed' | 'failed';
export type TaskPriority = 1 | 2 | 3;

export interface QueueTask {
  id: string;
  task: string;
  state: TaskState;
  priority: TaskPriority;
  createdAt: number;
  startedAt?: number;
  completedAt?: number;
  sessionId?: string;
  retryCount: number;
  error?: string;
  result?: unknown;
  metadata?: Record<string, unknown>;
}

export interface TaskQueueConfig {
  filePath: string;
  maxRetries: number;
  retryDelayMs: number;
}

export class TaskQueue {
  private config: TaskQueueConfig;
  private logger: Logger;
  private lockFile: string;

  constructor(config: Partial<TaskQueueConfig> = {}) {
    this.config = {
      filePath: config.filePath || './queue/tasks.jsonl',
      maxRetries: config.maxRetries ?? 3,
      retryDelayMs: config.retryDelayMs ?? 5000,
    };

    this.logger = new Logger();
    this.lockFile = `${this.config.filePath}.lock`;
  }

  async initialize(): Promise<void> {
    const dir = path.dirname(this.config.filePath);
    await fs.mkdir(dir, { recursive: true });
    await this.ensureFileExists();
    this.logger.info(`Task queue initialized: ${this.config.filePath}`);
  }

  private async ensureFileExists(): Promise<void> {
    try {
      await fs.access(this.config.filePath);
    } catch {
      await fs.writeFile(this.config.filePath, '', 'utf-8');
    }
  }

  async enqueue(task: string, priority: TaskPriority = 1, metadata?: Record<string, unknown>): Promise<QueueTask> {
    const queueTask: QueueTask = {
      id: this.generateTaskId(),
      task,
      state: 'pending',
      priority,
      createdAt: Date.now(),
      retryCount: 0,
      metadata,
    };

    const tasks = await this.readAllTasks();
    tasks.push(queueTask);
    tasks.sort((a, b) => {
      if (a.priority !== b.priority) return b.priority - a.priority;
      return a.createdAt - b.createdAt;
    });

    await this.writeAllTasks(tasks);
    this.logger.info(`Task enqueued: ${queueTask.id} (priority: ${priority})`);

    return queueTask;
  }

  async dequeue(): Promise<QueueTask | null> {
    const tasks = await this.readAllTasks();
    
    const pendingTask = tasks.find(t => t.state === 'pending');
    if (!pendingTask) {
      return null;
    }

    pendingTask.state = 'running';
    pendingTask.startedAt = Date.now();

    await this.writeAllTasks(tasks);
    this.logger.info(`Task dequeued: ${pendingTask.id}`);

    return pendingTask;
  }

  async updateTask(taskId: string, updates: Partial<QueueTask>): Promise<QueueTask | null> {
    const tasks = await this.readAllTasks();
    const index = tasks.findIndex(t => t.id === taskId);

    if (index === -1) {
      return null;
    }

    tasks[index] = { ...tasks[index], ...updates };
    await this.writeAllTasks(tasks);

    return tasks[index];
  }

  async completeTask(taskId: string, result?: unknown): Promise<boolean> {
    const tasks = await this.readAllTasks();
    const index = tasks.findIndex(t => t.id === taskId);

    if (index === -1) {
      return false;
    }

    tasks[index].state = 'completed';
    tasks[index].completedAt = Date.now();
    tasks[index].result = result;

    await this.writeAllTasks(tasks);
    this.logger.info(`Task completed: ${taskId}`);

    return true;
  }

  async failTask(taskId: string, error: string): Promise<boolean> {
    const tasks = await this.readAllTasks();
    const index = tasks.findIndex(t => t.id === taskId);

    if (index === -1) {
      return false;
    }

    tasks[index].retryCount += 1;
    tasks[index].error = error;

    if (tasks[index].retryCount < this.config.maxRetries) {
      tasks[index].state = 'pending';
      tasks[index].startedAt = undefined;
    } else {
      tasks[index].state = 'failed';
      tasks[index].completedAt = Date.now();
    }

    await this.writeAllTasks(tasks);
    this.logger.warn(`Task failed: ${taskId}, retries: ${tasks[index].retryCount}`);

    return true;
  }

  async getTask(taskId: string): Promise<QueueTask | null> {
    const tasks = await this.readAllTasks();
    return tasks.find(t => t.id === taskId) || null;
  }

  async getAllTasks(): Promise<QueueTask[]> {
    return this.readAllTasks();
  }

  async getTasksByState(state: TaskState): Promise<QueueTask[]> {
    const tasks = await this.readAllTasks();
    return tasks.filter(t => t.state === state);
  }

  async getQueueLength(): Promise<{ pending: number; running: number; completed: number; failed: number }> {
    const tasks = await this.readAllTasks();

    return {
      pending: tasks.filter(t => t.state === 'pending').length,
      running: tasks.filter(t => t.state === 'running').length,
      completed: tasks.filter(t => t.state === 'completed').length,
      failed: tasks.filter(t => t.state === 'failed').length,
    };
  }

  async clearCompleted(olderThan?: number): Promise<number> {
    const tasks = await this.readAllTasks();
    const cutoff = olderThan || Date.now() - (7 * 24 * 60 * 60 * 1000);

    const toKeep = tasks.filter(t => {
      if (t.state === 'completed' && t.completedAt && t.completedAt < cutoff) {
        return false;
      }
      return true;
    });

    const removed = tasks.length - toKeep.length;

    if (removed > 0) {
      await this.writeAllTasks(toKeep);
      this.logger.info(`Cleared ${removed} completed tasks`);
    }

    return removed;
  }

  async deleteTask(taskId: string): Promise<boolean> {
    const tasks = await this.readAllTasks();
    const filtered = tasks.filter(t => t.id !== taskId);

    if (filtered.length === tasks.length) {
      return false;
    }

    await this.writeAllTasks(filtered);
    this.logger.info(`Task deleted: ${taskId}`);

    return true;
  }

  private async readAllTasks(): Promise<QueueTask[]> {
    try {
      const content = await fs.readFile(this.config.filePath, 'utf-8');
      if (!content.trim()) return [];

      const tasks: QueueTask[] = [];
      const lines = content.split('\n').filter(l => l.trim());

      for (const line of lines) {
        try {
          tasks.push(JSON.parse(line));
        } catch {
          this.logger.warn(`Failed to parse task line: ${line.substring(0, 50)}`);
        }
      }

      return tasks;
    } catch (e) {
      this.logger.error(`Failed to read queue: ${e}`);
      return [];
    }
  }

  private async writeAllTasks(tasks: QueueTask[]): Promise<void> {
    const content = tasks.map(t => JSON.stringify(t)).join('\n');
    await fs.writeFile(this.config.filePath, content, 'utf-8');
  }

  private generateTaskId(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return `task_${timestamp}_${random}`;
  }
}

export const taskQueue = new TaskQueue();