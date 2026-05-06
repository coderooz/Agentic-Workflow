# Home

Welcome to the **Agentic Workflow** wiki!

## What is Agentic Workflow?

Agentic Workflow is a local-first AI agent orchestration system that uses multiple specialized LLMs through [Ollama](https://github.com/ollama/ollama) with a strict role-based architecture for automated software development.

## Quick Navigation

| Resource | Link |
|----------|------|
| GitHub Repository | [coderooz/agentic-workflow](https://github.com/coderooz/agentic-workflow) |
| npm Package | [agentic-workflow](https://www.npmjs.com/package/agentic-workflow) |
| Discussions | [Community Discussions](https://github.com/coderooz/agentic-workflow/discussions) |
| Issues | [Bug Reports & Features](https://github.com/coderooz/agentic-workflow/issues) |
| Releases | [Latest Releases](https://github.com/coderooz/agentic-workflow/releases) |
| Author | [Ranit Saha (Coderooz)](https://www.coderooz.in) |
| Contact | [coderooz.in/contact](https://www.coderooz.in/contact) |

## Key Concepts

### Role-Based Architecture
Six specialized AI roles work together in a pipeline:

1. **Planner** - Breaks tasks into actionable steps
2. **Analyzer** - Evaluates requirements and dependencies
3. **Creator** - Generates code and implementation
4. **Tester** - Validates functionality
5. **Inspector** - Reviews quality and enforces standards
6. **Documenter** - Creates documentation

### Local-First
Everything runs on your machine via Ollama. No cloud dependencies, no API keys, no usage limits.

### Self-Healing
The pipeline includes configurable retry logic with intelligent feedback when validation fails.

## Getting Started

```bash
git clone https://github.com/coderooz/agentic-workflow.git
cd agentic-workflow
npm install
npm run build
npm run dev "Your task description here"
```

See the [Getting Started](./Getting-Started) page for detailed setup instructions.

## Need Help?

- **Questions?** → [Start a Discussion](https://github.com/coderooz/agentic-workflow/discussions/new)
- **Found a bug?** → [Open an Issue](https://github.com/coderooz/agentic-workflow/issues/new)
- **Want to contribute?** → Read the [Contributing Guide](../CONTRIBUTING.md)
