# Agentic Workflow - Full Technical Report

## Table of Contents
1. [Project Overview](#project-overview)
2. [Directory Structure](#directory-structure)
3. [Core Modules](#core-modules)
4. [Role System](#role-system)
5. [Memory System](#memory-system)
6. [Tool System](#tool-system)
7. [MCP Protocol](#mcp-protocol)
8. [Pipeline Engine](#pipeline-engine)
9. [API Server](#api-server)
10. [Schemas](#schemas)
11. [Utilities](#utilities)
12. [Configuration](#configuration)

---

## Project Overview

**Agentic Workflow** is a local-first AI agent orchestration system that uses multiple LLMs via Ollama with strict role-based architecture for automated software development.

### Key Features
- Multi-LLM orchestration with specialized models
- Role-based Agent System (Planner, Analyzer, Creator, Tester, Inspector, Documenter)
- Schema-based JSON communication
- Retry + self-healing loops
- Session persistence with local storage
- REST API & Web UI
- MCP (Model Context Protocol) compliant

---

## Directory Structure

```
agentic-workflow/
├── public/                    # Web UI
│   └── index.html
├── src/
│   ├── config/              # Configuration files
│   │   ├── models.config.ts
│   │   └── roles.config.ts
│   ├── mcp/                 # MCP Protocol implementation
│   │   ├── index.ts
│   │   ├── server.ts
│   │   ├── session-store.ts
│   │   ├── transport-http.ts
│   │   ├── transport-stdio.ts
│   │   └── types.ts
│   ├── memory/              # Embedding & vector store
│   │   ├── context-builder.ts
│   │   ├── embedding.ts
│   │   ├── retriever.ts
│   │   └── vector-store.ts
│   ├── orchestrator/        # Main orchestration
│   │   ├── controller.ts
│   │   ├── execution-engine.ts
│   │   ├── mc-orchestrator.ts
│   │   ├── retry-manager.ts
│   │   ├── role-router.ts
│   │   └── state-manager.ts
│   ├── pipeline/            # Pipeline execution
│   │   └── pipeline-engine.ts
│   ├── roles/               # Agent roles
│   │   ├── analyzer/
│   │   ├── creator/
│   │   ├── documenter/
│   │   ├── inspector/
│   │   ├── planner/
│   │   └── tester/
│   ├── schemas/            # Zod schemas
│   │   ├── analyzer.schema.ts
│   │   ├── creator.schema.ts
│   │   ├── documenter.schema.ts
│   │   ├── inspector.schema.ts
│   │   ├── planner.schema.ts
│   │   ├── project.spec.ts
│   │   └── tester.schema.ts
│   ├── server/             # API Server
│   │   ├── api-server.ts
│   │   └── index.ts
│   ├── tools/              # External tools
│   │   ├── browser.ts
│   │   ├── filesystem.ts
│   │   ├── git.ts
│   │   └── terminal.ts
│   ├── utils/              # Utilities
│   │   ├── logger.ts
│   │   ├── robust-parser.ts
│   │   └── validator.ts
│   └── index.ts            # Main entry
├── development/           # Documentation
├── .github/               # GitHub configs
└── package.json
```

---

## Core Modules

### Orchestrator Controller
**File:** `src/orchestrator/controller.ts`

Main orchestrator that coordinates workflow execution.

```typescript
class Orchestrator {
  // Key methods
  async run(input: OrchestratorInput): Promise<PipelineState>
  private async executeStage(stage: PipelineStage, state: PipelineState): Promise<PipelineState>
  private async executeRole(role: Role, state: PipelineState): Promise<RoleResult>
  private buildRolePrompt(role: Role, state: PipelineState, context: string[]): string
}
```

**Dependencies:** RoleRouter, ExecutionEngine, RetryManager, StateManager, MemoryRetriever, PipelineEngine

---

### MC Orchestrator (with MCP & Sessions)
**File:** `src/orchestrator/mc-orchestrator.ts`

Extended orchestrator with session management and MCP tool registration.

```typescript
class MCOrchestrator {
  async initialize(): Promise<void>
  async run(input: MCOrchestratorInput): Promise<PipelineState>
  async handleMCPMessage(message: unknown, sessionId: string): Promise<unknown>
  
  // MCP Tools
  registerTool(tool: MCPTool, handler: MCPToolHandler): void
}
```

---

### Role Router
**File:** `src/orchestrator/role-router.ts`

Maps roles to Ollama models with fallback logic.

```typescript
class RoleRouter {
  getModelForRole(role: Role): string
  async checkModelAvailability(model: string): Promise<boolean>
  async getAvailableModels(): Promise<string[]>
  async getOptimalModelForRole(role: Role): Promise<string>
}
```

**Model Assignments:**
| Role | Primary Model | Fallback |
|------|--------------|---------|
| Planner | llama3.1:8b | codellama:7b |
| Analyzer | qwen2.5-coder:7b | codellama:7b |
| Creator | deepseek-coder:6.7b | codellama:7b |
| Tester | qwen2.5-coder:3b | llama3.1:8b |
| Inspector | llama3.1:8b | llama3.1:8b |
| Documenter | qwen2.5-coder:7b | llama3.1:8b |

---

### Execution Engine
**File:** `src/orchestrator/execution-engine.ts`

Executes LLM calls to Ollama.

```typescript
class ExecutionEngine {
  async execute(role: Role, prompt: string, model?: string, timeout?: number): Promise<unknown>
  async generateEmbedding(text: string, model?: string): Promise<number[]>
}
```

---

### Retry Manager
**File:** `src/orchestrator/retry-manager.ts`

Handles failure recovery with exponential backoff.

```typescript
class RetryManager {
  maxRetries: number          // 5 (default)
  baseDelay: number        // 1000ms
  maxDelay: number         // 30000ms
  
  async executeWithRetry<T>(key: string, fn: () => Promise<T>): Promise<T>
  analyzeFailure(error: string): FailureCategory
  getRetryResult(error: string, currentAttempt: number): RetryResult
}
```

**Failure Categories:**
- `schema_invalid` - JSON parsing failure
- `timeout` - Request timeout
- `model_unavailable` - Model not found
- `execution_error` - General execution error
- `validation_failed` - Schema validation failed

---

### State Manager
**File:** `src/orchestrator/state-manager.ts`

Manages pipeline state and context.

```typescript
interface PipelineState {
  task: string
  currentStage: string
  completedStages: string[]
  failedStages: string[]
  context: Record<Role, unknown>
  metadata: PipelineMetadata
  error?: string
}
```

---

## Role System

Each role follows the same pattern:

### Role Types (src/roles/planner/types.ts)
```typescript
type Role = 'planner' | 'analyzer' | 'creator' | 'tester' | 'inspector' | 'documenter'
```

### Role Executors

| Role | Executor | Primary Function |
|------|----------|----------------|
| Planner | `planner/executor.ts` | Creates task graph |
| Analyzer | `analyzer/executor.ts` | Analyzes requirements |
| Creator | `creator/executor.ts` | Generates code |
| Tester | `tester/executor.ts` | Creates/runs tests |
| Inspector | `inspector/executor.ts` | Validates output |
| Documenter | `documenter/executor.ts` | Generates docs |

### Role Interface Pattern
```typescript
class XxxExecutor {
  async execute(input: {
    task: string
    context?: Record<string, unknown>
    retrievedContext?: string[]
  }): Promise<XxxOutput>
}
```

---

## Memory System

### Embedding Service
**File:** `src/memory/embedding.ts`

Generates embeddings using Ollama.

```typescript
class EmbeddingService {
  async generateEmbedding(text: string, options?: EmbeddingOptions): Promise<number[]>
  async generateBatchEmbeddings(texts: string[]): Promise<number[][]>
  defaultModel: 'nomic-embed-text'
}
```

---

### Vector Store
**File:** `src/memory/vector-store.ts`

Local in-memory vector storage.

```typescript
class VectorStore {
  async add(entry: VectorEntry): Promise<void>
  async addBatch(entries: VectorEntry[]): Promise<void>
  async search(queryEmbedding: number[], topK?: number): Promise<VectorEntry[]>
  async delete(id: string): Promise<boolean>
  async get(id: string): Promise<VectorEntry | undefined>
  size(): number
}
```

**Metrics:** cosine, euclidean, dot

---

### Memory Retriever
**File:** `src/memory/retriever.ts`

Retrieves relevant context from vector store.

```typescript
class MemoryRetriever {
  async retrieve(query: string, topK?: number): Promise<string[]>
  async addContext(text: string, metadata?: Record<string, unknown>): Promise<void>
  async addContexts(entries: Array<{ text: string; metadata? }>): Promise<void>
}
```

---

### Context Builder
**File:** `src/memory/context-builder.ts`

Builds context from retrieved memory.

```typescript
class ContextBuilder {
  async buildContext(query: string, taskContext: Record<string, unknown>, options?): Promise<BuildContextResult>
  async addProjectContext(files: Array<{ path: string; content: string }>): Promise<void>
  async addErrorContext(error: string, resolution: string): Promise<void>
}
```

---

## Pipeline Engine

### Pipeline Engine (src/pipeline/pipeline-engine.ts)
```typescript
interface PipelineConfig {
  stages: PipelineStage[]
  parallelExecution: boolean
  continueOnFailure: boolean
}

interface PipelineStage {
  name: string
  role: Role
  entryConditions: string[]
  exitConditions: string[]
  failureRules: string[]
  maxRetries: number
}
```

### Pipeline Stages

| Stage | Role | Entry Conditions | Exit Conditions |
|-------|------|-----------------|----------------|
| planning | planner | task_input | task_graph |
| analysis | analyzer | task_graph | requirements, dependencies |
| development | creator | requirements | code_generated |
| testing | tester | code_generated | tests_executable |
| validation | inspector | tests_passed | approval |
| documentation | documenter | approval | docs_generated |

---

## MCP Protocol

### MCP Types (src/mcp/types.ts)

JSON-RPC 2.0 compliant types:

```typescript
interface MCPRequest {
  jsonrpc: '2.0'
  id: string | number | null
  method: string
  params?: Record<string, unknown>
}

interface MCPResponse {
  jsonrpc: '2.0'
  id: string | number | null
  result?: unknown
  error?: MCPError
}
```

### MCP Server (src/mcp/server.ts)

```typescript
class MCPServer {
  protocolVersion: '2024-11-05'
  capabilities: { tools: true, resources?: boolean, prompts?: boolean }
  
  registerTool(tool: MCPTool, handler: MCPToolHandler): void
  async handleMessage(message: unknown, sessionId: string): Promise<MCPResponse>
}
```

### Session Store (src/mcp/session-store.ts)

Persists workflow sessions.

```typescript
interface Session {
  id: string
  task: string
  createdAt: number
  updatedAt: number
  currentStage: string
  completedStages: string[]
  failedStages: string[]
  context: Record<Role, SessionContext>
  metadata: Record<string, unknown>
  error?: string
}

class SessionStore {
  async initialize(): Promise<void>
  async createSession(task: string): Promise<Session>
  async getSession(id: string): Promise<Session | null>
  async updateSession(id: string, updates: Partial<Session>): Promise<Session | null>
  async addRoleOutput(sessionId: string, role: Role, output: unknown): Promise<Session | null>
  async completeStage(sessionId: string, stage: string, failed?: boolean): Promise<Session | null>
  async listSessions(): Promise<SessionMetadata[]>
  async deleteSession(id: string): Promise<boolean>
}
```

### Available MCP Tools

| Tool | Description | Parameters |
|------|-------------|------------|
| `create_session` | Create new session | `{ task: string }` |
| `resume_session` | Resume session | `{ sessionId: string }` |
| `list_sessions` | List all sessions | - |
| `get_session` | Get session details | `{ sessionId: string }` |
| `delete_session` | Delete session | `{ sessionId: string }` |
| `run_pipeline` | Run full pipeline | `{ task: string, sessionId?: string }` |

### MCP Transports

| Transport | File | Description |
|----------|------|-------------|
| Stdio | `transport-stdio.ts` | stdin/stdout communication |
| HTTP | `transport-http.ts` | HTTP server with `/mcp` endpoint |

---

## API Server

### API Server (src/server/api-server.ts)

Express-based REST API.

```typescript
interface ServerConfig {
  port: number           // 3000
  ollamaUrl: string     // 'http://localhost:11434'
  sessionStorageDir: string  // './sessions'
  outputDir: string     // './output'
}
```

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/api/projects` | POST | Create project |
| `/api/projects` | GET | List projects |
| `/api/projects/:sessionId` | GET | Get project status |
| `/api/projects/:sessionId` | DELETE | Delete project |
| `/api/projects/:sessionId/files` | GET | List generated files |
| `/api/projects/:sessionId/files/*` | GET | Get file content |

### Web UI

Serves `public/index.html` with form for project creation.

---

## Schemas (Zod)

All schemas are defined in `src/schemas/`:

### Project Schema (src/schemas/project.spec.ts)
```typescript
const ProjectSpecSchema = z.object({
  name: z.string().min(1).max(100)
  description: z.string().max(500).optional()
  type: z.enum(['website', 'api', 'library', 'cli', 'mobile-app', 'desktop-app', 'fullstack'])
  techStack: TechStackSchema
  features: z.array(z.string()).default([])
  requirements: z.array(z.string()).default([])
  outputDir: z.string().default('./output')
})
```

### Role Schemas

| Schema | File | Output |
|--------|------|--------|
| PlannerOutput | planner.schema.ts | `tasks[]`, `executionOrder[]` |
| AnalyzerOutput | analyzer.schema.ts | `requirements[]`, `dependencies[]`, `techStack` |
| CreatorOutput | creator.schema.ts | `files[]`, `compilationStatus` |
| TestOutput | tester.schema.ts | `suites[]`, `totalTests`, `passedTests` |
| InspectorOutput | inspector.schema.ts | `decision`, `issues[]`, `scores` |
| DocumenterOutput | documenter.schema.ts | `readme`, `modules[]`, `generatedFiles[]` |

---

## Tools System

### Filesystem Tool (src/tools/filesystem.ts)
```typescript
class ToolRegistry {
  async readFile(path: string, options?: ReadOptions): Promise<string>
  async writeFile(path: string, content: string): Promise<void>
  async deleteFile(path: string): Promise<void>
  async copyFile(src: string, dest: string): Promise<void>
  async exists(path: string): Promise<boolean>
  async stat(path: string): Promise<FileStats>
  async listDirectory(path: string): Promise<string[]>
  async glob(pattern: string, cwd?: string): Promise<string[]>
  async applyOperations(operations: FileOperation[]): Promise<void>
}
```

### Terminal Tool (src/tools/terminal.ts)
```typescript
class TerminalTool {
  async execute(command: string, options?: CommandOptions): Promise<CommandResult>
  async executeBatch(commands: string[], options?: CommandOptions): Promise<CommandResult[]>
  async runScript(scriptPath: string, args?: string[], options?: CommandOptions): Promise<CommandResult>
  
  kill(processId: string): boolean
  killAll(): void
}
```

### Git Tool (src/tools/git.ts)
```typescript
class GitTool {
  async status(): Promise<GitStatus>
  async add(files: string | string[]): Promise<void>
  async commit(message: string): Promise<string>
  async push(remote?: string, branch?: string): Promise<void>
  async pull(remote?: string, branch?: string): Promise<void>
  async log(options?: GitLogOptions): Promise<GitCommit[]>
  async diff(file?: string): Promise<string>
  async branch(name?: string, create?: boolean): Promise<string[]>
  async checkout(branch: string, create?: boolean): Promise<void>
}
```

### Browser Tool (src/tools/browser.ts)
```typescript
class BrowserTool {
  async launch(): Promise<void>
  async close(): Promise<void>
  async navigate(url: string, options?: NavigationOptions): Promise<void>
  async click(selector: string, options?: ClickOptions): Promise<void>
  async fillInput(selector: string, value: string): Promise<void>
  async getElementText(selector: string): Promise<string>
  async evaluate(script: string): Promise<unknown>
  async takeScreenshot(path?: string): Promise<void>
}
```

---

## Utilities

### Logger (src/utils/logger.ts)
```typescript
class Logger {
  debug(message: string, data?: unknown): void
  info(message: string, data?: unknown): void
  warn(message: string, data?: unknown): void
  error(message: string, data?: unknown): void
  getLogs(level?: LogLevel): LogEntry[]
  clear(): void
}
```

### Validator (src/utils/validator.ts)
```typescript
class Validator {
  validate<T>(schema: ZodSchema<T>, data: unknown): ValidationResult<T>
  safeParse<T>(schema: ZodSchema<T>, data: unknown): T | null
  isValid<T>(schema: ZodSchema<T>, data: unknown): boolean
}

function validateWithSchema<T>(schema: ZodSchema<T>, data: unknown): T
```

### Robust Parser (src/utils/robust-parser.ts)
```typescript
class RobustParser {
  parse<T>(text: string, schema: (data: unknown) => T): ParseResult<T>
  extractFiles(text: string): Array<{ path: string; operation: string; content?: string }>
  
  // Private methods
  private preprocess(text: string): string
  private extractJSON(text: string): string | null
  private fixJSON(json: string): string
}
```

**Parser Features:**
- Removes markdown code blocks
- Fixes trailing commas
- Fixes unquoted keys
- Fixes single quotes
- Removes comments
- Handles edge cases

---

## Configuration

### Models Config (src/config/models.config.ts)
```typescript
const MODELS: Record<Role, ModelConfig> = {
  planner: { name: 'llama3.1:8b', temperature: 0.1, ... },
  analyzer: { name: 'qwen2.5-coder:7b', temperature: 0.1, ... },
  // ...
}
```

### Roles Config (src/config/roles.config.ts)
```typescript
const ROLE_CONFIG_MAP: Record<Role, RoleConfig> = {
  planner: { role: 'planner', model: 'llama3.1:8b', priority: 1, ... },
  // ...
}
```

### Pipeline Config (src/config/pipeline.config.yaml)
YAML configuration for pipeline stages.

---

## Usage

### CLI Mode
```bash
npm run dev "Create a REST API"
```

### API Server
```bash
npm run dev:server
# Then open http://localhost:3000
```

### Programmatic
```typescript
import { MCOrchestrator } from './dist/index.js';

const orchestrator = new MCOrchestrator({
  maxRetries: 3,
  timeout: 90000,
  ollamaUrl: 'http://localhost:11434',
});

await orchestrator.initialize();
const result = await orchestrator.run({ task: "Create a website" });
```

### Using API
```bash
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"name": "my-project", "type": "website"}'
```

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-05-04 | Initial release with MCP & sessions |