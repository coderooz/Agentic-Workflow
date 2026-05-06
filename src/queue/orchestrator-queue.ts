import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import { TaskQueue, QueueTask, TaskPriority } from './task-queue.js';
import { TaskScheduler, SchedulerPolicy } from './task-scheduler.js';
import { CheckpointSystem } from './checkpoint.js';

export interface OrchestratorQueueConfig {
  queuePath: string;
  checkpointDir: string;
  concurrency: number;
  pollIntervalMs: number;
  schedulerPolicy: SchedulerPolicy;
}

export class OrchestratorQueue extends EventEmitter {
  private queue: TaskQueue;
  private scheduler: TaskScheduler;
  private checkpoint: CheckpointSystem;
  private logger: Logger;

  constructor(config: Partial<OrchestratorQueueConfig> = {}) {
    super();

    this.queue = new TaskQueue({
      filePath: config.queuePath || './queue/tasks.jsonl',
      maxRetries: 3,
      retryDelayMs: 5000,
    });

    this.scheduler = new TaskScheduler({
      queue: this.queue,
      concurrency: config.concurrency || 1,
      pollIntervalMs: config.pollIntervalMs || 1000,
      policy: config.schedulerPolicy || 'priority',
    });

    this.checkpoint = new CheckpointSystem({
      directory: config.checkpointDir || './queue/checkpoints',
      maxCheckpoints: 100,
      ttlMs: 7 * 24 * 60 * 60 * 1000,
    });

    this.logger = new Logger();
  }

  async initialize(): Promise<void> {
    await this.queue.initialize();
    await this.checkpoint.initialize();
    this.logger.info('OrchestratorQueue initialized');
  }

  async submitTask(task: string, priority: TaskPriority = 1, metadata?: Record<string, unknown>): Promise<QueueTask> {
    return this.queue.enqueue(task, priority, metadata);
  }

  async getTask(taskId: string): Promise<QueueTask | null> {
    return this.queue.getTask(taskId);
  }

  async getAllTasks(): Promise<QueueTask[]> {
    return this.queue.getAllTasks();
  }

  async getTaskStats(): Promise<{ pending: number; running: number; completed: number; failed: number }> {
    return this.queue.getQueueLength();
  }

  async cancelTask(taskId: string): Promise<boolean> {
    return this.queue.deleteTask(taskId);
  }

  async saveCheckpoint(taskId: string, stage: string, state: Record<string, unknown>): Promise<void> {
    return this.checkpoint.saveCheckpoint(taskId, stage, state);
  }

  async loadCheckpoint(taskId: string, stage: string): Promise<{ taskId: string; stage: string; state: Record<string, unknown>; createdAt: number } | null> {
    return this.checkpoint.loadCheckpoint(taskId, stage);
  }

  startScheduler(): void {
    const handler = async (task: QueueTask): Promise<unknown> => {
      this.emit('task', task);
      return { processed: true };
    };

    this.scheduler.registerHandler('priority', handler);
    this.scheduler.start();
    this.logger.info('Scheduler started');
  }

  stopScheduler(): void {
    this.scheduler.stop();
    this.logger.info('Scheduler stopped');
  }

  isSchedulerRunning(): boolean {
    return this.scheduler.isRunning();
  }
}