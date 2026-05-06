import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export type SubtaskType = Role | 'coordination' | 'validation';

export interface Subtask {
  id: string;
  type: SubtaskType;
  description: string;
  dependsOn: string[];
  priority: number;
  estimatedDuration?: number;
  inputs?: Record<string, unknown>;
  outputs?: unknown;
}

export interface DecomposedTask {
  taskId: string;
  originalTask: string;
  subtasks: Subtask[];
  executionPlan: string[][];
  totalEstimation?: number;
}

export class TaskDecomposer {
  private logger: Logger;
  private maxSubtasks: number;

  constructor(maxSubtasks: number = 10) {
    this.maxSubtasks = maxSubtasks;
    this.logger = new Logger();
  }

  decompose(task: string, context?: Record<string, unknown>): DecomposedTask {
    const subtasks: Subtask[] = [];
    const taskLower = task.toLowerCase();

    if (this.isSimpleTask(taskLower)) {
      subtasks.push(this.createSubtask('planner', `Plan: ${task}`, []));
      subtasks.push(this.createSubtask('creator', `Create: ${task}`, ['planner']));
    } 
    else if (this.isFullStackTask(taskLower)) {
      subtasks.push(this.createSubtask('planner', `Plan: ${task}`, []));
      subtasks.push(this.createSubtask('analyzer', `Analyze: ${task}`, ['planner']));
      subtasks.push(this.createSubtask('creator', `Create: ${task}`, ['analyzer']));
      subtasks.push(this.createSubtask('tester', `Test: ${task}`, ['creator']));
      subtasks.push(this.createSubtask('inspector', `Inspect: ${task}`, ['creator', 'tester']));
    }
    else if (this.isContentTask(taskLower)) {
      subtasks.push(this.createSubtask('planner', `Plan: ${task}`, []));
      subtasks.push(this.createSubtask('analyzer', `Analyze: ${task}`, ['planner']));
      subtasks.push(this.createSubtask('creator', `Create: ${task}`, ['analyzer']));
      subtasks.push(this.createSubtask('documenter', `Document: ${task}`, ['creator']));
    }
    else if (this.isTestingTask(taskLower)) {
      subtasks.push(this.createSubtask('planner', `Plan: ${task}`, []));
      subtasks.push(this.createSubtask('analyzer', `Analyze: ${task}`, ['planner']));
      subtasks.push(this.createSubtask('creator', `Create: ${task}`, ['analyzer']));
      subtasks.push(this.createSubtask('tester', `Test: ${task}`, ['creator']));
    }
    else {
      subtasks.push(this.createSubtask('planner', `Plan: ${task}`, []));
      subtasks.push(this.createSubtask('analyzer', `Analyze: ${task}`, ['planner']));
      subtasks.push(this.createSubtask('creator', `Create: ${task}`, ['analyzer']));
    }

    const executionPlan = this.buildExecutionPlan(subtasks);
    const totalEstimation = this.estimateDuration(subtasks);

    this.logger.info(`[TaskDecomposer] Decomposed "${task.substring(0, 50)}" into ${subtasks.length} subtasks`);

    return {
      taskId: `task_${Date.now()}`,
      originalTask: task,
      subtasks,
      executionPlan,
      totalEstimation,
    };
  }

  private createSubtask(type: SubtaskType, description: string, dependsOn: string[]): Subtask {
    return {
      id: `${type}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type,
      description,
      dependsOn,
      priority: this.getPriorityForType(type),
    };
  }

  private getPriorityForType(type: SubtaskType): number {
    const priorities: Record<SubtaskType, number> = {
      planner: 10,
      analyzer: 9,
      creator: 8,
      tester: 7,
      inspector: 6,
      documenter: 5,
      coordination: 3,
      validation: 2,
    };
    return priorities[type] || 5;
  }

  private buildExecutionPlan(subtasks: Subtask[]): string[][] {
    const levels: Map<string, number> = new Map();
    const plan: string[][] = [];

    for (const subtask of subtasks) {
      if (subtask.dependsOn.length === 0) {
        const level = levels.get(subtask.id) || 0;
        levels.set(subtask.id, level);
      } else {
        let maxDepLevel = 0;
        for (const dep of subtask.dependsOn) {
          maxDepLevel = Math.max(maxDepLevel, (levels.get(dep) || 0) + 1);
        }
        levels.set(subtask.id, maxDepLevel);
      }
    }

    const maxLevel = Math.max(...Array.from(levels.values()));

    for (let i = 0; i <= maxLevel; i++) {
      const levelTasks = subtasks
        .filter(s => levels.get(s.id) === i)
        .map(s => s.id);
      if (levelTasks.length > 0) {
        plan.push(levelTasks);
      }
    }

    return plan;
  }

  private estimateDuration(subtasks: Subtask[]): number {
    const roleDurations: Record<SubtaskType, number> = {
      planner: 15000,
      analyzer: 12000,
      creator: 30000,
      tester: 20000,
      inspector: 10000,
      documenter: 8000,
      coordination: 2000,
      validation: 5000,
    };

    let total = 0;
    for (const subtask of subtasks) {
      total += roleDurations[subtask.type] || 15000;
    }

    return total;
  }

  private isSimpleTask(task: string): boolean {
    return task.includes('create simple') || 
           task.includes('create basic') || 
           task.length < 50;
  }

  private isFullStackTask(task: string): boolean {
    return task.includes('full') ||
           task.includes('complete') ||
           task.includes('website') ||
           task.includes('application');
  }

  private isContentTask(task: string): boolean {
    return task.includes('document') ||
           task.includes('readme') ||
           task.includes('blog');
  }

  private isTestingTask(task: string): boolean {
    return task.includes('test') ||
           task.includes('spec') ||
           task.includes('validation');
  }

  getParallelExecutionOrder(subtasks: Subtask[]): string[][] {
    return this.buildExecutionPlan(subtasks);
  }

  getSubtaskDependencies(subtaskId: string, subtasks: Subtask[]): string[] {
    const subtask = subtasks.find(s => s.id === subtaskId);
    return subtask?.dependsOn || [];
  }

  canExecuteInParallel(subtaskId: string, completed: string[], subtasks: Subtask[]): boolean {
    const deps = this.getSubtaskDependencies(subtaskId, subtasks);
    return deps.every(dep => completed.includes(dep));
  }
}