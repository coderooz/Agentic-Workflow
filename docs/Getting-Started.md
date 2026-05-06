# Getting Started

This guide walks you through setting up Agentic Workflow on your machine.

## Prerequisites

### Node.js

Agentic Workflow requires **Node.js 18.0.0 or higher**.

```bash
# Check your version
node --version
```

Install from [nodejs.org](https://nodejs.org/) if needed.

### Ollama

[Ollama](https://github.com/ollama/ollama) must be installed and running locally.

**macOS / Linux:**
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

**Windows:**
Download from [ollama.com/download](https://ollama.com/download)

### Required Models

Pull the models needed for each role:

```bash
# Planner & Inspector
ollama pull llama3.1:8b

# Analyzer & Documenter
ollama pull qwen2.5-coder:7b

# Creator
ollama pull deepseek-coder:6.7b

# Tester
ollama pull qwen2.5-coder:3b

# Memory embeddings
ollama pull nomic-embed-text
```

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/coderooz/agentic-workflow.git
cd agentic-workflow

# Install dependencies
npm install

# Build the project
npm run build
```

### Via npm

```bash
npm install -g agentic-workflow
```

## Verify Installation

```bash
# Check if Ollama is running
ollama list

# Run a simple task
npm run dev "Create a hello world HTML page"
```

## Troubleshooting

### Ollama Connection Refused

Ensure Ollama is running:
```bash
ollama serve
```

### Model Not Found

Pull missing models:
```bash
ollama pull <model-name>
```

### Build Errors

```bash
npm run typecheck
npm run lint
```

## Next Steps

- Read the [Quick Start Guide](./Quick-Start)
- Explore the [Configuration](./Configuration) options
- Learn about the [Architecture](./Architecture)

## Need Help?

- 💬 [Start a Discussion](https://github.com/coderooz/agentic-workflow/discussions)
- 📬 [Contact Coderooz](https://www.coderooz.in/contact?subject=Agentic+Workflow+Help)
- 🐛 [Open an Issue](https://github.com/coderooz/agentic-workflow/issues)
