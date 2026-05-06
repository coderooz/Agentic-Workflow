# Agentic Workflow

A local-first AI agent orchestration system that uses multiple LLMs via [Ollama](https://github.com/ollama/ollama) with strict role-based architecture for automated software development.

## Features

- **Multi-LLM Orchestration**: Uses specialized models for different roles
- **Role-Based System**: Planner, Analyzer, Creator, Tester, Inspector, Documenter
- **Schema Validation**: All outputs validated with Zod schemas
- **Retry Logic**: Self-healing with configurable retries
- **Memory System**: Local vector store for context retrieval
- **Pipeline Engine**: YAML-driven workflow execution

## Installation

```bash
npm install
```

## Prerequisites

- [Ollama](https://github.com/ollama/ollama) installed and running
- Required models:
  - `llama3.1:8b`
  - `qwen2.5-coder:7b`
  - `deepseek-coder:6.7b`
  - `qwen2.5-coder:3b`
  - `nomic-embed-text`

## Quick Start

```bash
npm run dev "Create a simple REST API project"
```

## Architecture

```
┌─────────────────────────────────────┐
│         ORCHESTRATOR                 │
│  Controller → Role Router          │
│  Execution Engine → Retry Manager   │
└─────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────┐
│           ROLES                    │
│  Planner → Analyzer → Creator       │
│  Tester → Inspector → Documenter  │
└─────────────────────────────────────┘
```

## Configuration

Edit `src/config/pipeline.config.yaml` to customize pipeline settings.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run build` | Build TypeScript |
| `npm run dev` | Run in dev mode |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type check |

## License

MIT