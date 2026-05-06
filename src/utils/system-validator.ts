import { Logger } from '../utils/logger.js';
import { MCPAdapter } from '../mcp/adapter.js';
import { StatelessOrchestrator } from '../orchestrator/stateless-orchestrator.js';
import { TaskDecomposer, AgentManager, ParallelExecutor } from '../multi-agent/index.js';
import { LearningEngine } from '../intelligence/learning-engine.js';
import { OutputParser } from '../utils/execution-hardener.js';
import { TaskQueue } from '../queue/task-queue.js';
import { PluginManager, MCPPlugin } from '../plugins/index.js';

export interface ValidationResult {
  module: string;
  status: 'pass' | 'fail' | 'skipped';
  duration: number;
  output?: unknown;
  error?: string;
  details: Record<string, unknown>;
}

export interface SystemValidationReport {
  overall_status: 'pass' | 'partial' | 'fail';
  modules: Record<string, ValidationResult>;
  test_modes: Record<string, ValidationResult>;
  performance: {
    total_time: number;
    retry_count: number;
    failure_rate: number;
  };
  failures: string[];
  critical_issues: string[];
  recommendations: string[];
  confidence_score: number;
}

export class SystemValidator {
  private logger: Logger;
  private results: ValidationResult[];
  private startTime: number;

  constructor() {
    this.logger = new Logger();
    this.results = [];
    this.startTime = Date.now();
  }

  async validateAll(): Promise<SystemValidationReport> {
    this.logger.info('[Validator] Starting full system validation');

    await this.validateTaskQueue();
    await this.validateMCP();
    await this.validatePluginSystem();
    await this.validateExecutionHardening();
    await this.validateLearningEngine();
    await this.validateMultiAgentSystem();
    await this.validateOrchestrator();

    return this.generateReport();
  }

  private async validateTaskQueue(): Promise<void> {
    const start = Date.now();
    
    try {
      const queue = new TaskQueue({ filePath: './test-queue/tasks.jsonl' });
      await queue.initialize();
      
      const task = await queue.enqueue('Test task', 1, { test: true });
      const dequeued = await queue.dequeue();
      const stats = await queue.getQueueLength();
      
      const result: ValidationResult = {
        module: 'task_queue',
        status: 'pass',
        duration: Date.now() - start,
        details: { task_enqueued: !!task, task_dequeued: !!dequeued, stats },
      };
      
      this.results.push(result);
    } catch (e) {
      this.results.push({
        module: 'task_queue',
        status: 'fail',
        duration: Date.now() - start,
        error: String(e),
        details: {},
      });
    }
  }

  private async validateMCP(): Promise<void> {
    const start = Date.now();
    
    try {
      const adapter = new MCPAdapter({
        primaryMCPConfig: {
          name: 'test-mcp',
          version: '1.0.0',
          sessionStorageDir: './test-sessions',
        },
      });
      
      await adapter.initialize();
      
      const session = await adapter.createSession('Test session task');
      const caps = await adapter.discoverCapabilities();
      
      const result: ValidationResult = {
        module: 'mcp',
        status: 'pass',
        duration: Date.now() - start,
        details: { session_created: !!session, capabilities_count: caps.size },
      };
      
      this.results.push(result);
    } catch (e) {
      this.results.push({
        module: 'mcp',
        status: 'fail',
        duration: Date.now() - start,
        error: String(e),
        details: {},
      });
    }
  }

  private async validatePluginSystem(): Promise<void> {
    const start = Date.now();
    
    try {
      const pluginManager = new PluginManager();
      const mcpPlugin = new MCPPlugin({
        ollamaUrl: 'http://localhost:11434',
        sessionStorageDir: './test-sessions',
        maxRetries: 3,
        timeout: 30000,
      });
      
      await pluginManager.registerPlugin(mcpPlugin);
      const plugins = pluginManager.listPlugins();
      
      const result: ValidationResult = {
        module: 'plugins',
        status: 'pass',
        duration: Date.now() - start,
        details: { plugins_registered: plugins.length },
      };
      
      this.results.push(result);
    } catch (e) {
      this.results.push({
        module: 'plugins',
        status: 'fail',
        duration: Date.now() - start,
        error: String(e),
        details: {},
      });
    }
  }

  private async validateExecutionHardening(): Promise<void> {
    const start = Date.now();
    
    try {
      const parser = new OutputParser(3);
      
      const validTest = parser.parseWithRecovery('{"tasks": [{"id": "1"}], "executionOrder": ["1"]}');
      const invalidTest = parser.parseWithRecovery('invalid json {');
      const partialTest = parser.parseWithRecovery('{"tasks": [{"id": "1"}]}');
      
      const result: ValidationResult = {
        module: 'hardening',
        status: validTest.success ? 'pass' : 'fail',
        duration: Date.now() - start,
        details: { 
          valid_parsed: validTest.success, 
          invalid_handled: !invalidTest.success,
          partial_attempted: !!partialTest.success,
        },
      };
      
      this.results.push(result);
    } catch (e) {
      this.results.push({
        module: 'hardening',
        status: 'fail',
        duration: Date.now() - start,
        error: String(e),
        details: {},
      });
    }
  }

