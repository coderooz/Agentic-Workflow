import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import { TaskDecomposer, type DecomposedTask, type Subtask } from './task-decomposer.js';
import { AgentManager, type Agent } from './agent-manager.js';

export interface ParallelExecutionConfig {
  maxConcurrent?: number;
  dependencyLevel?: number;
}

export interface SubtaskResult {
  subtaskId: string;
  success: boolean;
  result?: unknown;
  error?: string;
  duration: number;
  agentId?: string;
}

export interface ParallelExecutionResult {
  taskId: string;
  success: boolean;
  results: SubtaskResult[];
  totalDuration: number;
  parallelDuration: number;
}

export class ParallelExecutor extends EventEmitter {
  private logger: Logger;
  private decomposer: TaskDecomposer;
  private agentManager: AgentManager;
  private config: ParallelExecutionConfig;

  constructor(decomposer: TaskDecomposer, agentManager: AgentManager, config: ParallelExecutionConfig = {}) {
    super();

    this.decomposer = decomposer;
    this.agentManager = agentManager;
    this.config = {
      maxConcurrent: config.maxConcurrent ?? 3,
      dependencyLevel: config.dependencyLevel ?? 2,
    };
    this.logger = new Logger();
  }

  async execute(task: string, executor: (subtask: Subtask) => Promise<unknown>): Promise<ParallelExecutionResult> {
    const startTime = Date.now();
    
    this.emit('execution:start', { task });
    
    const decomposed = this.decomposer.decompose(task);
    this.logger.info(`[ParallelExecutor] Executing ${decomposed.subtasks.length} subtasks`);

    const results: SubtaskResult[] = [];
    const completed = new Set<string>();
    const executing = new Map<string, Promise<void>>();

    const executionPlan = decomposed.executionPlan;

    for (const level of executionPlan) {
      this.logger.info(`[ParallelExecutor] Level ${executionPlan.indexOf(level)}: ${level.length} tasks`);

      const levelPromises: Promise<void>[] = [];

      for (const subtaskId of level) {
        const subtask = decomposed.subtasks.find(s => s.id === subtaskId)!;
        
        const canExecute = this.decomposer.canExecuteInParallel(subtaskId, Array.from(completed), decomposed.subtasks);
        
        if (!canExecute) {
          this.logger.warn(`[ParallelExecutor] Cannot execute ${subtaskId} - dependencies not met`);
          continue;
        }

        const promise = this.executeSubtask(subtask, executor)
          .then(result => {
            results.push(result);
            completed.add(subtaskId);
            this.emit('subtask:completed', { subtaskId, success: result.success });
          })
          .catch(error => {
            const errorResult: SubtaskResult = {
              subtaskId,
              success: false,
              error: String(error),
              duration: 0,
            };
            results.push(errorResult);
            this.emit('subtask:failed', { subtaskId, error: String(error) });
          });

        levelPromises.push(promise);
        executing.set(subtaskId, promise);
      }

      await Promise.all(levelPromises);

      for (const [id, prom] of executing) {
        executing.delete(id);
      }
    }

    const allSuccess = results.every(r => r.success);
    const totalDuration = Date.now() - startTime;
    const parallelDuration = totalDuration;

    this.emit('execution:complete', { task, success: allSuccess, duration: parallelDuration });

    return {
      taskId: decomposed.taskId,
      success: allSuccess,
      results,
      totalDuration,
      parallelDuration,
    };
  }

  private async executeSubtask(
    subtask: Subtask,
    executor: (subtask: Subtask) => Promise<unknown>
  ): Promise<SubtaskResult> {
    const startTime = Date.now();

    const agentId = this.agentManager.registerAgent(subtask.type);
    
    if (!agentId) {
      this.logger.warn(`[ParallelExecutor] No agent available for ${subtask.type}, executing directly`);
      
      const result = await executor(subtask);
      
      return {
        subtaskId: subtask.id,
        success: true,
        result,
        duration: Date.now() - startTime,
      };
    }

    this.agentManager.assignTask(agentId, subtask.id);

    try {
      const result = await executor(subtask);
      
      this.agentManager.completeTask(agentId, result);

      return {
        subtaskId: subtask.id,
        success: true,
        result,
        duration: Date.now() - startTime,
        agentId,
      };
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      
      this.agentManager.failTask(agentId, errorMsg);

      return {
        subtaskId: subtask.id,
        success: false,
        error: errorMsg,
        duration: Date.now() - startTime,
        agentId,
      };
    } finally {
      if (agentId) {
        this.agentManager.releaseAgent(agentId);
      }
    }
  }

  getExecutionPlan(task: string): string[][] {
    const decomposed = this.decomposer.decompose(task);
    return decomposed.executionPlan;
  }

  getEstimatedDuration(task: string): number {
    const decomposed = this.decomposer.decompose(task);
    return decomposed.totalEstimation || 0;
  }
}