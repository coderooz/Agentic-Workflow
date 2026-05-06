import * as fs from 'fs/promises';
import * as path from 'path';
import { Logger } from '../utils/logger.js';

export interface CheckpointData {
  taskId: string;
  stage: string;
  state: Record<string, unknown>;
  createdAt: number;
  expiresAt?: number;
}

export interface CheckpointConfig {
  directory: string;
  maxCheckpoints: number;
  ttlMs: number;
}

export class CheckpointSystem {
  private directory: string;
  private maxCheckpoints: number;
  private ttlMs: number;
  private logger: Logger;

  constructor(config: Partial<CheckpointConfig> = {}) {
    this.directory = config.directory || './queue/checkpoints';
    this.maxCheckpoints = config.maxCheckpoints ?? 100;
    this.ttlMs = config.ttlMs ?? 7 * 24 * 60 * 60 * 1000;
    this.logger = new Logger();
  }

  async initialize(): Promise<void> {
    await fs.mkdir(this.directory, { recursive: true });
    this.logger.info(`Checkpoint system initialized: ${this.directory}`);
  }

  async saveCheckpoint(taskId: string, stage: string, state: Record<string, unknown>): Promise<void> {
    const checkpoint: CheckpointData = {
      taskId,
      stage,
      state,
      createdAt: Date.now(),
      expiresAt: Date.now() + this.ttlMs,
    };

    const filePath = this.getCheckpointPath(taskId, stage);
    await fs.writeFile(filePath, JSON.stringify(checkpoint, null, 2), 'utf-8');

    await this.cleanupOldCheckpoints();
    this.logger.info(`Checkpoint saved: ${taskId}:${stage}`);
  }

  async loadCheckpoint(taskId: string, stage: string): Promise<CheckpointData | null> {
    const filePath = this.getCheckpointPath(taskId, stage);

    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const checkpoint = JSON.parse(content) as CheckpointData;

      if (checkpoint.expiresAt && checkpoint.expiresAt < Date.now()) {
        await this.deleteCheckpoint(taskId, stage);
        return null;
      }

      return checkpoint;
    } catch {
      return null;
    }
  }

  async listCheckpoints(taskId?: string): Promise<CheckpointData[]> {
    try {
      const files = await fs.readdir(this.directory);
      const checkpoints: CheckpointData[] = [];

      for (const file of files) {
        if (!file.endsWith('.json')) continue;

        const fullPath = path.join(this.directory, file);
        const content = await fs.readFile(fullPath, 'utf-8');
        const checkpoint = JSON.parse(content) as CheckpointData;

        if (taskId && checkpoint.taskId !== taskId) continue;
        if (checkpoint.expiresAt && checkpoint.expiresAt < Date.now()) {
          await this.deleteCheckpoint(checkpoint.taskId, checkpoint.stage);
          continue;
        }

        checkpoints.push(checkpoint);
      }

      return checkpoints.sort((a, b) => b.createdAt - a.createdAt);
    } catch {
      return [];
    }
  }

  async deleteCheckpoint(taskId: string, stage: string): Promise<boolean> {
    const filePath = this.getCheckpointPath(taskId, stage);

    try {
      await fs.unlink(filePath);
      this.logger.info(`Checkpoint deleted: ${taskId}:${stage}`);
      return true;
    } catch {
      return false;
    }
  }

  async clearAllCheckpoints(taskId?: string): Promise<number> {
    const checkpoints = await this.listCheckpoints(taskId);
    let count = 0;

    for (const checkpoint of checkpoints) {
      await this.deleteCheckpoint(checkpoint.taskId, checkpoint.stage);
      count++;
    }

    this.logger.info(`Cleared ${count} checkpoints`);
    return count;
  }

  private getCheckpointPath(taskId: string, stage: string): string {
    const safeTaskId = taskId.replace(/[^a-z0-9_-]/gi, '_');
    const safeStage = stage.replace(/[^a-z0-9_-]/gi, '_');
    return path.join(this.directory, `${safeTaskId}_${safeStage}.json`);
  }

  private async cleanupOldCheckpoints(): Promise<void> {
    const checkpoints = await this.listCheckpoints();

    if (checkpoints.length <= this.maxCheckpoints) return;

    const toDelete = checkpoints
      .sort((a, b) => a.createdAt - b.createdAt)
      .slice(0, checkpoints.length - this.maxCheckpoints);

    for (const checkpoint of toDelete) {
      await this.deleteCheckpoint(checkpoint.taskId, checkpoint.stage);
    }

    this.logger.info(`Cleaned up ${toDelete.length} old checkpoints`);
  }
}

export const checkpointSystem = new CheckpointSystem();