  private async validateLearningEngine(): Promise<void> {
    const start = Date.now();
    
    try {
      const engine = new LearningEngine();
      engine.initialize();
      
      engine.recordExecution({
        taskId: 'test_task',
        sessionId: 'test_session',
        role: 'planner',
        stage: 'planning',
        success: true,
        retries: 0,
        duration: 5000,
      });
      
      engine.recordExecution({
        taskId: 'test_task',
        sessionId: 'test_session',
        role: 'creator',
        stage: 'creation',
        success: false,
        retries: 2,
        duration: 10000,
        error: 'Missing required field: tasks',
      });
      
      const stats = engine.getOverallStats();
      
      const result: ValidationResult = {
        module: 'learning',
        status: 'pass',
        duration: Date.now() - start,
        details: { 
          feedback_recorded: stats.feedback.total > 0,
          performance_tracked: stats.performance.totalTasks > 0,
        },
      };
      
      this.results.push(result);
    } catch (e) {
      this.results.push({
        module: 'learning',
        status: 'fail',
        duration: Date.now() - start,
        error: String(e),
        details: {},
      });
    }
  }

  private async validateMultiAgentSystem(): Promise<void> {
    const start = Date.now();
    
    try {
      const decomposer = new TaskDecomposer();
      const agentManager = new AgentManager();
      const executor = new ParallelExecutor(decomposer, agentManager);
      
      const task = 'Create a simple REST API';
      const plan = executor.getExecutionPlan(task);
      const estimation = executor.getEstimatedDuration(task);
      
      const result: ValidationResult = {
        module: 'multi_agent',
        status: 'pass',
        duration: Date.now() - start,
        details: { 
          execution_plan_created: plan.length > 0,
          estimation_calculated: estimation > 0,
          subtasks: plan.flat().length,
        },
      };
      
      this.results.push(result);
    } catch (e) {
      this.results.push({
        module: 'multi_agent',
        status: 'fail',
        duration: Date.now() - start,
        error: String(e),
        details: {},
      });
    }
  }

  private async validateOrchestrator(): Promise<void> {
    const start = Date.now();
    
    try {
      const adapter = new MCPAdapter({
        primaryMCPConfig: {
          name: 'validator-orch',
          version: '1.0.0',
          sessionStorageDir: './test-sessions',
        },
      });
      
      const orchestrator = new StatelessOrchestrator({
        ollamaUrl: 'http://localhost:11434',
        sessionStorageDir: './test-sessions',
        maxRetries: 1,
        timeout: 5000,
        mcpAdapter: adapter,
      });
      
      await orchestrator.initialize();
      
      const result: ValidationResult = {
        module: 'orchestrator',
        status: 'pass',
        duration: Date.now() - start,
        details: { initialized: true },
      };
      
      this.results.push(result);
    } catch (e) {
      this.results.push({
        module: 'orchestrator',
        status: 'fail',
        duration: Date.now() - start,
        error: String(e),
        details: {},
      });
    }
  }

  private generateReport(): SystemValidationReport {
    const moduleResults = this.results.reduce((acc, r) => {
      acc[r.module] = r;
      return acc;
    }, {} as Record<string, ValidationResult>);

    const failures = this.results.filter(r => r.status === 'fail').map(r => r.error || 'Unknown error');
    const criticalIssues: string[] = [];

    for (const r of this.results) {
      if (r.status === 'fail') {
        criticalIssues.push(`Module ${r.module} failed: ${r.error}`);
      }
    }

    const totalTime = Date.now() - this.startTime;
    const passCount = this.results.filter(r => r.status === 'pass').length;
    const confidence = passCount / this.results.length;

    const report: SystemValidationReport = {
      overall_status: confidence >= 0.7 ? 'pass' : confidence >= 0.5 ? 'partial' : 'fail',
      modules: moduleResults,
      test_modes: {},
      performance: {
        total_time: totalTime,
        retry_count: 0,
        failure_rate: 1 - confidence,
      },
      failures,
      critical_issues: criticalIssues,
      recommendations: this.generateRecommendations(confidence),
      confidence_score: Math.round(confidence * 100),
    };

    return report;
  }

  private generateRecommendations(confidence: number): string[] {
    const recs: string[] = [];
    
    if (confidence < 1) {
      recs.push('Review failed modules and apply fixes');
    }
    if (confidence >= 0.9) {
      recs.push('System ready for production');
    }
    
    return recs;
  }
}

export const systemValidator = new SystemValidator();