export { Orchestrator } from './orchestrator/controller.js';
export { MCOrchestrator } from './orchestrator/mc-orchestrator.js';
export { RoleRouter } from './orchestrator/role-router.js';
export { ExecutionEngine } from './orchestrator/execution-engine.js';
export { RetryManager } from './orchestrator/retry-manager.js';
export type { PipelineState } from './orchestrator/state-manager.js';
export type { Role, RoleConfig } from './roles/planner/types.js';
export { ROLES, ROLE_CONFIGS } from './roles/planner/types.js';
export type { PlannerOutput } from './schemas/planner.schema.js';
export type { AnalyzerOutput } from './schemas/analyzer.schema.js';
export type { CreatorOutput } from './schemas/creator.schema.js';
export type { TestOutput } from './schemas/tester.schema.js';
export type { InspectorOutput } from './schemas/inspector.schema.js';
export type { DocumenterOutput } from './schemas/documenter.schema.js';
export { PipelineEngine } from './orchestrator/pipeline/pipeline-engine.js';
export { EmbeddingService } from './memory/embedding.js';
export { VectorStore } from './memory/vector-store.js';
export { MemoryRetriever } from './memory/retriever.js';
export { ContextBuilder } from './memory/context-builder.js';
export { ToolRegistry, toolRegistry } from './tools/filesystem.js';
export { TerminalTool, terminalTool } from './tools/terminal.js';
export { GitTool, gitTool } from './tools/git.js';
export { Logger, logger } from './utils/logger.js';
export type { Validator } from './utils/validator.js';
export { validateWithSchema } from './utils/validator.js';
export { MCPServer } from './mcp/server.js';
export { SessionStore } from './mcp/session-store.js';
export type { Session, SessionMetadata, SessionContext } from './mcp/session-store.js';
export { MCPContextProvider } from './mcp/context-provider.js';
export { OutputValidator } from './mcp/output-validator.js';
export { MCPCentralHub } from './mcp/central-hub.js';
export { MCPToolGateway, mcpToolGateway } from './mcp/tool-gateway.js';
export { MCPAdapter } from './mcp/adapter.js';
export { StatelessOrchestrator } from './orchestrator/stateless-orchestrator.js';
export { StdioTransport } from './mcp/transport-stdio.js';
export { HTTPTransport } from './mcp/transport-http.js';
export { TaskQueue } from './queue/task-queue.js';
export { TaskScheduler } from './queue/task-scheduler.js';
export { CheckpointSystem } from './queue/checkpoint.js';
export { OrchestratorQueue } from './queue/orchestrator-queue.js';
export type { QueueTask, TaskState, TaskPriority } from './queue/task-queue.js';
export type { SchedulerPolicy } from './queue/task-scheduler.js';
export { PluginManager, PluginRegistry, PluginLoader } from './plugins/index.js';
export { OutputParser, StageValidator, ExecutionHardener } from './utils/execution-hardener.js';
export { LearningEngine, learningEngine, FeedbackCollector, PatternDetector, PromptOptimizer, PerformanceTracker } from './intelligence/index.js';
export { TaskDecomposer, AgentManager, ParallelExecutor, CommunicationBus, ResultAggregator } from './multi-agent/index.js';

export async function main() {
  const { MCPAdapter } = await import('./mcp/adapter.js');
  const { StatelessOrchestrator } = await import('./orchestrator/stateless-orchestrator.js');

  const adapter = new MCPAdapter({
    primaryMCPConfig: {
      name: 'agentic-workflow',
      version: '1.0.0',
      sessionStorageDir: './sessions',
    },
  });

  const orchestrator = new StatelessOrchestrator({
    ollamaUrl: 'http://localhost:11434',
    sessionStorageDir: './sessions',
    maxRetries: 3,
    timeout: 120000,
    mcpAdapter: adapter,
  });

  await orchestrator.initialize();

  const input = process.argv.slice(2).join(' ') || 'Create a simple REST API project';
  
  console.log(`\n🚀 Starting Stateless Orchestrator for: ${input}\n`);
  
  try {
    const session = await orchestrator.run({ task: input });
    console.log('\n✅ Pipeline completed successfully');
    console.log('Completed stages:', session.completedStages);
    return session;
  } catch (e) {
    console.error('\n❌ Pipeline failed:', e);
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}