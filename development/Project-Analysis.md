# Project Analysis

## Project Overview
- **Project Name**: Agentic Workflow System
- **Type**: Local-first AI Agent Orchestration Framework
- **Core Functionality**: Multi-LLM orchestration system with strict role-based architecture for automated software development
- **Target Users**: Developers seeking autonomous code generation and project automation

## Key Requirements

### Architecture Requirements
1. Modular, non-monolithic design
2. Role-based agent system (Planner, Analyzer, Creator, Tester, Inspector, Documenter)
3. Schema-based JSON communication between roles
4. Retry + self-healing loops (max 5 retries)
5. Single Source of Truth (SSOT) enforcement
6. Mandatory validation at each step

### Technical Requirements
1. Use Ollama for local LLM inference
2. Local vector store for memory
3. File system tools for code manipulation
4. Terminal execution capabilities
5. YAML-driven pipeline definitions

## Functional Requirements

### Core Features
1. **Orchestrator**: Central controller managing workflow
2. **Role Router**: Maps roles to specific Ollama models
3. **Execution Engine**: Executes role tasks with validation
4. **Retry Manager**: Handles failure recovery
5. **State Manager**: Maintains context across sessions
6. **Memory System**: Embedding-based context retrieval
7. **Tool System**: Filesystem, terminal, browser, git operations

### Expected Outcomes
1. Full project generation from natural language input
2. Automated testing and validation
3. Self-healing on detected failures
4. Comprehensive documentation generation

## Constraints
- Max retry loops: 5
- No monolithic files allowed
- All roles must use Zod schemas
- Inspector has final authority
- All flows must pass through orchestrator

## Success Metrics
- Complete project generation without manual intervention
- Pass/fail with clear logs
- Self-healing on detected issues
- Full documentation output