# Architecture

Agentic Workflow uses a layered architecture to orchestrate multiple AI agents.

## System Layers

### Orchestrator Layer

The orchestrator is the brain of the system, managing the entire pipeline execution.

```
┌─────────────────────────────────────────┐
│              ORCHESTRATOR                │
│  ┌──────────┐  ┌──────────────┐         │
│  │Controller│→ │Role Router   │         │
│  └──────────┘  └──────────────┘         │
│  ┌──────────────┐  ┌──────────────┐     │
│  │Execution Eng │→ │Retry Manager │     │
│  └──────────────┘  └──────────────┘     │
│  ┌──────────────────────────────┐       │
│  │       State Manager          │       │
│  └──────────────────────────────┘       │
└─────────────────────────────────────────┘
```

**Components:**
- **Controller** - Entry point, manages the main execution loop
- **Role Router** - Maps roles to appropriate models
- **Execution Engine** - Runs role tasks with timeout handling
- **Retry Manager** - Handles failures with configurable retries
- **State Manager** - Maintains context between pipeline stages

### Role Layer

Six specialized roles work sequentially:

| Role | Model | Responsibility |
|------|-------|----------------|
| Planner | llama3.1:8b | Task decomposition, step planning |
| Analyzer | qwen2.5-coder:7b | Requirements analysis, dependency resolution |
| Creator | deepseek-coder:6.7b | Code generation, implementation |
| Tester | qwen2.5-coder:3b | Test creation, validation |
| Inspector | llama3.1:8b | Quality review, standard enforcement |
| Documenter | qwen2.5-coder:7b | Documentation generation |

### Pipeline Layer

The pipeline defines the execution flow:

```
Planning → Analysis → Development → Testing → Validation → Documentation
```

Each stage has:
- Entry conditions
- Exit conditions
- Failure rules
- Maximum retries

### Support Layer

| Component | Description |
|-----------|-------------|
| Schemas | Zod validation for all AI outputs |
| Memory | Local vector store for context retrieval |
| Tools | Filesystem, terminal, browser, git tools |
| Config | Pipeline and model configuration |
| Utils | Logging, validation, parsing utilities |

## Data Flow

1. User input → Controller
2. Controller loads context from State Manager
3. Role Router assigns model to current role
4. Memory retrieves relevant context
5. Execution Engine runs the role
6. Output validated against Zod schema
7. Invalid output → Retry Manager with feedback
8. Valid output → State Manager updates context
9. Last role → Pipeline advances to next stage
10. Pipeline complete → Results returned

## Key Design Decisions

### Local-First
All processing happens on your machine via Ollama. No cloud dependencies.

### Schema Validation
Every AI output must conform to a Zod schema, ensuring reliability.

### Self-Healing
The system retries failed operations with intelligent feedback.

### Role Specialization
Each role uses a model optimized for its specific task.

## Next Steps

- Explore the [Orchestrator](./Orchestrator) in detail
- Learn about each [Role](./Roles)
- Understand the [Pipeline Engine](./Pipeline)

## Need Help?

- 💬 [Start a Discussion](https://github.com/coderooz/agentic-workflow/discussions)
- 📬 [Contact Coderooz](https://www.coderooz.in/contact?subject=Agentic+Workflow+Architecture+Question)
- 🐛 [Open an Issue](https://github.com/coderooz/agentic-workflow/issues)
