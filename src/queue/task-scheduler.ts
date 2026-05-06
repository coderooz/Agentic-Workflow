import { Logger } from '../utils/logger.js';
import { TaskQueue, QueueTask, TaskPriority } from './task-queue.js';

export type SchedulerPolicy = 'fifo' | 'priority' | 'round-robin';

export interface TaskSchedulerConfig {
  queue: TaskQueue;
  concurrency: number;
  pollIntervalMs: number;
  policy: SchedulerPolicy;
}

export class TaskScheduler {
  private queue: TaskQueue;
  private concurrency: number;
  private pollIntervalMs: number;
  private policy: SchedulerPolicy;
  private logger: Logger;
  private running: boolean;
  private handlers: Map<string, (task: QueueTask) => Promise<unknown>>;
  private activeTasks: Set<string>;
  private intervalId?: NodeJS.Timeout;

  constructor(config: TaskSchedulerConfig) {
    this.queue = config.queue;
    this.concurrency = config.concurrency || 1;
    this.pollIntervalMs = config.pollIntervalMs || 1000;
    this.policy = config.policy || 'priority';
    this.logger = new Logger();
    this.running = false;
    this.handlers = new Map();
    this.activeTasks = new Set();
  }

  async initialize(): Promise<void> {
    await this.queue.initialize();
    this.logger.info('Task scheduler initialized');
  }

  registerHandler(policy: SchedulerPolicy, handler: (task: QueueTask) => Promise<unknown>): void {
    this.handlers.set(policy, handler);
    this.logger.info(`Registered handler for policy: ${policy}`);
  }

  start(): void {
    if (this.running) {
      this.logger.warn('Scheduler already running');
      return;
    }

    this.running = true;
    this.intervalId = setInterval(() => this.processTasks(), this.pollIntervalMs);
    this.logger.info(`Scheduler started (policy: ${this.policy}, poll: ${this.pollIntervalMs}ms)`);
  }

  stop(): void {
    if (!this.running) return;

    this.running = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
    this.logger.info('Scheduler stopped');
  }

  async processTasks(): Promise<void> {
    if (!this.running) return;
    if (this.activeTasks.size >= this.concurrency) return;

    const availableSlots = this.concurrency - this.activeTasks.size;

    for (let i = 0; i < availableSlots; i++) {
      const task = await this.queue.dequeue();
      if (!task) break;

      this.activeTasks.add(task.id);
      this.executeTask(task).catch(err => {
        this.logger.error(`Task execution error: ${task.id}`, err);
      });
    }
  }

  private async executeTask(task: QueueTask): Promise<void> {
    const handler = this.handlers.get(this.policy);

    if (!handler) {
      this.logger.error(`No handler registered for policy: ${this.policy}`);
      await this.queue.failTask(task.id, 'No handler registered');
      return;
    }

    try {
      this.logger.info(`Executing task: ${task.id}`);
      const result = await handler(task);
      await this.queue.completeTask(task.id, result);
      this.logger.info(`Task completed: ${task.id}`);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      await this.queue.failTask(task.id, errorMsg);
    } finally {
      this.activeTasks.delete(task.id);
    }
  }

  getStatus(): { running: boolean; activeTasks: number; queueLength: unknown } {
    return {
      running: this.running,
      activeTasks: this.activeTasks.size,
      queueLength: 'N/A',
    };
  }

  isRunning(): boolean {
    return this.running;
  }
}