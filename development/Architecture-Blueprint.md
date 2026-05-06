# Architecture Blueprint

## System Overview
```
┌─────────────────────────────────────────────────────────────────────┐
│                      ORCHESTRATOR                                │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌────────────┐      │
│  │Controller│─▶│Role Router│─▶│Execution │─▶│Retry       │      │
│  │          │  │           │  │Engine    │  │Manager    │      │
│  └──────────┘  └───────────┘  └──────────┘  └────────────┘      │
│         │             │             │             │             │
│         ▼             ▼             ▼             ▼            │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                    STATE MANAGER                        │    │
│  └────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────┬──┘
                                                               │
                    ┌───────────────────────────────┐          │
                    │         PIPELINE ENGINE       │          │
                    │  Planning→Analysis→Dev→Test   │          │
                    │  →Validation→Documentation   │          │
                    └───────────────────────────────┘          │
                                                               ▼
┌──────────────────────────────────────────────────────────────────┐
│                         ROLES                                     │
│  ┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐ ┌────────┐  │
│  │Planner│ │Analyzer│ │Creator│ │Tester│ │Inspector│ │Documenter│  │
│  │       │ │       │ │       │ │       │ │       │ │        │  │
│  │llama3 │ │qwen2.5│ │deepseek│ │qwen2.5│ │llama3  │ │qwen2.5 │  │
│  │.1:8b  │ │:coder │ │:coder │ │:coder │ │.1:8b  │ │:coder  │  │
│  │       │ │:7b    │ │:6.7b  │ │:3b    │ │       │ │:7b     │  │
│  └───────┘ └───────┘ └───────┘ └───────┘ └───────┘ └────────┘  │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌───────────────────────────────────────────────────���──────────────┐
│                      SUPPORT SYSTEMS                              │
│  ┌──────────┐ ┌────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐ │
│  │Schemas  │ │Memory  │ │ Tools   │ │Config   │ │ Utils  │ │
│  │(Zod)    │ │Embedding│ │Filesystem│ │Models  │ │Logger  │ │
│  │         │ │Vector  │ │Terminal │ │Roles   │ │Validator│ │
│  │         │ │Store   │ │Browser  │ │Pipeline│ │        │ │
│  └──────────┘ └────────┘ └──────────┘ └──────────┘ └────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

## Module Boundaries

### Orchestrator Layer
- **controller.ts**: Entry point, main loop, error handling
- **role-router.ts**: Role to model mapping, model availability check
- **execution-engine.ts**: Parallel/sequential execution, timeout handling
- **retry-manager.ts**: Retry logic, backoff strategy, failure categorization
- **state-manager.ts**: Context persistence, snapshot, restore

### Role Layer
Each role:
- prompt template (mustach/mustache-like)
- execution function
- Zod schema validation
- Output format: JSON only

### Memory Layer
- **embedding.ts**: Generate embeddings using nomic-embed-text
- **vector-store.ts**: Local vector storage (LanceDB or similar)
- **retriever.ts**: Semantic search for context
- **context-builder.ts**: Build context from retrieved data

### Tool Layer
- **filesystem.ts**: Read, write, glob, grep
- **terminal.ts**: Execute commands, capture output
- **browser.ts**: Controlled browser automation
- **git.ts**: Git operations (optional)

## Data Flow
1. User input → Controller
2. Controller → State Manager (snapshot)
3. Controller → Role Router (get model)
4. Controller → Memory (retrieve context)
5. Controller → Execution Engine (run role)
6. Role output → Schema validation
7. If invalid → Retry Manager
8. If valid → State Manager (update)
9. If last role → Pipeline Engine
10. Else → Next role

## Error Handling
1. Schema invalid → Retry with feedback
2. Model unavailable → Switch model or retry
3. Execution timeout → Retry with timeout increase
4. Max retries → Log failure, continue to Inspector
5. Inspector reject → Loop back to Planner