# 🧠 CODEBASE CONTEXT

Generated: 2026-05-05T03:25:57.489Z

## 🔢 Project Stats

- Total files: 77
- Total lines: 13326

### 📦 File Types
- .json: 6
- .md: 15
- .ts: 55
- .js: 1

### 🗂 Categories
- Config: 6
- Docs: 15
- Other: 7
- Source: 49

## 🌳 Project Structure

```
  - agentic-workflow.project-mcp.json
  - CHANGELOG.md
  - CODE_OF_CONDUCT.md
  - CONTRIBUTING.md
  - package-lock.json
  - package.json
  - README.md
  - SECURITY.md
  - test-computer.ts
  - test-debug.ts
  - test-direct.ts
  - test-full.ts
  - test-run.ts
  - test-simple.ts
  - tsconfig.json
  - development/Action-Test-Report.md
  - development/AI-Agent-Workflow.md
  - development/Architecture-Blueprint.md
  - development/Improvement-Log.md
  - development/Manual-Workflow.md
  - development/Pipeline-Definition.md
  - development/Project-Analysis.md
  - development/System-Diagram.md
  - development/Technical-Report.md
  - development/Validation-Strategy.md
  - src/index.ts
  - test-output/script.js
  - src/config/models.config.ts
  - src/config/roles.config.ts
  - src/mcp/index.ts
  - src/mcp/server.ts
  - src/mcp/session-store.ts
  - src/mcp/transport-http.ts
  - src/mcp/transport-stdio.ts
  - src/mcp/types.ts
  - src/memory/context-builder.ts
  - src/memory/embedding.ts
  - src/memory/retriever.ts
  - src/memory/vector-store.ts
  - src/pipeline/pipeline-engine.ts
  - src/schemas/analyzer.schema.ts
  - src/schemas/creator.schema.ts
  - src/schemas/documenter.schema.ts
  - src/schemas/inspector.schema.ts
  - src/schemas/planner.schema.ts
  - src/schemas/project.spec.ts
  - src/schemas/tester.schema.ts
  - src/orchestrator/controller.ts
  - src/orchestrator/execution-engine.ts
  - src/orchestrator/mc-orchestrator.ts
  - src/orchestrator/retry-manager.ts
  - src/orchestrator/role-router.ts
  - src/orchestrator/state-manager.ts
  - src/server/api-server.ts
  - src/server/index.ts
  - src/tools/browser.ts
  - src/tools/filesystem.ts
  - src/tools/git.ts
  - src/tools/terminal.ts
  - test-output/sessions/index.json
  - test-output/sessions/sess_moqid95a_p9h8sm.json
  - src/utils/logger.ts
  - src/utils/robust-parser.ts
  - src/utils/validator.ts
  - src/roles/analyzer/executor.ts
  - src/roles/analyzer/index.ts
  - src/roles/creator/executor.ts
  - src/roles/creator/index.ts
  - src/roles/documenter/executor.ts
  - src/roles/documenter/index.ts
  - src/roles/inspector/executor.ts
  - src/roles/inspector/index.ts
  - src/roles/planner/executor.ts
  - src/roles/planner/index.ts
  - src/roles/planner/types.ts
  - src/roles/tester/executor.ts
  - src/roles/tester/index.ts
```

## 🧾 File Index

- agentic-workflow.project-mcp.json (145 lines)
- CHANGELOG.md (26 lines)
- CODE_OF_CONDUCT.md (79 lines)
- CONTRIBUTING.md (85 lines)
- package-lock.json (5348 lines)
- package.json (64 lines)
- README.md (68 lines)
- SECURITY.md (27 lines)
- test-computer.ts (86 lines)
- test-debug.ts (64 lines)
- test-direct.ts (108 lines)
- test-full.ts (88 lines)
- test-run.ts (69 lines)
- test-simple.ts (76 lines)
- tsconfig.json (26 lines)
- development/Action-Test-Report.md (97 lines)
- development/AI-Agent-Workflow.md (98 lines)
- development/Architecture-Blueprint.md (92 lines)
- development/Improvement-Log.md (42 lines)
- development/Manual-Workflow.md (60 lines)
- development/Pipeline-Definition.md (123 lines)
- development/Project-Analysis.md (54 lines)
- development/System-Diagram.md (173 lines)
- development/Technical-Report.md (676 lines)
- development/Validation-Strategy.md (76 lines)
- src/index.ts (60 lines)
- test-output/script.js (15 lines)
- src/config/models.config.ts (98 lines)
- src/config/roles.config.ts (89 lines)
- src/mcp/index.ts (38 lines)
- src/mcp/server.ts (188 lines)
- src/mcp/session-store.ts (301 lines)
- src/mcp/transport-http.ts (92 lines)
- src/mcp/transport-stdio.ts (82 lines)
- src/mcp/types.ts (127 lines)
- src/memory/context-builder.ts (109 lines)
- src/memory/embedding.ts (76 lines)
- src/memory/retriever.ts (90 lines)
- src/memory/vector-store.ts (104 lines)
- src/pipeline/pipeline-engine.ts (217 lines)
- src/schemas/analyzer.schema.ts (46 lines)
- src/schemas/creator.schema.ts (41 lines)
- src/schemas/documenter.schema.ts (48 lines)
- src/schemas/inspector.schema.ts (35 lines)
- src/schemas/planner.schema.ts (25 lines)
- src/schemas/project.spec.ts (82 lines)
- src/schemas/tester.schema.ts (46 lines)
- src/orchestrator/controller.ts (213 lines)
- src/orchestrator/execution-engine.ts (135 lines)
- src/orchestrator/mc-orchestrator.ts (416 lines)
- src/orchestrator/retry-manager.ts (143 lines)
- src/orchestrator/role-router.ts (88 lines)
- src/orchestrator/state-manager.ts (179 lines)
- src/server/api-server.ts (300 lines)
- src/server/index.ts (37 lines)
- src/tools/browser.ts (181 lines)
- src/tools/filesystem.ts (219 lines)
- src/tools/git.ts (242 lines)
- src/tools/terminal.ts (128 lines)
- test-output/sessions/index.json (10 lines)
- test-output/sessions/sess_moqid95a_p9h8sm.json (42 lines)
- src/utils/logger.ts (100 lines)
- src/utils/robust-parser.ts (135 lines)
- src/utils/validator.ts (77 lines)
- src/roles/analyzer/executor.ts (124 lines)
- src/roles/analyzer/index.ts (2 lines)
- src/roles/creator/executor.ts (122 lines)
- src/roles/creator/index.ts (2 lines)
- src/roles/documenter/executor.ts (136 lines)
- src/roles/documenter/index.ts (2 lines)
- src/roles/inspector/executor.ts (121 lines)
- src/roles/inspector/index.ts (2 lines)
- src/roles/planner/executor.ts (116 lines)
- src/roles/planner/index.ts (3 lines)
- src/roles/planner/types.ts (62 lines)
- src/roles/tester/executor.ts (128 lines)
- src/roles/tester/index.ts (2 lines)

## 🔥 Largest Files

- package-lock.json (5348 lines)
- development/Technical-Report.md (676 lines)
- src/orchestrator/mc-orchestrator.ts (416 lines)
- src/server/api-server.ts (300 lines)
- src/mcp/session-store.ts (301 lines)
- development/System-Diagram.md (173 lines)
- src/orchestrator/controller.ts (213 lines)
- src/tools/git.ts (242 lines)
- development/Architecture-Blueprint.md (92 lines)
- src/pipeline/pipeline-engine.ts (217 lines)

---

## 📄 Source Code

### 📁 agentic-workflow.project-mcp.json

```json
{
  "project": {
    "name": "agentic-workflow",
    "scope": "project",
    "environment": "development"
  },
  "connection": {
    "strategy": "runtime-first",
    "preferredPortRange": [
      47000,
      47020
    ],
    "fallbackPorts": [
      47000,
      47001,
      47005,
      47010
    ],
    "retry": {
      "maxRetries": 5,
      "backoff": "exponential",
      "baseDelay": 200,
      "maxDelay": 3200
    },
    "timeout": 30000,
    "maxConcurrentRequests": 10,
    "healthCheck": {
      "enabled": true,
      "timeout": 5000,
      "retries": 3,
      "interval": 30000
    }
  },
  "agent": {
    "defaultAgent": "mcp-orchestrator",
    "autoRegister": true,
    "heartbeatInterval": 30000,
    "permissions": {
      "allowToolExecution": true
    },
    "behavior": {
      "autoOptimize": true,
      "allowSelfModification": false,
      "maxRetainedContexts": 100,
      "autoMemoryCleanup": true
    }
  },
  "behavior": {
    "ignore": [
      "node_modules/",
      ".git/",
      "logs/",
      "dist/",
      "build/",
      ".next/",
      "coverage/",
      "*.log"
    ],
    "askBefore": [
      "destructive_actions"
    ],
    "autoApprove": [
      "read_operations"
    ]
  },
  "features": {
    "multiAgent": true,
    "chat": true,
    "messaging": true,
    "feedback": true,
    "emulator": true,
    "memory": {
      "enabled": true,
      "optimization": true,
      "versioning": true
    },
    "tasks": {
      "concurrency": "atomic",
      "retry": true,
      "maxRetries": 3
    }
  },
  "security": {
    "inputSanitization": true,
    "agentIsolation": true,
    "idempotency": true
  },
  "logging": {
    "level": "minimal",
    "errorsOnly": true,
    "enabled": true
  },
  "rules": {
    "ignore": [
      "node_modules/",
      ".git/",
      "dist/",
      "build/",
      ".next/",
      "coverage/",
      "*.log"
    ],
    "protected": [
      "core/",
      "infrastructure/"
    ],
    "scanExtensions": [
      ".js",
      ".ts",
      ".jsx",
      ".tsx",
      ".json",
      ".md",
      ".yml",
      ".yaml"
    ]
  },
  "execution": {
    "parallelAgents": true,
    "maxAgents": 10,
    "agentTimeout": 60000
  },
  "setup": {
    "autoConfigure": true,
    "autoHeal": true,
    "maxSetupAttempts": 3,
    "requiredEnvVars": [
      "MCP_SCOPE",
      "MCP_PROJECT"
    ],
    "optionalEnvVars": [
      "MCP_AGENT",
      "NODE_ENV",
      "LOG_LEVEL"
    ]
  },
  "plugins": {
    "emulator": {
      "enabled": true,
      "autoDetect": true
    }
  },
  "policies": {}
}
```

### 📁 CHANGELOG.md

```md
# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial project structure

### Changed
- 

### Deprecated
- 

### Removed
- 

### Fixed
- 

### Security
-
```

### 📁 CODE_OF_CONDUCT.md

```md
# Contributor Covenant Code of Conduct

## Our Pledge

We as members, contributors, and leaders pledge to make participation in our community a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

We pledge to act and interact in ways that contribute to an open, welcoming, diverse, inclusive, and healthy community.

## Our Standards

Examples of behavior that contributes to a positive environment include:

- Demonstrating empathy and kindness toward other people
- Being respectful of differing opinions, experiences, and perspectives
- Giving and gracefully accepting constructive feedback
- Focusing on what is best for everyone in the community
- Showing empathy toward other community members

Examples of unacceptable behavior include:

- The use of sexualized language or imagery, and sexual attention or advances
- Trolling, insulting or derogatory comments, and personal or political attacks
- Public or private harassment
- Publishing others' private information without permission
- Other conduct that could reasonably be considered inappropriate in a professional setting

## Enforcement Responsibilities

Community leaders are responsible for clarifying and enforcing our standards of acceptable behavior and will take appropriate and fair corrective action in response to any behavior that they deem inappropriate, threatening, offensive, or harmful.

Community leaders have the right and responsibility to remove, edit, or reject comments, commits, code, wiki edits, issues, and other contributions that are not aligned to this Code of Conduct, and will communicate reasons for moderation decisions when appropriate.

## Scope

This Code of Conduct applies within all community spaces, and also applies when an individual is officially representing the community in public spaces.

## Enforcement

Instances of abusive, harassing, or otherwise unacceptable behavior may be reported to the community leaders responsible for enforcement at [contact@example.com](mailto:contact@example.com).

All complaints will be reviewed and investigated promptly and fairly.

All community leaders are obligated to respect the privacy and security of the reporter of any incident.

## Enforcement Guidelines

Community leaders will follow these guidelines in determining the consequences for any action they deem in violation of this Code of Conduct:

### 1. Correction

**Community Impact**: Use of inappropriate language or other behavior deemed unprofessional or unwelcome in the community.

**Consequence**: A private, written warning from community leaders, providing clarity around the nature of the violation and an explanation of why the behavior is inappropriate.

### 2. Warning

**Community Impact**: A violation through a single incident or series of actions.

**Consequence**: A warning with consequences for continued behavior. No interaction with the people involved for a specified period of time.

### 3. Temporary Ban

**Community Impact**: A serious violation of community standards, including sustained inappropriate behavior.

**Consequence**: A temporary ban from any sort of interaction or public communication with the community for a specified period of time.

### 4. Permanent Ban

**Community Impact**: Demonstrating a pattern of violation of community standards, or sustained inappropriate behavior.

**Consequence**: A permanent ban from any sort of public interaction within the community.

## Attribution

This Code of Conduct is adapted from the [Contributor Covenant](https://www.contributor-covenant.org), version 2.0, available at https://www.contributor-covenant.org/version/2/0/code_of_conduct.html.

---

For answers to common questions about this code of conduct, see the FAQ at https://www.contributor-covenant.org/faq.
```

### 📁 CONTRIBUTING.md

```md
# Contributing to Agentic Workflow

Thank you for your interest in contributing!

## Code of Conduct

Our community is dedicated to providing a harassment-free experience for everyone. We ask that you follow our [Code of Conduct](CODE_OF_CONDUCT.md) in all community spaces.

## How to Contribute

### Reporting Bugs

1. Check [existing issues](https://github.com/anomalyco/agentic-workflow/issues) to avoid duplicates
2. Use the [bug report template](.github/ISSUE_TEMPLATE/bug_report.md)
3. Include steps to reproduce, expected behavior, and actual behavior
4. Add relevant labels

### Suggesting Features

1. Check [existing feature requests](https://github.com/anomalyco/agentic-workflow/labels/enhancement)
2. Use the [feature request template](.github/ISSUE_TEMPLATE/feature_request.md)
3. Explain the problem your feature solves
4. Describe alternative solutions

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes following our coding standards
4. Add tests if applicable
5. Commit with descriptive messages: `git commit -m 'feat: add amazing feature'`
6. Push to your branch: `git push origin feature/amazing-feature`
7. Open a [Pull Request](.github/pull_request_template.md)

## Development Setup

```bash
# Clone the repository
git clone https://github.com/anomalyco/agentic-workflow.git
cd agentic-workflow

# Install dependencies
npm install

# Build the project
npm run build

# Run development mode
npm run dev
```

## Coding Standards

- Use TypeScript with strict mode
- Follow existing code patterns
- Add JSDoc comments for public APIs
- Run linting before committing: `npm run lint`
- Run type checking: `npm run typecheck`

## Commit Messages

We use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Tests
- `chore:` - Maintenance

## Review Process

1. All submissions require review
2. Address feedback promptly
3. Keep changes focused and atomic
4. Update documentation if needed

## Recognition

All contributors will be listed in our [README](README.md).

---

Thanks for contributing!
```

### 📁 package-lock.json

⚠️ Skipped (too large)

### 📁 package.json

```json
{
  "name": "agentic-workflow",
  "version": "1.0.0",
  "description": "Local-first AI agent orchestration system with multi-LLM role-based architecture",
  "type": "module",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "files": [
    "dist"
  ],
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsx src/index.ts",
    "dev:server": "tsx src/server/index.ts",
    "typecheck": "tsc --noEmit",
    "test": "node --experimental-vm-modules node_modules/jest/bin/jest.js",
    "lint": "eslint src/",
    "lint:fix": "eslint src/ --fix",
    "format": "prettier --write src/**/*.ts",
    "format:check": "prettier --check src/**/*.ts",
    "prepare": "npm run build",
    "release": "standard-version",
    "release:major": "standard-version --release-as major",
    "release:minor": "standard-version --release-as minor",
    "release:patch": "standard-version --release-as patch"
  },
  "keywords": [
    "ai",
    "agent",
    "orchestration",
    "ollama",
    "llm",
    "workflow",
    "automation"
  ],
  "author": "",
  "license": "MIT",
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.18.2",
    "zod": "^3.22.4"
  },
  "devDependencies": {
    "@types/cors": "2.8.19",
    "@types/express": "4.17.25",
    "@types/node": "^20.10.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "eslint": "^8.55.0",
    "prettier": "^3.1.0",
    "standard-version": "^9.3.2",
    "tsx": "^4.7.0",
    "typescript": "^5.3.3"
  },
  "engines": {
    "node": ">=18.0.0"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/anomalyco/agentic-workflow.git"
  }
}
```

### 📁 README.md

```md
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
```

### 📁 SECURITY.md

```md
# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.x     | ✅        |

## Reporting a Vulnerability

If you discover a security vulnerability within this project, please send an email to [security@example.com](mailto:security@example.com). All security vulnerabilities will be promptly addressed.

Please include the following:

1. Description of the vulnerability
2. Steps to reproduce the issue
3. Potential impact of the vulnerability
4. Your contact information

We aim to acknowledge vulnerabilities within 24 hours and provide a timeline for fixes.

## Security Best Practices

- Never commit secrets or API keys to the repository
- Use environment variables for sensitive configuration
- Keep dependencies updated
- Run security audits: `npm audit`
```

### 📁 test-computer.ts

```ts
import * as fs from 'fs/promises';
import * as path from 'path';

const MODEL = 'deepseek-coder:6.7b';

async function generate(prompt: string): Promise<string> {
  console.log(`\n🤖 Generating with ${MODEL}...`);
  
  const res = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      prompt,
      stream: false,
    }),
  });

  if (!res.ok) throw new Error(`Failed: ${res.status}`);
  
  const data = await res.json() as { response: string; total_duration: number };
  console.log(`✅ Done (${((data.total_duration || 0)/1000).toFixed(1)}s)`);
  return data.response;
}

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('🖥️  TEST: Computer Specs Website');
  console.log('='.repeat(60));

  const prompt = `Create a simple website about computer specs.
Requirements:
- Header with title "Computer Specs"
- Main section showing: CPU, RAM, Storage, Graphics
- Footer
Use HTML and CSS.

Output ONLY valid JSON (no other text):
{
  "files": [
    {"path": "index.html", "operation": "create", "content": "<!DOCTYPE html>..."},
    {"path": "styles.css", "operation": "create", "content": "body {...}"}
  ]
}`;

  try {
    const response = await generate(prompt);
    
    // Find JSON
    const match = response.match(/\{[\s\S]*\}/);
    if (!match) {
      console.log('\n⚠️ No JSON found');
      console.log(response.substring(0, 1000));
      return;
    }
    
    const json = JSON.parse(match[0]);
    console.log('\n📦 JSON parsed successfully');
    
    // Show what was generated
    console.log('\n📁 Files:', json.files?.map((f: any) => f.path).join(', '));
    
    // Save files
    const outDir = './test-output';
    for (const file of json.files || []) {
      if (file.operation === 'create' && file.content) {
        await fs.writeFile(path.join(outDir, file.path), file.content, 'utf-8');
        console.log(`✅ Saved: ${file.path}`);
      }
    }
    
    console.log('\n--- index.html ---');
    console.log(json.files?.find((f: any) => f.path === 'index.html')?.content || 'Not found');
    
    console.log('\n--- styles.css ---');
    console.log(json.files?.find((f: any) => f.path === 'styles.css')?.content || 'Not found');
    
    console.log('\n' + '='.repeat(60));
    console.log('✅ TEST COMPLETE');
    console.log('='.repeat(60));
  } catch (e) {
    console.error('\n❌ Error:', e);
  }
}

main();
```

### 📁 test-debug.ts

```ts
import * as fs from 'fs/promises';
import * as path from 'path';

const MODEL = 'deepseek-coder:6.7b';

async function generate(prompt: string): Promise<string> {
  console.log(`\n🤖 Generating...`);
  
  const res = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      prompt,
      stream: false,
    }),
  });

  if (!res.ok) throw new Error(`Failed: ${res.status}`);
  
  const data = await res.json() as { response: string; total_duration: number };
  console.log(`✅ Done (${((data.total_duration || 0)/1000).toFixed(1)}s)`);
  return data.response;
}

async function main() {
  const prompt = `Create a simple computer specs website with HTML, CSS, JavaScript.
Output ONLY valid JSON with this exact structure:
{"files":[{"path":"index.html","operation":"create","content":"<html>...</html>"}]}`;

  try {
    const response = await generate(prompt);
    
    // Find JSON more carefully
    const startIdx = response.indexOf('{');
    const lastIdx = response.lastIndexOf('}');
    
    if (startIdx >= 0 && lastIdx >= 0) {
      const jsonStr = response.substring(startIdx, lastIdx + 1);
      console.log('\n📦 JSON found, length:', jsonStr.length);
      
      const json = JSON.parse(jsonStr);
      console.log('Files:', json.files?.map((f: any) => f.path).join(', '));
      
      // Save files
      const outDir = './test-output';
      for (const file of json.files || []) {
        if (file.operation === 'create' && file.content) {
          await fs.writeFile(path.join(outDir, file.path), file.content, 'utf-8');
          console.log(`✅ Saved: ${file.path}`);
        }
      }
    } else {
      console.log('\n⚠️ No JSON found. Raw output:');
      console.log(response.substring(0, 2000));
    }
    
    console.log('\n✅ DONE');
  } catch (e) {
    console.error('\n❌ Error:', e);
  }
}

main();
```

### 📁 test-direct.ts

```ts
import { ExecutionEngine } from './dist/orchestrator/execution-engine.js';
import { Logger } from './dist/utils/logger.js';
import * as fs from 'fs/promises';
import * as path from 'path';

const logger = new Logger();

async function makeRequest(prompt: string, model: string) {
  console.log(`\n🤖 Calling ${model}...`);
  const startTime = Date.now();
  
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 120000);

  try {
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        prompt,
        stream: false,
        options: { temperature: 0.2, top_p: 0.9, top_k: 40 }
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json() as { response: string; context: number; total_duration: number; eval_count: number };
    const duration = data.total_duration || (Date.now() - startTime);
    
    console.log(`✅ Done in ${(duration/1000).toFixed(1)}s | Tokens: ${data.eval_count || 'N/A'}`);
    
    return data.response;
  } catch (e) {
    clearTimeout(timeoutId);
    throw e;
  }
}

async function extractJSON(text: string) {
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[0]);
    } catch {
      return null;
    }
  }
  return null;
}

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('🖥️  DIRECT TEST: Computer Website Generation');
  console.log('='.repeat(60));

  const task = `Create a simple computer website with HTML, CSS, and JavaScript. 
Include:
- A header with title "My Computer"
- A main content showing computer specs (CPU, RAM, Storage)
- A footer

Output ONLY valid JSON:
{"files": [{"path": "index.html", "operation": "create", "content": "..."}]}`;

  try {
    // Use Creator model directly
    const output = await makeRequest(task, 'deepseek-coder:6.7b');
    
    const json = await extractJSON(output);
    
    if (!json) {
      console.log('\n⚠️  Could not parse JSON, showing raw output:\n');
      console.log(output.substring(0, 2000));
      return;
    }
    
    console.log('\n📦 Parsed JSON:');
    console.log(JSON.stringify(json, null, 2).substring(0, 1000) + '...');
    
    // Save files
    const outDir = './test-output';
    
    if (json.files) {
      for (const file of json.files) {
        if (file.operation === 'create' && file.content) {
          const filePath = path.join(outDir, file.path);
          await fs.mkdir(path.dirname(filePath), { recursive: true });
          await fs.writeFile(filePath, file.content, 'utf-8');
          console.log(`\n✅ Wrote: ${file.path}`);
        }
      }
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('TEST COMPLETE');
    console.log('='.repeat(60));
    
  } catch (e) {
    console.error('\n❌ Error:', e);
  }
}

main();
```

### 📁 test-full.ts

```ts
import * as fs from 'fs/promises';
import * as path from 'path';

const MODEL = 'deepseek-coder:6.7b';

async function generate(prompt: string): Promise<{response: string, duration: number}> {
  console.log(`\n🤖 Generating with ${MODEL}...`);
  
  const startTime = Date.now();
  const res = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      prompt,
      stream: false,
    }),
  });

  if (!res.ok) throw new Error(`Failed: ${res.status}`);
  
  const data = await res.json() as { response: string; total_duration: number };
  const duration = ((data.total_duration || 0)/1000).toFixed(1);
  console.log(`✅ Done (${duration}s)`);
  return { response: data.response, duration: Number(duration) };
}

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('🖥️  FULL TEST: Computer Specs Website');
  console.log('='.repeat(60));

  const prompt = `Create a simple website about computer specs.
The website should have:
- Header with title "Computer Specs"  
- Main section showing specs in a nice layout: CPU, RAM, Storage, Graphics card
- Footer with copyright
- Include basic JavaScript to display the specs dynamically
Use HTML, CSS, and JavaScript.

Output ONLY valid JSON format:
{
  "files": [
    {"path": "index.html", "operation": "create", "content": "HTML code"},
    {"path": "styles.css", "operation": "create", "content": "CSS code"},
    {"path": "script.js", "operation": "create", "content": "JS code"}
  ]
}`;

  try {
    const { response, duration } = await generate(prompt);
    
    // Find JSON
    const match = response.match(/\{[\s\S]*\}/);
    if (!match) {
      console.log('\n⚠️ No JSON found');
      return;
    }
    
    const json = JSON.parse(match[0]);
    
    // Save files
    const outDir = './test-output';
    for (const file of json.files || []) {
      if (file.operation === 'create' && file.content) {
        await fs.writeFile(path.join(outDir, file.path), file.content, 'utf-8');
        console.log(`✅ Saved: ${file.path}`);
      }
    }
    
    console.log('\n--- index.html ---');
    console.log(json.files?.find((f: any) => f.path === 'index.html')?.content);
    
    console.log('\n--- styles.css ---');
    console.log(json.files?.find((f: any) => f.path === 'styles.css')?.content);
    
    console.log('\n--- script.js ---');
    console.log(json.files?.find((f: any) => f.path === 'script.js')?.content);
    
    console.log('\n' + '='.repeat(60));
    console.log(`✅ COMPLETE (${duration}s)`);
    console.log('='.repeat(60));
  } catch (e) {
    console.error('\n❌ Error:', e);
  }
}

main();
```

### 📁 test-run.ts

```ts
import { MCOrchestrator } from './dist/orchestrator/mc-orchestrator.js';
import { Logger } from './dist/utils/logger.js';
import * as fs from 'fs/promises';
import * as path from 'path';

const logger = new Logger();

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('🖥️  TEST: Creating a Computer Website');
  console.log('='.repeat(60) + '\n');

  const orchestrator = new MCOrchestrator({
    maxRetries: 3,
    timeout: 90000,
    ollamaUrl: 'http://localhost:11434',
    sessionStorageDir: './test-output/sessions',
  });

  await orchestrator.initialize();

  const task = 'Create a simple computer website with HTML, CSS, and JavaScript. Include a header with title, a main content section showing computer specs, and a footer.';

  console.log('📋 Task:', task);
  console.log('\n🚀 Starting pipeline...\n');

  try {
    const result = await orchestrator.run({ task });

    console.log('\n' + '='.repeat(60));
    console.log('✅ PIPELINE COMPLETED');
    console.log('='.repeat(60));
    console.log('\n📊 Results:');
    console.log('  Current Stage:', result.currentStage);
    console.log('  Completed:', result.completedStages.join(', ') || 'none');
    console.log('  Failed:', result.failedStages.join(', ') || 'none');

    const creatorOutput = result.context.creator as any;
    if (creatorOutput?.files) {
      console.log('\n📁 Generated Files:');
      for (const file of creatorOutput.files) {
        console.log(`  - ${file.path} (${file.operation})`);
      }
    }

    const outDir = './test-output';
    if (creatorOutput?.files) {
      for (const file of creatorOutput.files) {
        const filePath = path.join(outDir, file.path);
        await fs.mkdir(path.dirname(filePath), { recursive: true });
        if (file.content && file.operation === 'create') {
          await fs.writeFile(filePath, file.content, 'utf-8');
          console.log(`\n📝 Wrote: ${file.path}`);
        }
      }
    }

    console.log('\n' + '='.repeat(60));
    console.log('TEST COMPLETED SUCCESSFULLY');
    console.log('='.repeat(60) + '\n');

    process.exit(0);
  } catch (e) {
    console.error('\n❌ Pipeline failed:', e);
    process.exit(1);
  }
}

main();
```

### 📁 test-simple.ts

```ts
import * as fs from 'fs/promises';
import * as path from 'path';

const MODEL = 'deepseek-coder:6.7b';

async function generate(prompt: string): Promise<string> {
  console.log(`\n🤖 Generating with ${MODEL}...`);
  
  const res = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      prompt,
      stream: false,
    }),
  });

  if (!res.ok) throw new Error(`Failed: ${res.status}`);
  
  const data = await res.json() as { response: string; context: number; total_duration: number; eval_count: number };
  console.log(`✅ Done (${((data.total_duration || 0)/1000).toFixed(1)}s)`);
  return data.response;
}

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('🖥️  Computer Website Test');
  console.log('='.repeat(60));

  const prompt = `Generate a simple computer website.
Create HTML, CSS files.

Output ONLY valid JSON, no other text:
{"files": [{"path": "index.html", "operation": "create", "content": "<!DOCTYPE html>..."}]}`;

  try {
    const response = await generate(prompt);
    
    // Find JSON in response
    const match = response.match(/\{[\s\S]*\}/);
    if (!match) {
      console.log('\n⚠️ No JSON found:\n', response.substring(0, 500));
      return;
    }
    
    const json = JSON.parse(match[0]);
    console.log('\n📦 JSON parsed');
    
    // Save files
    const outDir = './test-output';
    await fs.mkdir(outDir, { recursive: true });
    
    for (const file of json.files || []) {
      if (file.operation === 'create' && file.content) {
        await fs.writeFile(path.join(outDir, file.path), file.content, 'utf-8');
        console.log(`✅ Saved: ${file.path}`);
      }
    }
    
    // Show output
    const htmlFile = json.files?.find((f: any) => f.path === 'index.html');
    if (htmlFile?.content) {
      console.log('\n📄 Generated index.html (first 500 chars):');
      console.log(htmlFile.content.substring(0, 500) + '...');
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('SUCCESS');
    console.log('='.repeat(60));
  } catch (e) {
    console.error('\n❌ Error:', e);
  }
}

main();
```

### 📁 tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "node",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "strict": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "allowSyntheticDefaultImports": true,
    "isolatedModules": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noImplicitReturns": false,
    "noFallthroughCasesInSwitch": false
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 📁 development/Action-Test-Report.md

```md
# Action Test Report

## Test Results

### Date: 2026-05-04

### System Health Check
- Ollama connection: ✅ Running
- Model availability: ✅ All models available
- File system access: ✅ Working
- Memory system: ✅ Working (empty context initially)

### Pipeline Test Results

| Stage | Status | Duration | Retries | Notes |
|-------|--------|----------|--------|-------|
| Planning | - | - | - | Retries due to JSON parsing |
| Analysis | - | - | - | Not tested in full pipeline |
| Development | ✅ | ~148s | 0 | ✅ Generated files |
| Testing | - | - | - | Not tested |
| Validation | - | - | - | Not tested |
| Documentation | - | - | - | Not tested |

### Model Execution Tests

| Model | Task | Status | Duration |
|-------|------|-------|---------|
| deepseek-coder:6.7b | Generate website | ✅ Success | ~148s |

### Generated Files (Computer Specs Website)

```
test-output/
├── index.html    # Main HTML with specs display
├── script.js   # JavaScript to populate specs
└── style.css  # Styles
```

### Sample Output

**index.html:**
```html
<!DOCTYPE html>
<html>
  <head>
    <title>Computer Specs</title>
    <style>
      body { font-family: Arial, sans-serif; }
      #specs { margin: 0 auto; width: 50%; }
    </style>
  </head>
  <body>
    <div id="specs">
      <h1>Computer Specifications</h1>
      <p>CPU: <span id="cpu"></span></p>
      <p>RAM: <span id="ram"></span></p>
      <p>Storage: <span id="storage"></span></p>
      <p>Graphics: <span id="graphics"></span></p>
    </div>
    <script src="script.js"></script>
  </body>
</html>
```

**script.js:**
```javascript
function getComputerSpecs() {
  const specs = {
    cpu: 'Intel Core i7-12700K',
    ram: '32GB DDR5',
    storage: '1TB NVMe SSD',
    graphics: 'NVIDIA RTX 4080'
  };
  
  document.getElementById('cpu').textContent = specs.cpu;
  document.getElementById('ram').textContent = specs.ram;
  document.getElementById('storage').textContent = specs.storage;
  document.getElementById('graphics').textContent = specs.graphics;
}

getComputerSpecs();
```

### Issues Detected
- Full pipeline has retry loops due to JSON parsing instability in model outputs
- Model sometimes includes Node.js require() in browser JS (should detect context)

### Logs
```
[INFO] MCOrchestrator initialized
[INFO] Executing role creator with model deepseek-coder:6.7b
[INFO] Retrieved 0 context entries
[INFO] Created session: sess_xyz
[✅] Generated 3 files successfully
```
[Pending test execution]
```
```

### 📁 development/AI-Agent-Workflow.md

```md
# AI Agent Workflow

## Automated Workflow Process

### Step 1: Input Processing
- Parse user input
- Extract requirements
- Identify intent
- Set constraints

### Step 2: Role Assignment
- Router maps intent → role
- Model assigned based on role
- Context loaded from state
- Memory retrieves relevant data

### Step 3: Execution Loop
- Execute role with input
- Validate output schema
- If invalid → retry with feedback
- If valid → update state

### Step 4: Pipeline Progression
- Complete actor → next stage
- Stages: Planning → Analysis → Development → Testing → Validation → Documentation
- Each stage has entry/exit conditions

### Step 5: Self-Healing
- Detect failure patterns
- Generate fix suggestions
- Retry with improvements
- Max 5 retries

### Step 6: Completion
- All stages complete
- Inspector final approval
- Documenter generates docs
- Results logged

## Agent Interactions

```
User Input
    │
    ▼
┌─────────────────────────────────────────┐
│           ORCHESTRATOR                  │
│  ┌─────────────────────────────────┐  │
│  │  Controller Loop                │  │
│  │  1. Get task                   │  │
│  │  2. Load context               │  │
│  │  3. Retrieve memory            │  │
│  │  4. Route role                 │  │
│  │  5. Execute                    │  │
│  │  6. Validate                   │  │
│  │  7. Update state               │  │
│  │  8. Check completion           │  │
│  └─────────────────────────────────┘  │
└─────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────┐
│           ROLES                         │
│  Planner ──▶ Analyzer ──▶ Creator     │
│     │           │           │           │
│     ▼           ▼           ▼          │
│  Tester ──▶ Inspector ──▶ Documenter  │
└─────────────────────────────────────────┘
```

## Role Prompts Format

Each role receives:
```json
{
  "system_prompt": "Role-specific instructions",
  "task": "Current task description",
  "context": "Previous roles output",
  "retrieved": "Memory context",
  "constraints": "System constraints"
}
```

## Output Format

All roles output JSON:
```json
{
  "role": "planner",
  "status": "success|failure",
  "output": { ... },
  "metadata": {
    "model": "llama3.1:8b",
    "tokens": 1234,
    "duration": 5000
  }
}
```
```

### 📁 development/Architecture-Blueprint.md

```md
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
```

### 📁 development/Improvement-Log.md

```md
# Improvement Log

## Version History

### v0.1.0 - Initial System
- Created architecture documentation
- Defined pipeline stages
- Implemented schema definitions
- Built orchestrator modules (in progress)

## Improvements

| Date | Issue | Fix | Priority |
|------|-------|-----|-----|----------|
| - | - | - | - |

## Technical Debt

| Item | Description | Effort | Status |
|------|-------------|--------|--------|
| Browser automation | Full MCP browser integration | Medium | Pending |
| Git integration | Limited git operations | Low | Pending |
| Vector store | LanceDB setup | Medium | Pending |

## Performance Metrics

| Metric | Target | Current |
|--------|--------|---------|
| Response time | < 10s | - |
| Memory usage | < 1GB | - |
| Retry success | > 90% | - |

## Feature Backlog

1. [ ] Add browser automation tool
2. [ ] Implement vector store with LanceDB
3. [ ] Add git tool support
4. [ ] Enhance memory chunking
5. [ ] Add more model options
6. [ ] Implement parallel execution
7. [ ] Add metrics collection
8. [ ] Create web UI
```

### 📁 development/Manual-Workflow.md

```md
# Manual Workflow

## Step-by-Step Process

### Phase 1: Planning
1. Analyze user input
2. Define project scope
3. Identify dependencies
4. Create task graph

### Phase 2: Analysis
1. Evaluate requirements
2. Check existing codebase
3. Determine tech stack
4. Define validation criteria

### Phase 3: Development
1. Generate code structure
2. Implement core functionality
3. Follow best practices
4. Include error handling

### Phase 4: Testing
1. Create test files
2. Run test suite
3. Capture test results
4. Log failures

### Phase 5: Validation
1. Inspector review
2. Architecture check
3. SSOT enforcement
4. Approval/rejection

### Phase 6: Documentation
1. Generate README
2. Document modules
3. Document APIs
4. Create changelog

## Manual Commands

```bash
# Start system
npm run start

# Run pipeline
npm run pipeline

# Run tests
npm run test

# Validate
npm run validate
```

## Intervention Points
- Inspector can override any decision
- Max manual intervention: 3 per session
- All changes logged to Action-Test-Report.md
```

### 📁 development/Pipeline-Definition.md

```md
# Pipeline Definition

## Pipeline Configuration

### Stage Definitions

```yaml
stages:
  - name: planning
    role: planner
    entry_conditions:
      - task_input: true
    exit_conditions:
      - task_graph: valid
    failure_rules:
      - no task graph generated
      - invalid task structure
    max_retries: 5

  - name: analysis
    role: analyzer
    entry_conditions:
      - task_graph: available
    exit_conditions:
      - requirements: valid
      - dependencies: resolved
      - tech_stack: defined
    failure_rules:
      - missing requirements
      - unresolved dependencies
    max_retries: 5

  - name: development
    role: creator
    entry_conditions:
      - requirements: valid
    exit_conditions:
      - code_generated: true
      - files_created: true
    failure_rules:
      - code generation failed
      - file creation failed
    max_retries: 5

  - name: testing
    role: tester
    entry_conditions:
      - code_generated: true
    exit_conditions:
      - tests_created: true
      - tests_passed: true
    failure_rules:
      - tests failed
      - test creation failed
    max_retries: 5

  - name: validation
    role: inspector
    entry_conditions:
      - tests_passed: true
    exit_conditions:
      - approval: granted
      - issues: resolved
    failure_rules:
      - approval denied
      - critical issues
    max_retries: 3

  - name: documentation
    role: documenter
    entry_conditions:
      - approval: granted
    exit_conditions:
      - docs_generated: true
    failure_rules: []
    max_retries: 3
```

## Pipeline Execution Rules

### Parallel Execution
- Analyzer can run in parallel with Planner (for independent tasks)
- Tester can run in parallel with Creator (when code is stable)

### Sequential Execution
- Inspector must run after Tester
- Documenter must run after Inspector approval

### Gate Conditions
- Each stage must meet exit conditions before proceeding
- Failed stages trigger retry loop
- Max 5 retries per stage

### Pipeline State
```yaml
state:
  current_stage: planning
  completed_stages: []
  failed_stages: []
  context: {}
  metadata:
    start_time: null
    end_time: null
    total_retries: 0
```

## Pipeline Commands

```bash
# Run full pipeline
npm run pipeline

# Run specific stage
npm run pipeline:planning
npm run pipeline:analysis
npm run pipeline:development
npm run pipeline:testing
npm run pipeline:validation
npm run pipeline:documentation

# Resume from stage
npm run pipeline:resume --stage=development
```
```

### 📁 development/Project-Analysis.md

```md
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
```

### 📁 development/System-Diagram.md

```md
# System Diagram

## Agent Workflow Flowchart

```mermaid
graph TD
    A[User Input] --> B[Controller]
    B --> C[State Manager<br/>Load/Create Context]
    C --> D[Memory System<br/>Retrieve Context]
    D --> E[Role Router<br/>Map to Model]
    E --> F{Model Available?}
    F -->|Yes| G[Execution Engine<br/>Run Role]
    F -->|No| H[Switch Model or Retry]
    H --> G
    G --> I[Schema Validation]
    I -->|Valid| J[State Manager<br/>Update Context]
    I -->|Invalid| K[Retry Manager]
    K --> L{Retry Count < 5?}
    L -->|Yes| M[Generate Feedback<br/>Fix Output]
    M --> G
    L -->|No| N[Log Failure<br/>Continue to Inspector]
    J --> O{Actor Complete?}
    O -->|No| P[Next Role]
    O -->|Yes| Q[Pipeline Engine<br/>Next Stage]
    P --> D
    Q --> R{Actor Pipeline Complete?}
    Q --> S[Inspector<br/>Final Validation]
    R -->|No| B
    R -->|Yes| T[Documenter<br/>Generate Docs]
    T --> U[Complete]
```

## Role Communication Protocol

```
┌────────────────────────────────────────────────────────────┐
│              ORCHESTRATOR (CONTROLLER)                      │
│                                                            │
│  ┌────────────────┐     ┌────────────────┐             │
│  │ Input: Task    │────▶│ Output: Action  │             │
│  └────────────────┘     └────────────────┘             │
│         │                      │                        │
│         ▼                      ▼                        │
│  ┌────────────────┐     ┌────────────────┐             │
│  │ State Context  │◀───▶│ Validation      │             │
│  └────────────────┘     └────────────────┘             │
│         │                      │                        │
│         ▼                      ▼                        │
│  ┌────────────────┐     ┌────────────────┐             │
│  │ Memory Retriever│     │ Retry Loop     │             │
│  └────────────────┘     └────────────────┘             │
└────────────────────────────────────────────────────────────┘
```

## Role Message Format

```json
{
  "role": "planner",
  "task": "Create a simple REST API project",
  "context": { ... },
  "retrieved_context": [ ... ],
  "constraints": { "max_retries": 5, "ssot": true },
  "output_schema": "task_graph"
}
```

## Retry Loop State Machine

```
       ┌──────────────┐
       │   START      │
       └──────┬───────┘
              │
              ▼
       ┌──────────────┐
       │  Execute     │────────┐
       └──────┬───────┘       │
              │              │
              ▼              │
       ┌──────────────┐     │
       │  Valid?      │──No───┤
       └──────┬───────┘       │
              │Yes            │
              ▼              │
       ┌──────────────┐     │
       │  Update State │     │
       └──────┬───────┘     4│
              │             │
              ▼             3│
       ┌──────────────┐  2   │
       │  Retry Count │ 1    │
       │  < 5?        │◀─────┘
       └──────┬───────┘
              │No
              ▼
       ┌──────────────┐
       │  Log Failure │
       │  Continue    │
       └──────────────┘
```

## Pipeline Stage Flow

```
┌─────────────────────────────────────────────────────────────┐
│  PLANNING ──▶ ANALYSIS ──▶ DEVELOPMENT ──▶ TESTING       │
│      │           │             │              │             │
│      ▼           ▼             ▼              ▼             │
│  Task Graph   Requirements   Code + Files   Test Results │
│      │           │             │              │             │
│      ▼           ▼             ▼              ▼             │
│  Entry ●●●●●● Exit      Entry ●●●●●● Exit  Entry ●●●●●● Exit
│         │                                              │
│         └──────────────▶ VALIDATION ──▶ DOCUMENTATION ─┘
│                              │               │
│                              ▼               ▼
│                         Inspector      README + Docs
│                              │               │
│                              ▼               │
│                         Entry ●●●●●● Exit  │
└─────────────────────────────────────────────────────────────┘
```

## Data Storage Architecture

```
/development/
├── Project-Analysis.md      [SSOT: Requirements]
├── Architecture-Blueprint.md [SSOT: Architecture]
├── System-Diagram.md       [SSOT: Flows]
├── Manual-Workflow.md      [SSOT: Manual Steps]
├── AI-Agent-Workflow.md   [SSOT: Agent Flow]
├── Pipeline-Definition.md [SSOT: Pipeline]
├── Validation-Strategy.md [SSOT: Validation]
├── Action-Test-Report.md  [Log: Actions + Results]
└── Improvement-Log.md    [Log: Improvements]

/src/
├── orchestrator/           [Controller + Support]
├── roles/                 [6 Role Modules]
├── schemas/                [6 Zod Schemas]
├── memory/                [Embedding + Vector]
├── tools/                 [Filesystem + Terminal]
├── pipeline/              [Pipeline Engine]
├── config/                [YAML + Config]
└── utils/                 [Logger + Validator]
```

## Memory System Flow

```
Query Input
    │
    ▼
┌─────────────────┐
│ Context Builder │
└────────┬────────┘
         │
         ▼
┌─────────────────┐     ┌─────────────────┐
│ Memory Retriever│────▶│ Vector Store    │
│ (semantic search│     │ (local storage) │
└────────┬────────┘     └─────────────────┘
         │
         ▼
┌─────────────────┐
│ Retrieved Context│
└─────────────────┘
    │
    ���
Role Execution
```
```

### 📁 development/Technical-Report.md

```md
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
```

### 📁 development/Validation-Strategy.md

```md
# Validation Strategy

## Validation Layers

### 1. Schema Validation
- All role outputs must conform to Zod schemas
- Invalid schemas trigger retry loop
- Schema validation runs before state update

### 2. Architecture Validation
- Check for monolithic patterns
- Enforce modular structure
- Verify role isolation

### 3. SSOT Validation
- Single Source of Truth for each artifact
- No duplicate implementations
- Version tracking

### 4. Security Validation
- No secrets in output
- No hardcoded credentials
- Safe file operations

## Validation Rules by Role

### Planner
- Task graph must have > 0 nodes
- Each task must have description
- Dependencies must be valid

### Analyzer
- Requirements must be complete
- Dependencies resolvable
- Tech stack defined

### Creator
- Files created on disk
- Code compiles
- No syntax errors

### Tester
- Test files created
- Tests executable
- Pass/fail results captured

### Inspector
- Must approve or reject
- Must provide reason
- Cannot approve with critical issues

### Documenter
- README created
- Module docs created
- API docs complete

## Validation Process

```
Input → Schema Check → Architecture Check → SSOT Check → Security Check
  │          │              │                  │            │
  ▼          ▼              ▼                  ▼            ▼
 Pass/Fail  Pass/Fail     Pass/Fail          Pass/Fail    Pass/Fail
    │          │              │                  │            │
    └──────────┴──────────────┴──────────────────┴────────────┘
                         │
                         ▼
                   Update State
```

## Validation Failure Actions

1. Schema invalid → Retry with specific errors
2. Architecture invalid → Reject, back to Planner
3. SSOT violation → Remove duplicates
4. Security issue → Block, require fix
```

### 📁 src/index.ts

```ts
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
export { PipelineEngine } from './pipeline/pipeline-engine.js';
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
export { StdioTransport } from './mcp/transport-stdio.js';
export { HTTPTransport } from './mcp/transport-http.js';

export async function main() {
  const { MCOrchestrator } = await import('./orchestrator/mc-orchestrator.js');
  const orchestrator = new MCOrchestrator({
    maxRetries: 5,
    timeout: 60000,
    ollamaUrl: 'http://localhost:11434',
    sessionStorageDir: './sessions',
  });

  await orchestrator.initialize();

  const input = process.argv.slice(2).join(' ') || 'Create a simple REST API project';
  
  console.log(`\n🚀 Starting orchestrator for: ${input}\n`);
  
  try {
    const result = await orchestrator.run({ task: input });
    console.log('\n✅ Pipeline completed successfully');
    console.log('Stages:', result.completedStages);
    return result;
  } catch (e) {
    console.error('\n❌ Pipeline failed:', e);
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
```

### 📁 test-output/script.js

```js
function getComputerSpecs() {
  const specs = {
    cpu: 'Intel Core i7-12700K',
    ram: '32GB DDR5',
    storage: '1TB NVMe SSD',
    graphics: 'NVIDIA RTX 4080'
  };
  
  document.getElementById('cpu').textContent = specs.cpu;
  document.getElementById('ram').textContent = specs.ram;
  document.getElementById('storage').textContent = specs.storage;
  document.getElementById('graphics').textContent = specs.graphics;
}

getComputerSpecs();
```

### 📁 src/config/models.config.ts

```ts
import { Role } from '../roles/planner/types.js';

export interface ModelConfig {
  name: string;
  size?: number;
  quantization?: string;
  temperature?: number;
  topP?: number;
  topK?: number;
  repeatPenalty?: number;
  contextWindow?: number;
}

export const MODELS: Record<Role, ModelConfig> = {
  planner: {
    name: 'llama3.1:8b',
    temperature: 0.1,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 8192,
  },
  analyzer: {
    name: 'qwen2.5-coder:7b',
    temperature: 0.1,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 8192,
  },
  creator: {
    name: 'deepseek-coder:6.7b',
    temperature: 0.2,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 16384,
  },
  tester: {
    name: 'qwen2.5-coder:3b',
    temperature: 0.1,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 4096,
  },
  inspector: {
    name: 'llama3.1:8b',
    temperature: 0.05,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 8192,
  },
  documenter: {
    name: 'qwen2.5-coder:7b',
    temperature: 0.2,
    topP: 0.9,
    topK: 40,
    repeatPenalty: 1.1,
    contextWindow: 8192,
  },
};

export const EMBEDDING_MODEL: ModelConfig = {
  name: 'nomic-embed-text',
  quantization: 'f16',
};

export const DEFAULT_TIMEOUTS: Record<Role, number> = {
  planner: 60000,
  analyzer: 60000,
  creator: 120000,
  tester: 60000,
  inspector: 60000,
  documenter: 60000,
};

export const MAX_TOKENS: Record<Role, number> = {
  planner: 4096,
  analyzer: 4096,
  creator: 8192,
  tester: 4096,
  inspector: 4096,
  documenter: 4096,
};

export function getModelConfig(role: Role): ModelConfig {
  return MODELS[role];
}

export function getModelForRole(role: Role): string {
  return MODELS[role].name;
}

export function getTimeoutForRole(role: Role): number {
  return DEFAULT_TIMEOUTS[role];
}
```

### 📁 src/config/roles.config.ts

```ts
import { Role, ROLE_CONFIGS } from '../roles/planner/types.js';

export interface RoleConfig {
  role: Role;
  model: string;
  temperature: number;
  maxTokens: number;
  timeout: number;
  priority: number;
}

export const ROLE_CONFIG_MAP: Record<Role, RoleConfig> = {
  planner: {
    role: 'planner',
    model: ROLE_CONFIGS.planner.model,
    temperature: ROLE_CONFIGS.planner.temperature,
    maxTokens: ROLE_CONFIGS.planner.maxTokens,
    timeout: ROLE_CONFIGS.planner.timeout,
    priority: 1,
  },
  analyzer: {
    role: 'analyzer',
    model: ROLE_CONFIGS.analyzer.model,
    temperature: ROLE_CONFIGS.analyzer.temperature,
    maxTokens: ROLE_CONFIGS.analyzer.maxTokens,
    timeout: ROLE_CONFIGS.analyzer.timeout,
    priority: 2,
  },
  creator: {
    role: 'creator',
    model: ROLE_CONFIGS.creator.model,
    temperature: ROLE_CONFIGS.creator.temperature,
    maxTokens: ROLE_CONFIGS.creator.maxTokens,
    timeout: ROLE_CONFIGS.creator.timeout,
    priority: 3,
  },
  tester: {
    role: 'tester',
    model: ROLE_CONFIGS.tester.model,
    temperature: ROLE_CONFIGS.tester.temperature,
    maxTokens: ROLE_CONFIGS.tester.maxTokens,
    timeout: ROLE_CONFIGS.tester.timeout,
    priority: 4,
  },
  inspector: {
    role: 'inspector',
    model: ROLE_CONFIGS.inspector.model,
    temperature: ROLE_CONFIGS.inspector.temperature,
    maxTokens: ROLE_CONFIGS.inspector.maxTokens,
    timeout: ROLE_CONFIGS.inspector.timeout,
    priority: 5,
  },
  documenter: {
    role: 'documenter',
    model: ROLE_CONFIGS.documenter.model,
    temperature: ROLE_CONFIGS.documenter.temperature,
    maxTokens: ROLE_CONFIGS.documenter.maxTokens,
    timeout: ROLE_CONFIGS.documenter.timeout,
    priority: 6,
  },
};

export function getRoleConfig(role: Role): RoleConfig {
  return ROLE_CONFIG_MAP[role];
}

export function getNextRole(currentRole: Role): Role | null {
  const next: Record<Role, Role | null> = {
    planner: 'analyzer',
    analyzer: 'creator',
    creator: 'tester',
    tester: 'inspector',
    inspector: 'documenter',
    documenter: null,
  };
  return next[currentRole];
}

export function getPreviousRole(currentRole: Role): Role | null {
  const prev: Record<Role, Role | null> = {
    planner: null,
    analyzer: 'planner',
    creator: 'analyzer',
    tester: 'creator',
    inspector: 'tester',
    documenter: 'inspector',
  };
  return prev[currentRole];
}
```

### 📁 src/mcp/index.ts

```ts
import { StdioTransport } from './transport-stdio.js';
import { SessionStore } from './session-store.js';

export * from './types.js';
export { MCPServer } from './server.js';
export { SessionStore } from './session-store.js';
export { StdioTransport } from './transport-stdio.js';
export type { Session, SessionMetadata, SessionContext } from './session-store.js';

export async function createMCPBridge(
  ollamaUrl: string = 'http://localhost:11434',
  sessionStorageDir: string = './sessions'
): Promise<{ transport: StdioTransport; orchestrator: unknown; sessionStore: SessionStore }> {
  const { MCOrchestrator } = await import('../orchestrator/mc-orchestrator.js');
  
  const sessionStore = new SessionStore({ storageDir: sessionStorageDir });
  await sessionStore.initialize();

  const orchestrator = new MCOrchestrator({
    ollamaUrl,
    sessionStorageDir,
  });

  await (orchestrator as any).initialize();

  const transport = new StdioTransport(async (message, sessionId) => {
    return (orchestrator as any).handleMCPMessage(message, sessionId);
  });

  return { transport, orchestrator, sessionStore };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  (async () => {
    const { transport } = await createMCPBridge();
    transport.start();
  })();
}
```

### 📁 src/mcp/server.ts

```ts
import { validateWithSchema } from '../utils/validator.js';
import {
  MCPRequestSchema,
  MCPResponseSchema,
  MCPNotificationSchema,
  MCPErrorSchema,
  type MCPRequest,
  type MCPResponse,
  type MCPNotification,
  type MCPTool,
  type MCPToolCallParams,
} from './types.js';
import { Logger } from '../utils/logger.js';

export interface MCPServerConfig {
  name: string;
  version: string;
  protocolVersion?: string;
}

export interface MCPToolHandler {
  (params: Record<string, unknown>, sessionId: string): Promise<{
    content: Array<{ type: string; text?: string }>;
    isError?: boolean;
  }>;
}

export class MCPServer {
  private config: MCPServerConfig;
  private tools: Map<string, MCPTool>;
  private handlers: Map<string, MCPToolHandler>;
  private logger: Logger;
  private initialized: boolean;
  private capabilities: {
    tools: boolean;
    resources?: boolean;
    prompts?: boolean;
  };

  constructor(config: MCPServerConfig) {
    this.config = config;
    this.tools = new Map();
    this.handlers = new Map();
    this.logger = new Logger();
    this.initialized = false;
    this.capabilities = { tools: true };
  }

  registerTool(tool: MCPTool, handler: MCPToolHandler): void {
    this.tools.set(tool.name, tool);
    this.handlers.set(tool.name, handler);
    this.logger.info(`Registered tool: ${tool.name}`);
  }

  async handleMessage(
    message: unknown,
    sessionId: string
  ): Promise<MCPResponse | MCPResponse[]> {
    try {
      if (this.isNotification(message)) {
        const notification = validateWithSchema(MCPNotificationSchema, message);
        await this.handleNotification(notification);
        return this.createResponse(message, undefined);
      }

      const request = validateWithSchema(MCPRequestSchema, message);
      return await this.handleRequest(request, sessionId);
    } catch (e) {
      this.logger.error(`Message handling error: ${e}`);
      return this.createErrorResponse(message, 'internalError', String(e));
    }
  }

  private isNotification(message: unknown): boolean {
    return typeof message === 'object' && message !== null && !('id' in message);
  }

  private async handleRequest(request: MCPRequest, sessionId: string): Promise<MCPResponse> {
    const method = request.method;

    switch (method) {
      case 'initialize':
        return this.handleInitialize(request);

      case 'tools/list':
        return this.handleToolsList(request);

      case 'tools/call':
        return await this.handleToolCall(request, sessionId);

      case 'ping':
        return this.createResponse(request, { pong: true });

      default:
        return this.createErrorResponse(request, 'methodNotFound', `Unknown method: ${method}`);
    }
  }

  private handleInitialize(request: MCPRequest): MCPResponse {
    this.initialized = true;
    return this.createResponse(request, {
      protocolVersion: this.config.protocolVersion || '2024-11-05',
      capabilities: this.capabilities,
      serverInfo: {
        name: this.config.name,
        version: this.config.version,
      },
    });
  }

  private handleToolsList(request: MCPRequest): MCPResponse {
    const tools = Array.from(this.tools.values());
    return this.createResponse(request, { tools });
  }

  private async handleToolCall(
    request: MCPRequest,
    sessionId: string
  ): Promise<MCPResponse> {
    const params = request.params as MCPToolCallParams | undefined;
    if (!params) {
      return this.createErrorResponse(request, 'invalidParams', 'Missing tool params');
    }

    const toolName = params.name;
    const handler = this.handlers.get(toolName);

    if (!handler) {
      return this.createErrorResponse(request, 'methodNotFound', `Unknown tool: ${toolName}`);
    }

    try {
      const result = await handler(params.arguments || {}, sessionId);
      return this.createResponse(request, result);
    } catch (e) {
      return this.createResponse(request, {
        content: [{ type: 'text', text: String(e) }],
        isError: true,
      });
    }
  }

  private async handleNotification(notification: MCPNotification): Promise<void> {
    const method = notification.method;

    if (method === 'initialized' || method === 'notifications/initialized') {
      this.logger.info('Client initialized');
    }
  }

  private createResponse(
    request: MCPRequest | unknown,
    result?: unknown
  ): MCPResponse {
    const id = typeof request === 'object' && request !== null
      ? (request as MCPRequest).id
      : undefined;

    return {
      jsonrpc: '2.0',
      id,
      result,
    };
  }

  private createErrorResponse(
    request: MCPRequest | unknown,
    code: string,
    message: string
  ): MCPResponse {
    const id = typeof request === 'object' && request !== null
      ? (request as MCPRequest).id
      : undefined;

    return {
      jsonrpc: '2.0',
      id,
      error: {
        code: code as never,
        message,
      },
    };
  }

  isReady(): boolean {
    return this.initialized;
  }
}
```

### 📁 src/mcp/session-store.ts

```ts
import * as fs from 'fs/promises';
import * as path from 'path';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export interface SessionContext {
  role: Role;
  output: unknown;
  timestamp: number;
}

export interface Session {
  id: string;
  task: string;
  createdAt: number;
  updatedAt: number;
  currentStage: string;
  completedStages: string[];
  failedStages: string[];
  context: Record<Role, SessionContext>;
  metadata: Record<string, unknown>;
  error?: string;
}

export interface SessionMetadata {
  id: string;
  task: string;
  currentStage: string;
  createdAt: number;
  updatedAt: number;
  status: 'active' | 'completed' | 'failed' | 'paused';
}

export interface SessionStoreOptions {
  storageDir?: string;
  maxSessions?: number;
}

export class SessionStore {
  private storageDir: string;
  private maxSessions: number;
  private logger: Logger;
  private sessions: Map<string, Session>;
  private metadataCache: SessionMetadata[];

  constructor(options: SessionStoreOptions = {}) {
    this.storageDir = options.storageDir || './sessions';
    this.maxSessions = options.maxSessions || 100;
    this.logger = new Logger();
    this.sessions = new Map();
    this.metadataCache = [];
  }

  async initialize(): Promise<void> {
    await fs.mkdir(this.storageDir, { recursive: true });
    await this.loadMetadata();
    this.logger.info(`Session store initialized at ${this.storageDir}`);
  }

  async createSession(task: string): Promise<Session> {
    const id = this.generateSessionId();
    const now = Date.now();

    const session: Session = {
      id,
      task,
      createdAt: now,
      updatedAt: now,
      currentStage: 'planning',
      completedStages: [],
      failedStages: [],
      context: {
        planner: { role: 'planner', output: null, timestamp: now },
        analyzer: { role: 'analyzer', output: null, timestamp: now },
        creator: { role: 'creator', output: null, timestamp: now },
        tester: { role: 'tester', output: null, timestamp: now },
        inspector: { role: 'inspector', output: null, timestamp: now },
        documenter: { role: 'documenter', output: null, timestamp: now },
      },
      metadata: {},
    };

    this.sessions.set(id, session);
    await this.saveSession(session);
    await this.updateMetadataCache(session);

    this.logger.info(`Created session: ${id}`);
    return session;
  }

  async getSession(id: string): Promise<Session | null> {
    if (this.sessions.has(id)) {
      return this.sessions.get(id)!;
    }

    const session = await this.loadSession(id);
    if (session) {
      this.sessions.set(id, session);
    }
    return session || null;
  }

  async updateSession(id: string, updates: Partial<Session>): Promise<Session | null> {
    const session = await this.getSession(id);
    if (!session) {
      return null;
    }

    const updated = {
      ...session,
      ...updates,
      updatedAt: Date.now(),
    };

    this.sessions.set(id, updated);
    await this.saveSession(updated);
    await this.updateMetadataCache(updated);

    return updated;
  }

  async addRoleOutput(
    sessionId: string,
    role: Role,
    output: unknown
  ): Promise<Session | null> {
    const session = await this.getSession(sessionId);
    if (!session) {
      return null;
    }

    const now = Date.now();
    session.context[role] = {
      role,
      output,
      timestamp: now,
    };
    session.updatedAt = now;

    this.sessions.set(sessionId, session);
    await this.saveSession(session);
    await this.updateMetadataCache(session);

    this.logger.info(`Added ${role} output to session: ${sessionId}`);
    return session;
  }

  async completeStage(
    sessionId: string,
    stage: string,
    failed: boolean = false
  ): Promise<Session | null> {
    const session = await this.getSession(sessionId);
    if (!session) {
      return null;
    }

    if (failed) {
      session.failedStages.push(stage);
    } else {
      session.completedStages.push(stage);
    }

    const stages = ['planning', 'analysis', 'development', 'testing', 'validation', 'documentation'];
    const stageIndex = stages.indexOf(stage);
    session.currentStage = stageIndex < stages.length - 1
      ? stages[stageIndex + 1]
      : 'complete';

    session.updatedAt = Date.now();

    await this.saveSession(session);
    await this.updateMetadataCache(session);

    return session;
  }

  async listSessions(): Promise<SessionMetadata[]> {
    return [...this.metadataCache];
  }

  async deleteSession(id: string): Promise<boolean> {
    const filePath = this.getSessionPath(id);
    try {
      await fs.unlink(filePath);
      this.sessions.delete(id);
      this.metadataCache = this.metadataCache.filter((m) => m.id !== id);
      this.logger.info(`Deleted session: ${id}`);
      return true;
    } catch {
      return false;
    }
  }

  async cleanup(): Promise<void> {
    if (this.metadataCache.length <= this.maxSessions) {
      return;
    }

    const toDelete = this.metadataCache
      .filter((m) => m.status === 'completed' || m.status === 'failed')
      .sort((a, b) => a.updatedAt - b.updatedAt)
      .slice(0, this.metadataCache.length - this.maxSessions);

    for (const meta of toDelete) {
      await this.deleteSession(meta.id);
    }

    this.logger.info(`Cleaned up ${toDelete.length} old sessions`);
  }

  private getSessionPath(id: string): string {
    return path.join(this.storageDir, `${id}.json`);
  }

  private async saveSession(session: Session): Promise<void> {
    const filePath = this.getSessionPath(session.id);
    await fs.writeFile(filePath, JSON.stringify(session, null, 2), 'utf-8');
  }

  private async loadSession(id: string): Promise<Session | null> {
    const filePath = this.getSessionPath(id);
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(content) as Session;
    } catch {
      return null;
    }
  }

  private async loadMetadata(): Promise<void> {
    try {
      const files = await fs.readdir(this.storageDir);
      const sessions: SessionMetadata[] = [];

      for (const file of files) {
        if (!file.endsWith('.json')) continue;
        const session = await this.loadSession(file.replace('.json', ''));
        if (session) {
          sessions.push({
            id: session.id,
            task: session.task,
            currentStage: session.currentStage,
            createdAt: session.createdAt,
            updatedAt: session.updatedAt,
            status: this.getSessionStatus(session),
          });
        }
      }

      sessions.sort((a, b) => b.updatedAt - a.updatedAt);
      this.metadataCache = sessions;
    } catch {
      this.metadataCache = [];
    }
  }

  private async updateMetadataCache(session: Session): Promise<void> {
    const metadata: SessionMetadata = {
      id: session.id,
      task: session.task,
      currentStage: session.currentStage,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      status: this.getSessionStatus(session),
    };

    const index = this.metadataCache.findIndex((m) => m.id === session.id);
    if (index >= 0) {
      this.metadataCache[index] = metadata;
    } else {
      this.metadataCache.push(metadata);
    }

    this.metadataCache.sort((a, b) => b.updatedAt - a.updatedAt);

    await this.saveMetadataCache();
  }

  private async saveMetadataCache(): Promise<void> {
    const metadataPath = path.join(this.storageDir, 'index.json');
    await fs.writeFile(
      metadataPath,
      JSON.stringify(this.metadataCache, null, 2),
      'utf-8'
    );
  }

  private getSessionStatus(session: Session): SessionMetadata['status'] {
    if (session.error) return 'failed';
    if (session.currentStage === 'complete') return 'completed';
    if (session.failedStages.length > 0) return 'paused';
    return 'active';
  }

  private generateSessionId(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return `sess_${timestamp}_${random}`;
  }
}
```

### 📁 src/mcp/transport-http.ts

```ts
import { createServer, type IncomingMessage, type ServerResponse } from 'http';
import { Logger } from '../utils/logger.js';
import type { MCPRequest } from './types.js';

export type MessageHandler = (message: unknown, sessionId: string) => Promise<unknown>;

export interface HTTPTransportOptions {
  port: number;
  host?: string;
}

export class HTTPTransport {
  private handler: MessageHandler;
  private logger: Logger;
  private server: ReturnType<typeof createServer> | null;
  private options: HTTPTransportOptions;

  constructor(handler: MessageHandler, options: HTTPTransportOptions) {
    this.handler = handler;
    this.logger = new Logger();
    this.server = null;
    this.options = options;
  }

  start(): Promise<void> {
    return new Promise((resolve) => {
      this.server = createServer(async (req: IncomingMessage, res: ServerResponse) => {
        if (req.method === 'POST' && req.url === '/mcp') {
          let body = '';
          req.on('data', (chunk) => { body += chunk; });
          req.on('end', async () => {
            try {
              const message = JSON.parse(body) as MCPRequest;
              const sessionId = this.extractSessionId(req);
              const response = await this.handler(message, sessionId);

              res.writeHead(200, {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
              });
              res.end(JSON.stringify(response));
            } catch (e) {
              res.writeHead(500, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({
                jsonrpc: '2.0',
                id: null,
                error: { code: 'internalError', message: String(e) },
              }));
            }
          });
        } else if (req.method === 'GET' && req.url === '/health') {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ status: 'ok' }));
        } else if (req.method === 'OPTIONS') {
          res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          });
          res.end();
        } else {
          res.writeHead(404);
          res.end();
        }
      });

      this.server.listen(this.options.port, this.options.host, () => {
        this.logger.info(`MCP HTTP Transport listening on port ${this.options.port}`);
        resolve();
      });
    });
  }

  stop(): Promise<void> {
    return new Promise((resolve) => {
      if (this.server) {
        this.server.close(() => {
          this.logger.info('MCP HTTP Transport stopped');
          resolve();
        });
      } else {
        resolve();
      }
    });
  }

  private extractSessionId(req: IncomingMessage): string {
    const url = req.url || '';
    const match = url.match(/session=([^/&]+)/);
    return match ? match[1] : '';
  }
}
```

### 📁 src/mcp/transport-stdio.ts

```ts
import * as readline from 'readline';
import { Logger } from '../utils/logger.js';
import type { MCPRequest } from './types.js';

export type MessageHandler = (message: unknown, sessionId: string) => Promise<unknown>;

export class StdioTransport {
  private handler: MessageHandler;
  private logger: Logger;
  private rl: readline.Interface;
  private sessionId: string;
  private requestBuffer: string;

  constructor(handler: MessageHandler) {
    this.handler = handler;
    this.logger = new Logger();
    this.sessionId = '';
    this.requestBuffer = '';

    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  start(): void {
    this.logger.info('MCP StdioTransport started');

    this.rl.on('line', async (line) => {
      const input = line.trim();
      if (!input) {
        return;
      }

      try {
        const message = JSON.parse(input);
        const response = await this.handler(message, this.sessionId);

        if (response) {
          console.log(JSON.stringify(response));
        }
      } catch (e) {
        const errorResponse = {
          jsonrpc: '2.0',
          id: null,
          error: {
            code: 'parseError',
            message: String(e),
          },
        };
        console.log(JSON.stringify(errorResponse));
      }
    });

    process.stdin.on('data', (chunk) => {
      this.requestBuffer += chunk.toString();

      while (this.requestBuffer.includes('\n')) {
        const newlineIndex = this.requestBuffer.indexOf('\n');
        const line = this.requestBuffer.substring(0, newlineIndex);
        this.requestBuffer = this.requestBuffer.substring(newlineIndex + 1);

        if (line.trim()) {
          this.rl.emit('line', line);
        }
      }
    });
  }

  stop(): void {
    this.rl.close();
    this.logger.info('MCP StdioTransport stopped');
  }

  setSession(sessionId: string): void {
    this.sessionId = sessionId;
  }

  getSession(): string {
    return this.sessionId;
  }
}
```

### 📁 src/mcp/types.ts

```ts
import { z } from 'zod';

export const MCPErrorCodeSchema = z.enum([
  'parseError',
  'invalidRequest',
  'methodNotFound',
  'invalidParams',
  'internalError',
]);

export type MCPErrorCode = z.infer<typeof MCPErrorCodeSchema>;

export const MCPErrorSchema = z.object({
  code: MCPErrorCodeSchema,
  message: z.string(),
  data: z.unknown().optional(),
});

export type MCPError = z.infer<typeof MCPErrorSchema>;

export const MCPRequestSchema = z.object({
  jsonrpc: z.literal('2.0'),
  id: z.union([z.string(), z.number(), z.null()]),
  method: z.string(),
  params: z.record(z.unknown()).optional(),
});

export type MCPRequest = z.infer<typeof MCPRequestSchema>;

export const MCPResponseSchema = z.object({
  jsonrpc: z.literal('2.0'),
  id: z.union([z.string(), z.number(), z.null()]),
  result: z.unknown().optional(),
  error: MCPErrorSchema.optional(),
});

export type MCPResponse = z.infer<typeof MCPResponseSchema>;

export const MCPNotificationSchema = z.object({
  jsonrpc: z.literal('2.0'),
  method: z.string(),
  params: z.record(z.unknown()).optional(),
});

export type MCPNotification = z.infer<typeof MCPNotificationSchema>;

export const MCPInitializeParamsSchema = z.object({
  protocolVersion: z.string().optional(),
  capabilities: z.object({
    tools: z.boolean().optional(),
    resources: z.boolean().optional(),
    prompts: z.boolean().optional(),
  }).optional(),
  clientInfo: z.object({
    name: z.string(),
    version: z.string(),
  }).optional(),
});

export type MCPInitializeParams = z.infer<typeof MCPInitializeParamsSchema>;

export const MCPInitializedResultSchema = z.object({
  protocolVersion: z.string(),
  capabilities: z.object({
    tools: z.boolean(),
    resources: z.boolean().optional(),
    prompts: z.boolean().optional(),
  }),
  serverInfo: z.object({
    name: z.string(),
    version: z.string(),
  }),
});

export type MCPInitializedResult = z.infer<typeof MCPInitializedResultSchema>;

export const MCPToolSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  inputSchema: z.object({
    type: z.literal('object'),
    properties: z.record(z.unknown()).optional(),
    required: z.array(z.string()).optional(),
  }),
});

export type MCPTool = z.infer<typeof MCPToolSchema>;

export const MCPToolsListSchema = z.object({
  tools: z.array(MCPToolSchema),
});

export type MCPToolsList = z.infer<typeof MCPToolsListSchema>;

export const MCPToolCallParamsSchema = z.object({
  name: z.string(),
  arguments: z.record(z.unknown()).optional(),
});

export type MCPToolCallParams = z.infer<typeof MCPToolCallParamsSchema>;

export const MCPToolCallResultSchema = z.object({
  content: z.array(z.object({
    type: z.enum(['text', 'image', 'audio']),
    text: z.string().optional(),
    data: z.string().optional(),
    mimeType: z.string().optional(),
  })),
  isError: z.boolean().optional(),
});

export type MCPToolCallResult = z.infer<typeof MCPToolCallResultSchema>;

export interface MCPEvent {
  method: string;
  params?: Record<string, unknown>;
}

export interface MCPMessageHandler {
  (message: MCPRequest | MCPNotification): Promise<MCPResponse | void>;
}

export interface MCPConnection {
  send(message: MCPResponse): void;
  onMessage(handler: MCPMessageHandler): void;
  close(): void;
}
```

### 📁 src/memory/context-builder.ts

```ts
import { MemoryRetriever, type RetrievedContext } from './retriever.js';
import { Logger } from '../utils/logger.js';

export interface ContextBuildOptions {
  maxTokens?: number;
  includeMetadata?: boolean;
}

export interface BuildContextResult {
  context: string;
  sources: RetrievedContext[];
  tokenCount: number;
}

export class ContextBuilder {
  private retriever: MemoryRetriever;
  private logger: Logger;
  private averageTokensPerWord: number;

  constructor() {
    this.retriever = new MemoryRetriever();
    this.logger = new Logger();
    this.averageTokensPerWord = 1.33;
  }

  async buildContext(
    query: string,
    taskContext: Record<string, unknown>,
    options: ContextBuildOptions = {}
  ): Promise<BuildContextResult> {
    const topK = options.maxTokens ? Math.ceil(options.maxTokens / 50) : 5;
    
    this.logger.info(`Building context for query: ${query}`);

    const retrievedContexts = await this.retriever.retrieve(query, topK);

    const taskContextStr = this.serializeTaskContext(taskContext);
    const combinedContext = [...retrievedContexts, taskContextStr];

    const context = combinedContext.join('\n\n---\n\n');
    const tokenCount = this.estimateTokens(context);

    this.logger.info(`Built context with ~${tokenCount} tokens`);

    return {
      context,
      sources: retrievedContexts.map((text, i) => ({
        text,
        score: 1 - i * 0.1,
        metadata: { index: i },
      })),
      tokenCount,
    };
  }

  async addProjectContext(
    projectFiles: Array<{ path: string; content: string }>
  ): Promise<void> {
    this.logger.info(`Adding ${projectFiles.length} project files to context`);

    for (const file of projectFiles) {
      const context = `File: ${file.path}\n${file.content}`;
      await this.retriever.addContext(context, { type: 'project_file', path: file.path });
    }
  }

  async addDocumentationContext(
    docs: Array<{ title: string; content: string }>
  ): Promise<void> {
    this.logger.info(`Adding ${docs.length} documentation entries to context`);

    for (const doc of docs) {
      await this.retriever.addContext(doc.content, { type: 'documentation', title: doc.title });
    }
  }

  async addErrorContext(
    error: string,
    resolution: string
  ): Promise<void> {
    const context = `Error: ${error}\nResolution: ${resolution}`;
    await this.retriever.addContext(context, { type: 'error_resolution' });
  }

  clear(): Promise<void> {
    return this.retriever.clear();
  }

  size(): number {
    return this.retriever.size();
  }

  private serializeTaskContext(context: Record<string, unknown>): string {
    const lines: string[] = ['Task Context:'];
    
    for (const [key, value] of Object.entries(context)) {
      if (value !== null && value !== undefined) {
        lines.push(`  ${key}: ${JSON.stringify(value)}`);
      }
    }
    
    return lines.join('\n');
  }

  private estimateTokens(text: string): number {
    const wordCount = text.split(/\s+/).length;
    return Math.ceil(wordCount * this.averageTokensPerWord);
  }
}
```

### 📁 src/memory/embedding.ts

```ts
import { Logger } from '../utils/logger.js';

export interface EmbeddingOptions {
  model?: string;
  normalize?: boolean;
}

export class EmbeddingService {
  private ollamaUrl: string;
  private logger: Logger;
  private defaultModel: string;

  constructor(ollamaUrl: string = 'http://localhost:11434') {
    this.ollamaUrl = ollamaUrl;
    this.logger = new Logger();
    this.defaultModel = 'nomic-embed-text';
  }

  async generateEmbedding(text: string, options: EmbeddingOptions = {}): Promise<number[]> {
    const model = options.model || this.defaultModel;
    
    this.logger.debug(`Generating embedding with ${model}`);

    try {
      const response = await fetch(`${this.ollamaUrl}/api/embeddings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt: text,
        }),
      });

      if (!response.ok) {
        throw new Error(`Embedding request failed: ${response.status}`);
      }

      const data = await response.json() as { embedding: number[] };
      return data.embedding;
    } catch (e) {
      this.logger.error(`Embedding generation failed: ${e}`);
      throw e;
    }
  }

  async generateBatchEmbeddings(texts: string[], options: EmbeddingOptions = {}): Promise<number[][]> {
    const embeddings: number[][] = [];
    
    for (const text of texts) {
      const embedding = await this.generateEmbedding(text, options);
      embeddings.push(embedding);
    }
    
    return embeddings;
  }

  async generateSparseEmbedding(text: string): Promise<{ index: number; score: number }[]> {
    const words = text.toLowerCase().split(/\s+/);
    const wordCounts = new Map<string, number>();
    
    for (const word of words) {
      const count = wordCounts.get(word) || 0;
      wordCounts.set(word, count + 1);
    }
    
    const sparse: { index: number; score: number }[] = [];
    let idx = 0;
    for (const [word, count] of wordCounts.entries()) {
      if (word.length > 2) {
        sparse.push({ index: idx++, score: count });
      }
    }
    
    return sparse;
  }
}
```

### 📁 src/memory/retriever.ts

```ts
import { VectorStore, type VectorEntry } from './vector-store.js';
import { EmbeddingService } from './embedding.js';
import { Logger } from '../utils/logger.js';

export interface RetrieveOptions {
  topK?: number;
  minScore?: number;
  filters?: Record<string, unknown>;
}

export interface RetrievedContext {
  text: string;
  score: number;
  metadata: Record<string, unknown>;
}

export class MemoryRetriever {
  private vectorStore: VectorStore;
  private embeddingService: EmbeddingService;
  private logger: Logger;

  constructor() {
    this.vectorStore = new VectorStore();
    this.embeddingService = new EmbeddingService();
    this.logger = new Logger();
  }

  async retrieve(query: string, topK: number = 5): Promise<string[]> {
    this.logger.info(`Retrieving context for query: ${query}`);

    try {
      const queryEmbedding = await this.embeddingService.generateEmbedding(query);
      const results = await this.vectorStore.search(queryEmbedding, topK);

      const contexts = results.map((entry) => entry.text);
      this.logger.info(`Retrieved ${contexts.length} context entries`);
      return contexts;
    } catch (e) {
      this.logger.warn(`Retrieval failed: ${e}, returning empty context`);
      return [];
    }
  }

  async addContext(
    text: string,
    metadata: Record<string, unknown> = {}
  ): Promise<void> {
    try {
      const embedding = await this.embeddingService.generateEmbedding(text);
      const id = this.generateId();
      
      const entry: VectorEntry = {
        id,
        embedding,
        text,
        metadata,
      };
      
      await this.vectorStore.add(entry);
      this.logger.info(`Added context to memory: ${id}`);
    } catch (e) {
      this.logger.error(`Failed to add context: ${e}`);
      throw e;
    }
  }

  async addContexts(
    entries: Array<{ text: string; metadata?: Record<string, unknown> }>
  ): Promise<void> {
    for (const entry of entries) {
      await this.addContext(entry.text, entry.metadata);
    }
  }

  async deleteContext(id: string): Promise<boolean> {
    return this.vectorStore.delete(id);
  }

  clear(): Promise<void> {
    return this.vectorStore.clear();
  }

  size(): number {
    return this.vectorStore.size();
  }

  private generateId(): string {
    return `ctx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
```

### 📁 src/memory/vector-store.ts

```ts
import { Logger } from '../utils/logger.js';

export interface VectorEntry {
  id: string;
  embedding: number[];
  text: string;
  metadata: Record<string, unknown>;
}

export interface VectorStoreOptions {
  dimension?: number;
  metric?: 'cosine' | 'euclidean' | 'dot';
}

export class VectorStore {
  private entries: Map<string, VectorEntry>;
  private logger: Logger;
  private options: VectorStoreOptions;

  constructor(options: VectorStoreOptions = {}) {
    this.entries = new Map();
    this.logger = new Logger();
    this.options = {
      dimension: options.dimension || 768,
      metric: options.metric || 'cosine',
    };
  }

  async add(entry: VectorEntry): Promise<void> {
    this.entries.set(entry.id, entry);
    this.logger.debug(`Added vector entry: ${entry.id}`);
  }

  async addBatch(entries: VectorEntry[]): Promise<void> {
    for (const entry of entries) {
      await this.add(entry);
    }
    this.logger.info(`Added ${entries.length} vector entries`);
  }

  async search(queryEmbedding: number[], topK: number = 10): Promise<VectorEntry[]> {
    const scores: { id: string; score: number; entry: VectorEntry }[] = [];

    for (const [id, entry] of this.entries.entries()) {
      const score = this.calculateSimilarity(queryEmbedding, entry.embedding);
      scores.push({ id, score, entry });
    }

    scores.sort((a, b) => b.score - a.score);
    return scores.slice(0, topK).map((s) => s.entry);
  }

  async delete(id: string): Promise<boolean> {
    const deleted = this.entries.delete(id);
    if (deleted) {
      this.logger.debug(`Deleted vector entry: ${id}`);
    }
    return deleted;
  }

  async get(id: string): Promise<VectorEntry | undefined> {
    return this.entries.get(id);
  }

  async getAll(): Promise<VectorEntry[]> {
    return Array.from(this.entries.values());
  }

  async clear(): Promise<void> {
    this.entries.clear();
    this.logger.info('Cleared vector store');
  }

  size(): number {
    return this.entries.size;
  }

  private calculateSimilarity(a: number[], b: number[]): number {
    if (this.options.metric === 'cosine') {
      return this.cosineSimilarity(a, b);
    } else if (this.options.metric === 'euclidean') {
      return 1 / (1 + this.euclideanDistance(a, b));
    } else {
      return this.dotProduct(a, b);
    }
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
    const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
    const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
    
    if (magA === 0 || magB === 0) return 0;
    return dotProduct / (magA * magB);
  }

  private euclideanDistance(a: number[], b: number[]): number {
    return Math.sqrt(a.reduce((sum, val, i) => sum + Math.pow(val - b[i], 2), 0));
  }

  private dotProduct(a: number[], b: number[]): number {
    return a.reduce((sum, val, i) => sum + val * b[i], 0);
  }
}
```

### 📁 src/pipeline/pipeline-engine.ts

```ts
import { readFileSync } from 'fs';
import { Logger } from '../utils/logger.js';
import { Role } from '../roles/planner/types.js';

export interface PipelineStage {
  name: string;
  role: Role;
  entryConditions: string[];
  exitConditions: string[];
  failureRules: string[];
  maxRetries: number;
}

export interface PipelineConfig {
  stages: PipelineStage[];
  parallelExecution: boolean;
  continueOnFailure: boolean;
}

export interface PipelineState {
  currentStageIndex: number;
  completedStages: string[];
  failedStages: string[];
  data: Record<string, unknown>;
}

const DEFAULT_PIPELINE: PipelineConfig = {
  stages: [
    {
      name: 'planning',
      role: 'planner',
      entryConditions: ['task_input: true'],
      exitConditions: ['task_graph: valid'],
      failureRules: ['no task graph generated', 'invalid task structure'],
      maxRetries: 5,
    },
    {
      name: 'analysis',
      role: 'analyzer',
      entryConditions: ['task_graph: available'],
      exitConditions: ['requirements: valid', 'dependencies: resolved', 'tech_stack: defined'],
      failureRules: ['missing requirements', 'unresolved dependencies'],
      maxRetries: 5,
    },
    {
      name: 'development',
      role: 'creator',
      entryConditions: ['requirements: valid'],
      exitConditions: ['code_generated: true', 'files_created: true'],
      failureRules: ['code generation failed', 'file creation failed'],
      maxRetries: 5,
    },
    {
      name: 'testing',
      role: 'tester',
      entryConditions: ['code_generated: true'],
      exitConditions: ['tests_created: true', 'tests_executable: true'],
      failureRules: ['tests creation failed', 'test execution failed'],
      maxRetries: 5,
    },
    {
      name: 'validation',
      role: 'inspector',
      entryConditions: ['tests_passed: true'],
      exitConditions: ['approval: granted', 'issues: resolved'],
      failureRules: ['approval denied', 'critical issues'],
      maxRetries: 3,
    },
    {
      name: 'documentation',
      role: 'documenter',
      entryConditions: ['approval: granted'],
      exitConditions: ['docs_generated: true'],
      failureRules: [],
      maxRetries: 3,
    },
  ],
  parallelExecution: false,
  continueOnFailure: false,
};

export class PipelineEngine {
  private config: PipelineConfig;
  private logger: Logger;
  private state: PipelineState;

  constructor(configPath?: string) {
    this.logger = new Logger();

    if (configPath) {
      this.config = this.loadConfig(configPath);
    } else {
      this.config = DEFAULT_PIPELINE;
    }

    this.state = {
      currentStageIndex: 0,
      completedStages: [],
      failedStages: [],
      data: {},
    };
  }

  private loadConfig(configPath: string): PipelineConfig {
    try {
      const content = readFileSync(configPath, 'utf-8');
      const parsed = JSON.parse(content);
      return parsed as PipelineConfig;
    } catch (e) {
      this.logger.warn(`Failed to load config, using default: ${e}`);
      return DEFAULT_PIPELINE;
    }
  }

  async execute(
    stageName: string,
    executeRole: (role: Role, context: Record<string, unknown>) => Promise<unknown>
  ): Promise<{ success: boolean; data: unknown; error?: string }> {
    const stage = this.config.stages.find((s) => s.name === stageName);
    if (!stage) {
      throw new Error(`Unknown stage: ${stageName}`);
    }

    this.logger.info(`Executing stage: ${stageName}`);

    for (let attempt = 1; attempt <= stage.maxRetries; attempt++) {
      try {
        const result = await executeRole(stage.role, this.state.data);

        if (this.validateExitConditions(stage, result)) {
          this.state.data[stageName] = result;
          this.state.completedStages.push(stageName);
          this.state.currentStageIndex++;
          this.logger.info(`Stage ${stageName} completed successfully`);
          return { success: true, data: result };
        }
      } catch (e) {
        const error = e instanceof Error ? e.message : String(e);
        if (stage.failureRules.some((rule) => error.toLowerCase().includes(rule.toLowerCase()))) {
          this.logger.error(`Stage ${stageName} failed: ${error}`);
          this.state.failedStages.push(stageName);
          return { success: false, data: null, error };
        }
      }
    }

    const error = `Max retries (${stage.maxRetries}) reached for stage ${stageName}`;
    this.logger.error(error);
    this.state.failedStages.push(stageName);
    return { success: false, data: null, error };
  }

  async executeFullPipeline(
    executeRole: (role: Role, context: Record<string, unknown>) => Promise<unknown>
  ): Promise<{ success: boolean; stages: PipelineState['completedStages']; failed: PipelineState['failedStages'] }> {
    this.logger.info('Starting full pipeline execution');

    for (const stage of this.config.stages) {
      const result = await this.execute(stage.name, executeRole);

      if (!result.success) {
        if (!this.config.continueOnFailure) {
          this.logger.error(`Pipeline halted at stage ${stage.name}`);
          return {
            success: false,
            stages: this.state.completedStages,
            failed: this.state.failedStages,
          };
        }
      }
    }

    this.logger.info('Full pipeline completed');
    return {
      success: true,
      stages: this.state.completedStages,
      failed: this.state.failedStages,
    };
  }

  getPipeline(): PipelineConfig {
    return this.config;
  }

  getStages(): PipelineStage[] {
    return this.config.stages;
  }

  getCurrentStage(): PipelineStage | null {
    return this.config.stages[this.state.currentStageIndex] || null;
  }

  getState(): PipelineState {
    return { ...this.state };
  }

  reset(): void {
    this.state = {
      currentStageIndex: 0,
      completedStages: [],
      failedStages: [],
      data: {},
    };
    this.logger.info('Pipeline state reset');
  }

  private validateExitConditions(stage: PipelineStage, result: unknown): boolean {
    const resultStr = JSON.stringify(result);
    return stage.exitConditions.every((condition) => {
      const [key, value] = condition.split(': ');
      if (!value) return true;
      return resultStr.includes(value);
    });
  }
}

export const pipelineEngine = new PipelineEngine();
```

### 📁 src/schemas/analyzer.schema.ts

```ts
import { z } from 'zod';

export const DependencySchema = z.object({
  name: z.string(),
  version: z.string(),
  resolved: z.boolean().optional().default(false),
  source: z.enum(['npm', 'yarn', 'pnpm', 'local', 'builtin']).optional().default('npm'),
  url: z.string().url().optional(),
});

export const TechStackSchema = z.object({
  language: z.string(),
  framework: z.string().optional(),
  runtime: z.string().optional(),
  packageManager: z.enum(['npm', 'yarn', 'pnpm']).optional().default('npm'),
  testing: z.string().optional(),
  database: z.string().optional(),
});

export const RequirementSchema = z.object({
  id: z.string().uuid().optional(),
  description: z.string().min(1),
  type: z.enum(['feature', 'fix', 'enhancement', 'refactor']),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  status: z.enum(['pending', 'analyzed', 'implemented', 'verified']).optional().default('pending'),
  tasks: z.array(z.string()).optional().default([]),
  validation: z.string().optional(),
});

export const AnalyzerOutputSchema = z.object({
  requirements: z.array(RequirementSchema).min(1),
  dependencies: z.array(DependencySchema).optional().default([]),
  techStack: TechStackSchema,
  constraints: z.array(z.string()).optional().default([]),
  estimatedComplexity: z.enum(['low', 'medium', 'high']).optional().default('medium'),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type AnalyzerOutput = z.infer<typeof AnalyzerOutputSchema>;
export type Requirement = z.infer<typeof RequirementSchema>;
export type Dependency = z.infer<typeof DependencySchema>;
export type TechStack = z.infer<typeof TechStackSchema>;
```

### 📁 src/schemas/creator.schema.ts

```ts
import { z } from 'zod';

export const FileChangeSchema = z.object({
  path: z.string(),
  operation: z.enum(['create', 'update', 'delete']),
  content: z.string().optional(),
  description: z.string().optional(),
});

export const ImportSchema = z.object({
  name: z.string(),
  source: z.string(),
  defaultImport: z.boolean().optional().default(false),
  namedImports: z.array(z.string()).optional().default([]),
});

export const CodeSnippetSchema = z.object({
  language: z.string(),
  framework: z.string().optional(),
  code: z.string(),
  description: z.string().optional(),
});

export const CreatorOutputSchema = z.object({
  files: z.array(FileChangeSchema),
  imports: z.array(ImportSchema).optional().default([]),
  codeSnippets: z.array(CodeSnippetSchema).optional().default([]),
  compilationStatus: z.enum(['success', 'failed', 'pending']).optional().default('pending'),
  errors: z.array(z.string()).optional().default([]),
  warnings: z.array(z.string()).optional().default([]),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type CreatorOutput = z.infer<typeof CreatorOutputSchema>;
export type FileChange = z.infer<typeof FileChangeSchema>;
export type Import = z.infer<typeof ImportSchema>;
export type CodeSnippet = z.infer<typeof CodeSnippetSchema>;
```

### 📁 src/schemas/documenter.schema.ts

```ts
import { z } from 'zod';

export const ModuleDocSchema = z.object({
  name: z.string(),
  description: z.string(),
  filePath: z.string(),
  exports: z.array(z.object({
    name: z.string(),
    type: z.string(),
    description: z.string(),
  })).optional().default([]),
});

export const ApiEndpointSchema = z.object({
  method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
  path: z.string(),
  description: z.string(),
  requestBody: z.string().optional(),
  response: z.string().optional(),
  statusCodes: z.array(z.number()).optional().default([200]),
});

export const DocumenterOutputSchema = z.object({
  readme: z.object({
    title: z.string(),
    description: z.string(),
    installation: z.string().optional(),
    usage: z.string().optional(),
    api: z.string().optional(),
  }),
  modules: z.array(ModuleDocSchema).optional().default([]),
  apiEndpoints: z.array(ApiEndpointSchema).optional().default([]),
  changelog: z.object({
    version: z.string(),
    changes: z.array(z.string()),
    date: z.string(),
  }).optional(),
  generatedFiles: z.array(z.string()),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type DocumenterOutput = z.infer<typeof DocumenterOutputSchema>;
export type ModuleDoc = z.infer<typeof ModuleDocSchema>;
export type ApiEndpoint = z.infer<typeof ApiEndpointSchema>;
```

### 📁 src/schemas/inspector.schema.ts

```ts
import { z } from 'zod';

export const IssueSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string(),
  description: z.string(),
  severity: z.enum(['critical', 'high', 'medium', 'low', 'info']),
  category: z.enum(['architecture', 'security', 'performance', 'code_quality', 'test', 'documentation']),
  location: z.string().optional(),
  rule: z.string().optional(),
  suggestion: z.string().optional(),
  autoFixable: z.boolean().optional().default(false),
});

export const InspectorDecisionSchema = z.enum(['approved', 'rejected', 'needs_revision']);
export type InspectorDecision = z.infer<typeof InspectorDecisionSchema>;

export const InspectorOutputSchema = z.object({
  decision: InspectorDecisionSchema,
  issues: z.array(IssueSchema).optional().default([]),
  summary: z.string(),
  feedback: z.string(),
  architectureScore: z.number().min(0).max(100).optional().default(50),
  securityScore: z.number().min(0).max(100).optional().default(50),
  codeQualityScore: z.number().min(0).max(100).optional().default(50),
  testCoverageScore: z.number().min(0).max(100).optional().default(50),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type InspectorOutput = z.infer<typeof InspectorOutputSchema>;
export type Issue = z.infer<typeof IssueSchema>;
```

### 📁 src/schemas/planner.schema.ts

```ts
import { z } from 'zod';

export const PlannerTaskSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1),
  description: z.string().min(1),
  dependencies: z.array(z.string()).optional().default([]),
  status: z.enum(['pending', 'in_progress', 'completed', 'failed']).optional().default('pending'),
  priority: z.enum(['low', 'medium', 'high', 'critical']).optional().default('medium'),
});

export const PlannerOutputSchema = z.object({
  tasks: z.array(PlannerTaskSchema).min(1),
  executionOrder: z.array(z.string()).min(1),
  parallelGroups: z.array(z.array(z.string())).optional().default([]),
  estimatedDuration: z.number().min(0).optional(),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type PlannerOutput = z.infer<typeof PlannerOutputSchema>;
export type PlannerTask = z.infer<typeof PlannerTaskSchema>;
```

### 📁 src/schemas/project.spec.ts

```ts
import { z } from 'zod';

export const ProjectTypeSchema = z.enum([
  'website',
  'api',
  'library',
  'cli',
  'mobile-app',
  'desktop-app',
  'fullstack',
]);

export const TechStackSchema = z.object({
  language: z.string().min(1),
  framework: z.string().optional(),
  runtime: z.string().optional(),
  packageManager: z.enum(['npm', 'yarn', 'pnpm']).default('npm'),
  styling: z.string().optional(),
  database: z.string().optional(),
  testing: z.string().optional(),
});

export const ProjectSpecSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  type: ProjectTypeSchema,
  techStack: TechStackSchema,
  features: z.array(z.string()).default([]),
  requirements: z.array(z.string()).default([]),
  outputDir: z.string().default('./output'),
});

export const CreateProjectRequestSchema = z.object({
  spec: ProjectSpecSchema,
  sessionId: z.string().optional(),
  options: z.object({
    verbose: z.boolean().default(false),
    skipTests: z.boolean().default(false),
    skipDocs: z.boolean().default(false),
  }).optional(),
});

export const ProjectStatusSchema = z.object({
  sessionId: z.string(),
  task: z.string(),
  currentStage: z.string(),
  status: z.enum(['pending', 'running', 'completed', 'failed', 'paused']),
  progress: z.number().min(0).max(100),
  files: z.array(z.object({
    path: z.string(),
    status: z.enum(['pending', 'created', 'failed']),
  })),
  error: z.string().optional(),
  startedAt: z.number(),
  completedAt: z.number().optional(),
});

export type ProjectType = z.infer<typeof ProjectTypeSchema>;
export type TechStack = z.infer<typeof TechStackSchema>;
export type ProjectSpec = z.infer<typeof ProjectSpecSchema>;
export type CreateProjectRequest = z.infer<typeof CreateProjectRequestSchema>;
export type ProjectStatus = z.infer<typeof ProjectStatusSchema>;

export function createProjectSpec(input: {
  name: string;
  type?: string;
  language?: string;
  framework?: string;
  description?: string;
}): ProjectSpec {
  return ProjectSpecSchema.parse({
    name: input.name,
    description: input.description,
    type: input.type as ProjectType || 'website',
    techStack: {
      language: input.language || 'typescript',
      framework: input.framework,
    },
    features: [],
    requirements: [],
  });
}
```

### 📁 src/schemas/tester.schema.ts

```ts
import { z } from 'zod';

export const TestCaseSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string(),
  description: z.string(),
  type: z.enum(['unit', 'integration', 'e2e']),
  status: z.enum(['pending', 'passed', 'failed', 'skipped']).optional().default('pending'),
  file: z.string().optional(),
  assertions: z.number().optional().default(0),
  error: z.string().optional(),
});

export const TestSuiteSchema = z.object({
  name: z.string(),
  file: z.string(),
  cases: z.array(TestCaseSchema),
  status: z.enum(['pending', 'passed', 'failed']).optional().default('pending'),
  duration: z.number().optional().default(0),
});

export const TestOutputSchema = z.object({
  suites: z.array(TestSuiteSchema),
  totalTests: z.number().optional().default(0),
  passedTests: z.number().optional().default(0),
  failedTests: z.number().optional().default(0),
  skippedTests: z.number().optional().default(0),
  duration: z.number().optional().default(0),
  exitCode: z.number().optional().default(0),
  logs: z.string().optional().default(''),
  coverage: z.object({
    lines: z.number().optional(),
    functions: z.number().optional(),
    branches: z.number().optional(),
    statements: z.number().optional(),
  }).optional(),
  metadata: z.object({
    model: z.string(),
    tokens: z.number(),
    duration: z.number(),
  }).optional(),
});

export type TestOutput = z.infer<typeof TestOutputSchema>;
export type TestCase = z.infer<typeof TestCaseSchema>;
export type TestSuite = z.infer<typeof TestSuiteSchema>;
```

### 📁 src/orchestrator/controller.ts

```ts
import { RoleRouter } from './role-router.js';
import { ExecutionEngine } from './execution-engine.js';
import { RetryManager } from './retry-manager.js';
import { StateManager, PipelineState } from './state-manager.js';
import { MemoryRetriever } from '../memory/retriever.js';
import { PipelineEngine, PipelineStage } from '../pipeline/pipeline-engine.js';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export interface OrchestratorConfig {
  maxRetries: number;
  timeout: number;
  ollamaUrl: string;
}

export interface OrchestratorInput {
  task: string;
  context?: Record<string, unknown>;
}

export interface RoleResult {
  role: Role;
  output: unknown;
  success: boolean;
  retries: number;
  duration: number;
  error?: string;
}

export class Orchestrator {
  private config: OrchestratorConfig;
  private roleRouter: RoleRouter;
  private executionEngine: ExecutionEngine;
  private retryManager: RetryManager;
  private stateManager: StateManager;
  private memoryRetriever: MemoryRetriever;
  private pipelineEngine: PipelineEngine;
  private logger: Logger;

  constructor(config: Partial<OrchestratorConfig> = {}) {
    this.config = {
      maxRetries: config.maxRetries ?? 5,
      timeout: config.timeout ?? 60000,
      ollamaUrl: config.ollamaUrl ?? 'http://localhost:11434',
    };

    this.roleRouter = new RoleRouter(this.config.ollamaUrl);
    this.executionEngine = new ExecutionEngine(this.config.ollamaUrl);
    this.retryManager = new RetryManager(this.config.maxRetries);
    this.stateManager = new StateManager();
    this.memoryRetriever = new MemoryRetriever();
    this.pipelineEngine = new PipelineEngine();
    this.logger = new Logger();
  }

  async run(input: OrchestratorInput): Promise<PipelineState> {
    const startTime = Date.now();
    this.logger.info(`Starting orchestrator for task: ${input.task}`);

    let state = await this.stateManager.createState(input.task, input.context);

    const pipeline = this.pipelineEngine.getPipeline();

    for (const stage of pipeline.stages) {
      this.logger.info(`Executing stage: ${stage.name}`);

      state = await this.executeStage(stage, state);

      if (state.error) {
        this.logger.error(`Stage ${stage.name} failed: ${state.error}`);
        if (stage.failureRules.includes(state.error)) {
          throw new Error(`Pipeline failed at stage ${stage.name}: ${state.error}`);
        }
      }
    }

    state.metadata.endTime = Date.now();
    state.metadata.duration = state.metadata.endTime - startTime;

    this.logger.info(`Pipeline completed in ${state.metadata.duration}ms`);
    return state;
  }

  private async executeStage(stage: PipelineStage, state: PipelineState): Promise<PipelineState> {
    let retries = 0;
    let lastError: string | undefined;

    while (retries < stage.maxRetries) {
      const result = await this.executeRole(stage.role, state);

      if (result.success) {
        state = await this.stateManager.updateState(state, {
          [stage.role]: result.output,
        });
        return state;
      }

      retries++;
      lastError = result.error;

      const feedback = this.retryManager.analyzeFailure(result.error || 'Unknown error');
      this.logger.warn(`Retry ${retries}/${stage.maxRetries}: ${feedback}`);

      const metadata = { ...state.metadata, totalRetries: retries };
      state = await this.stateManager.updateState(state, { metadata, error: feedback });
    }

    return await this.stateManager.updateState(state, { error: lastError });
  }

  private async executeRole(role: Role, state: PipelineState): Promise<RoleResult> {
    const startTime = Date.now();
    const model = this.roleRouter.getModelForRole(role);

    this.logger.info(`Executing role ${role} with model ${model}`);

    const context = await this.memoryRetriever.retrieve(state.task, 5);

    const prompt = this.buildRolePrompt(role, state, context);

    let output: unknown;
    let success = false;
    let error: string | undefined;

    try {
      output = await this.executionEngine.execute(role, prompt, model, this.config.timeout);
      success = true;
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    }

    return {
      role,
      output,
      success,
      retries: 0,
      duration: Date.now() - startTime,
      error,
    };
  }

  private buildRolePrompt(role: Role, state: PipelineState, context: string[]): string {
    const rolePrompts: Record<Role, string> = {
      planner: `You are a Planner. Given the task: "${state.task}"
        
Previous context: ${JSON.stringify(state.context)}
Retrieved context: ${context.join('\n')}

Generate a task graph with at least one task. Each task should have:
- id (UUID)
- name
- description
- dependencies (array of task IDs)
- priority

Output ONLY valid JSON matching this schema:
{"tasks": [{"id": "uuid", "name": "string", "description": "string", "dependencies": [], "priority": "medium"}], "executionOrder": ["id1", "id2"]}`,

      analyzer: `You are an Analyzer. Given the task: "${state.task}"

Previous output: ${JSON.stringify(state.context.planner || {})}
Retrieved context: ${context.join('\n')}

Analyze requirements, dependencies, and tech stack.

Output ONLY valid JSON:
{"requirements": [{"id": "uuid", "description": "string", "type": "feature", "priority": "medium"}], "dependencies": [{"name": "string", "version": "string"}], "techStack": {"language": "typescript"}}`,

      creator: `You are a Creator. Given the task: "${state.task}"

Analysis: ${JSON.stringify(state.context.analyzer || {})}
Files to create based on requirements.

Output ONLY valid JSON:
{"files": [{"path": "src/index.ts", "operation": "create", "content": "// code here"}]}`,

      tester: `You are a Tester. Create tests for the generated code.

Project context: ${JSON.stringify(state.context.creator || {})}

Output ONLY valid JSON:
{"suites": [{"name": "main", "file": "tests/main.test.ts", "cases": [{"id": "uuid", "name": "test", "description": "test", "type": "unit"}]}]}`,

      inspector: `You are an Inspector. Validate the output.

Creator output: ${JSON.stringify(state.context.creator || {})}
Tester output: ${JSON.stringify(state.context.tester || {})}

Review architecture, security, code quality. Output ONLY valid JSON:
{"decision": "approved", "issues": [], "summary": "string", "architectureScore": 80}`,

      documenter: `You are a Documenter. Generate documentation.

Project: ${JSON.stringify(state.context)}

Output ONLY valid JSON:
{"readme": {"title": "string", "description": "string"}, "generatedFiles": ["README.md"]}`,
    };

    return rolePrompts[role] || `Execute role ${role} for task: ${state.task}`;
  }

  async getState(): Promise<PipelineState> {
    return this.stateManager.getCurrentState();
  }

  async reset(): Promise<void> {
    await this.stateManager.reset();
    this.logger.info('Orchestrator state reset');
  }
}

export type { PipelineState } from './state-manager.js';
```

### 📁 src/orchestrator/execution-engine.ts

```ts
import { Role } from '../roles/planner/types.js';
import { Logger } from '../utils/logger.js';

export interface ExecutionOptions {
  temperature?: number;
  topP?: number;
  topK?: number;
  repeatPenalty?: number;
  seed?: number;
}

export interface ExecutionResult {
  output: string;
  done: boolean;
  context: number;
  totalDuration: number;
  loadDuration: number;
  promptEvalCount: number;
  evalCount: number;
}

export class ExecutionEngine {
  private ollamaUrl: string;
  private logger: Logger;

  constructor(ollamaUrl: string = 'http://localhost:11434') {
    this.ollamaUrl = ollamaUrl;
    this.logger = new Logger();
  }

  async execute(
    role: Role,
    prompt: string,
    model?: string,
    timeout: number = 60000,
    options: ExecutionOptions = {}
  ): Promise<unknown> {
    const actualModel = model || this.getModelForRole(role);
    
    this.logger.info(`Executing ${role} with model ${actualModel}`);

    const response = await this.makeRequest(actualModel, prompt, timeout, {
      temperature: options.temperature ?? 0.1,
      topP: options.topP ?? 0.9,
      topK: options.topK ?? 40,
      repeatPenalty: options.repeatPenalty ?? 1.1,
      seed: options.seed,
    });

    return this.parseOutput(role, response.output);
  }

  private async makeRequest(
    model: string,
    prompt: string,
    timeout: number,
    options: ExecutionOptions
  ): Promise<ExecutionResult> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(`${this.ollamaUrl}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          options: {
            temperature: options.temperature,
            top_p: options.topP,
            top_k: options.topK,
            repeat_penalty: options.repeatPenalty,
            seed: options.seed,
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Ollama request failed: ${response.status}`);
      }

      return await response.json() as ExecutionResult;
    } catch (e) {
      clearTimeout(timeoutId);
      throw e;
    }
  }

  private getModelForRole(role: Role): string {
    const modelMap: Record<Role, string> = {
      planner: 'llama3.1:8b',
      analyzer: 'qwen2.5-coder:7b',
      creator: 'deepseek-coder:6.7b',
      tester: 'qwen2.5-coder:3b',
      inspector: 'llama3.1:8b',
      documenter: 'qwen2.5-coder:7b',
    };
    return modelMap[role];
  }

  private parseOutput(role: Role, output: string): unknown {
    const cleaned = output.trim();
    
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch {
        this.logger.warn(`Failed to parse JSON for ${role}, returning raw output`);
      }
    }
    
    return { raw: cleaned, role };
  }

  async generateEmbedding(text: string, model: string = 'nomic-embed-text'): Promise<number[]> {
    const response = await fetch(`${this.ollamaUrl}/api/embeddings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, prompt: text }),
    });

    if (!response.ok) {
      throw new Error(`Embedding request failed: ${response.status}`);
    }

    const data = await response.json() as { embedding: number[] };
    return data.embedding;
  }
}
```

### 📁 src/orchestrator/mc-orchestrator.ts

```ts
import { RoleRouter } from './role-router.js';
import { ExecutionEngine } from './execution-engine.js';
import { RetryManager } from './retry-manager.js';
import { StateManager, type PipelineState } from './state-manager.js';
import { MemoryRetriever } from '../memory/retriever.js';
import { PipelineEngine, type PipelineStage } from '../pipeline/pipeline-engine.js';
import { MCPServer, type MCPServerConfig, type MCPToolHandler } from '../mcp/server.js';
import { type Session, SessionStore } from '../mcp/session-store.js';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export interface MCOrchestratorConfig {
  maxRetries: number;
  timeout: number;
  ollamaUrl: string;
  sessionStorageDir?: string;
}

export interface MCOrchestratorInput {
  task: string;
  sessionId?: string;
}

export interface RoleResult {
  role: Role;
  output: unknown;
  success: boolean;
  retries: number;
  duration: number;
  error?: string;
}

export class MCOrchestrator {
  private config: MCOrchestratorConfig;
  private roleRouter: RoleRouter;
  private executionEngine: ExecutionEngine;
  private retryManager: RetryManager;
  private stateManager: StateManager;
  private memoryRetriever: MemoryRetriever;
  private pipelineEngine: PipelineEngine;
  private sessionStore: SessionStore;
  private mcpServer: MCPServer;
  private logger: Logger;
  private currentSessionId: string | null;

  constructor(config: Partial<MCOrchestratorConfig> = {}) {
    this.config = {
      maxRetries: config.maxRetries ?? 5,
      timeout: config.timeout ?? 60000,
      ollamaUrl: config.ollamaUrl ?? 'http://localhost:11434',
      sessionStorageDir: config.sessionStorageDir ?? './sessions',
    };

    this.roleRouter = new RoleRouter(this.config.ollamaUrl);
    this.executionEngine = new ExecutionEngine(this.config.ollamaUrl);
    this.retryManager = new RetryManager(this.config.maxRetries);
    this.stateManager = new StateManager();
    this.memoryRetriever = new MemoryRetriever();
    this.pipelineEngine = new PipelineEngine();
    this.sessionStore = new SessionStore({ storageDir: this.config.sessionStorageDir });
    this.logger = new Logger();
    this.currentSessionId = null;

    const mcpConfig: MCPServerConfig = {
      name: 'agentic-workflow',
      version: '1.0.0',
      protocolVersion: '2024-11-05',
    };
    this.mcpServer = new MCPServer(mcpConfig);
    this.registerTools();
  }

  async initialize(): Promise<void> {
    await this.sessionStore.initialize();
    this.logger.info('MCOrchestrator initialized');
  }

  async run(input: MCOrchestratorInput): Promise<PipelineState> {
    const startTime = Date.now();
    this.logger.info(`Starting orchestrator for task: ${input.task}`);

    let session: Session;

    if (input.sessionId) {
      session = await this.sessionStore.getSession(input.sessionId) as Session;
      if (!session) {
        throw new Error(`Session not found: ${input.sessionId}`);
      }
      this.logger.info(`Resuming session: ${input.sessionId}`);
    } else {
      session = await this.sessionStore.createSession(input.task);
    }

    this.currentSessionId = session.id;

    const savedContext = session.context;
    let state = await this.stateManager.createState(input.task, savedContext as Record<string, unknown>);

    const pipeline = this.pipelineEngine.getPipeline();

    for (const stage of pipeline.stages) {
      this.logger.info(`Executing stage: ${stage.name}`);

      state = await this.executeStage(stage, state);

      const updatedSession = await this.sessionStore.addRoleOutput(
        session.id,
        stage.role,
        state.context[stage.role]
      );

      if (state.error) {
        this.logger.error(`Stage ${stage.name} failed: ${state.error}`);
        await this.sessionStore.completeStage(session.id, stage.name, true);
        if (stage.failureRules.includes(state.error)) {
          await this.sessionStore.updateSession(session.id, { error: state.error });
          throw new Error(`Pipeline failed at stage ${stage.name}: ${state.error}`);
        }
      } else {
        await this.sessionStore.completeStage(session.id, stage.name, false);
      }
    }

    const finalState = await this.sessionStore.getSession(session.id);
    if (finalState) {
      await this.sessionStore.updateSession(session.id, {
        error: undefined,
      });
    }

    return state;
  }

  private async executeStage(stage: PipelineStage, state: PipelineState): Promise<PipelineState> {
    let retries = 0;
    let lastError: string | undefined;

    while (retries < stage.maxRetries) {
      const result = await this.executeRole(stage.role, state);

      if (result.success) {
        state = await this.stateManager.updateState(state, {
          [stage.role]: result.output,
        });
        return state;
      }

      retries++;
      lastError = result.error;

      const feedback = this.retryManager.analyzeFailure(result.error || 'Unknown error');
      this.logger.warn(`Retry ${retries}/${stage.maxRetries}: ${feedback}`);

      state = await this.stateManager.updateState(state, {
        error: feedback,
        metadata: { ...state.metadata, totalRetries: retries },
      });
    }

    return await this.stateManager.updateState(state, { error: lastError });
  }

  private async executeRole(role: Role, state: PipelineState): Promise<RoleResult> {
    const startTime = Date.now();
    const model = this.roleRouter.getModelForRole(role);

    this.logger.info(`Executing role ${role} with model ${model}`);

    const context = await this.memoryRetriever.retrieve(state.task, 5);

    const prompt = this.buildRolePrompt(role, state, context);

    let output: unknown;
    let success = false;
    let error: string | undefined;

    try {
      output = await this.executionEngine.execute(role, prompt, model, this.config.timeout);
      success = true;
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    }

    return {
      role,
      output,
      success,
      retries: 0,
      duration: Date.now() - startTime,
      error,
    };
  }

  private buildRolePrompt(role: Role, state: PipelineState, context: string[]): string {
    const rolePrompts: Record<Role, string> = {
      planner: `You are a Planner. Given the task: "${state.task}"
        
Previous context: ${JSON.stringify(state.context)}
Retrieved context: ${context.join('\n')}

Generate a task graph with at least one task. Each task should have:
- id (UUID)
- name
- description
- dependencies (array of task IDs)
- priority

Output ONLY valid JSON matching this schema:
{"tasks": [{"id": "uuid", "name": "string", "description": "string", "dependencies": [], "priority": "medium"}], "executionOrder": ["id1", "id2"]}`,

      analyzer: `You are an Analyzer. Given the task: "${state.task}"

Previous output: ${JSON.stringify(state.context.planner || {})}
Retrieved context: ${context.join('\n')}

Analyze requirements, dependencies, and tech stack.

Output ONLY valid JSON:
{"requirements": [{"id": "uuid", "description": "string", "type": "feature", "priority": "medium"}], "dependencies": [{"name": "string", "version": "string"}], "techStack": {"language": "typescript"}}`,

      creator: `You are a Creator. Given the task: "${state.task}"

Analysis: ${JSON.stringify(state.context.analyzer || {})}
Files to create based on requirements.

Output ONLY valid JSON:
{"files": [{"path": "src/index.ts", "operation": "create", "content": "// code here"}]}`,

      tester: `You are a Tester. Create tests for the generated code.

Project context: ${JSON.stringify(state.context.creator || {})}

Output ONLY valid JSON:
{"suites": [{"name": "main", "file": "tests/main.test.ts", "cases": [{"id": "uuid", "name": "test", "description": "test", "type": "unit"}]}]}`,

      inspector: `You are an Inspector. Validate the output.

Creator output: ${JSON.stringify(state.context.creator || {})}
Tester output: ${JSON.stringify(state.context.tester || {})}

Review architecture, security, code quality. Output ONLY valid JSON:
{"decision": "approved", "issues": [], "summary": "string", "architectureScore": 80}`,

      documenter: `You are a Documenter. Generate documentation.

Project: ${JSON.stringify(state.context)}

Output ONLY valid JSON:
{"readme": {"title": "string", "description": "string"}, "generatedFiles": ["README.md"]}`,
    };

    return rolePrompts[role] || `Execute role ${role} for task: ${state.task}`;
  }

  private registerTools(): void {
    this.mcpServer.registerTool(
      {
        name: 'create_session',
        description: 'Create a new workflow session',
        inputSchema: {
          type: 'object',
          properties: {
            task: { type: 'string', description: 'The task to execute' },
          },
          required: ['task'],
        },
      },
      async (params) => {
        const session = await this.sessionStore.createSession(params.task as string);
        return {
          content: [{ type: 'text', text: JSON.stringify({ sessionId: session.id }) }],
        };
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'resume_session',
        description: 'Resume an existing workflow session',
        inputSchema: {
          type: 'object',
          properties: {
            sessionId: { type: 'string', description: 'The session ID to resume' },
          },
          required: ['sessionId'],
        },
      },
      async (params) => {
        const session = await this.sessionStore.getSession(params.sessionId as string);
        if (!session) {
          return {
            content: [{ type: 'text', text: 'Session not found' }],
            isError: true,
          };
        }

        await this.run({ task: session.task, sessionId: session.id });
        const updatedSession = await this.sessionStore.getSession(session.id);

        return {
          content: [{ type: 'text', text: JSON.stringify(updatedSession) }],
        };
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'list_sessions',
        description: 'List all workflow sessions',
        inputSchema: {
          type: 'object',
        },
      },
      async () => {
        const sessions = await this.sessionStore.listSessions();
        return {
          content: [{ type: 'text', text: JSON.stringify(sessions) }],
        };
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'get_session',
        description: 'Get a workflow session by ID',
        inputSchema: {
          type: 'object',
          properties: {
            sessionId: { type: 'string', description: 'The session ID' },
          },
          required: ['sessionId'],
        },
      },
      async (params) => {
        const session = await this.sessionStore.getSession(params.sessionId as string);
        if (!session) {
          return {
            content: [{ type: 'text', text: 'Session not found' }],
            isError: true,
          };
        }
        return {
          content: [{ type: 'text', text: JSON.stringify(session, null, 2) }],
        };
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'delete_session',
        description: 'Delete a workflow session',
        inputSchema: {
          type: 'object',
          properties: {
            sessionId: { type: 'string', description: 'The session ID to delete' },
          },
          required: ['sessionId'],
        },
      },
      async (params) => {
        const deleted = await this.sessionStore.deleteSession(params.sessionId as string);
        return {
          content: [{ type: 'text', text: deleted ? 'Session deleted' : 'Session not found' }],
        };
      }
    );

    this.mcpServer.registerTool(
      {
        name: 'run_pipeline',
        description: 'Run the full pipeline for a task',
        inputSchema: {
          type: 'object',
          properties: {
            task: { type: 'string', description: 'The task to execute' },
            sessionId: { type: 'string', description: 'Optional session ID to resume' },
          },
          required: ['task'],
        },
      },
      async (params, sessionId) => {
        try {
          const result = await this.run({
            task: params.task as string,
            sessionId: params.sessionId as string | undefined,
          });
          return {
            content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
          };
        } catch (e) {
          return {
            content: [{ type: 'text', text: String(e) }],
            isError: true,
          };
        }
      }
    );
  }

  async handleMCPMessage(
    message: unknown,
    sessionId: string
  ): Promise<unknown> {
    return this.mcpServer.handleMessage(message, sessionId);
  }

  async getState(): Promise<PipelineState> {
    return this.stateManager.getCurrentState();
  }

  async reset(): Promise<void> {
    await this.stateManager.reset();
    this.currentSessionId = null;
    this.logger.info('MCOrchestrator state reset');
  }
}
```

### 📁 src/orchestrator/retry-manager.ts

```ts
import { Logger } from '../utils/logger.js';

export interface RetryConfig {
  maxRetries: number;
  baseDelay: number;
  maxDelay: number;
  backoffMultiplier: number;
}

export interface RetryResult {
  shouldRetry: boolean;
  delay: number;
  reason: string;
  attempt: number;
}

export type FailureCategory = 
  | 'schema_invalid'
  | 'timeout'
  | 'model_unavailable'
  | 'execution_error'
  | 'validation_failed'
  | 'unknown';

export class RetryManager {
  private config: RetryConfig;
  private logger: Logger;
  private attemptCounts: Map<string, number>;

  constructor(maxRetries: number = 5) {
    this.config = {
      maxRetries,
      baseDelay: 1000,
      maxDelay: 30000,
      backoffMultiplier: 2,
    };
    this.logger = new Logger();
    this.attemptCounts = new Map();
  }

  async executeWithRetry<T>(
    key: string,
    fn: () => Promise<T>,
    onFailure?: (error: string, attempt: number) => Promise<string>
  ): Promise<{ result: T | null; error: string | null; attempts: number }> {
    const attemptKey = `retry_${key}`;
    let attempts = this.attemptCounts.get(attemptKey) || 0;

    while (attempts < this.config.maxRetries) {
      attempts++;
      this.attemptCounts.set(attemptKey, attempts);

      try {
        const result = await fn();
        this.logger.info(`Attempt ${attempts} succeeded for ${key}`);
        return { result, error: null, attempts };
      } catch (e) {
        const error = e instanceof Error ? e.message : String(e);
        this.logger.warn(`Attempt ${attempts} failed: ${error}`);

        if (attempts >= this.config.maxRetries) {
          this.logger.error(`Max retries (${this.config.maxRetries}) reached for ${key}`);
          return { result: null, error, attempts };
        }

        if (onFailure) {
          const feedback = await onFailure(error, attempts);
          this.logger.info(`Feedback for retry: ${feedback}`);
        }

        const delay = this.calculateDelay(attempts);
        await this.sleep(delay);
      }
    }

    return { result: null, error: 'Max retries exceeded', attempts };
  }

  analyzeFailure(error: string): FailureCategory {
    const lowerError = error.toLowerCase();

    if (lowerError.includes('json') || lowerError.includes('parse')) {
      return 'schema_invalid';
    }
    if (lowerError.includes('timeout') || lowerError.includes('timed out')) {
      return 'timeout';
    }
    if (lowerError.includes('model') || lowerError.includes('not found')) {
      return 'model_unavailable';
    }
    if (lowerError.includes('validation') || lowerError.includes('invalid')) {
      return 'validation_failed';
    }
    if (lowerError.includes('error') || lowerError.includes('failed')) {
      return 'execution_error';
    }

    return 'unknown';
  }

  getRetryResult(error: string, currentAttempt: number): RetryResult {
    const category = this.analyzeFailure(error);
    const shouldRetry = currentAttempt < this.config.maxRetries;
    const delay = this.calculateDelay(currentAttempt);

    const reasonMap: Record<FailureCategory, string> = {
      schema_invalid: `Schema validation failed. Parse JSON output correctly.`,
      timeout: `Request timed out. Consider increasing timeout.`,
      model_unavailable: `Model not available. Trying fallback model.`,
      execution_error: `Execution error occurred. Retrying...`,
      validation_failed: `Validation failed. Check output format.`,
      unknown: `Unknown error: ${error}`,
    };

    return {
      shouldRetry,
      delay,
      reason: reasonMap[category],
      attempt: currentAttempt,
    };
  }

  private calculateDelay(attempt: number): number {
    const delay = this.config.baseDelay * Math.pow(this.config.backoffMultiplier, attempt - 1);
    return Math.min(delay, this.config.maxDelay);
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  resetAttempts(key?: string): void {
    if (key) {
      this.attemptCounts.delete(`retry_${key}`);
    } else {
      this.attemptCounts.clear();
    }
  }

  getAttemptCount(key: string): number {
    return this.attemptCounts.get(`retry_${key}`) || 0;
  }
}
```

### 📁 src/orchestrator/role-router.ts

```ts
import { Role } from '../roles/planner/types.js';

export interface ModelInfo {
  name: string;
  size?: number;
  modifiedAt?: string;
}

export class RoleRouter {
  private ollamaUrl: string;
  private modelMap: Map<Role, string>;

  constructor(ollamaUrl: string = 'http://localhost:11434') {
    this.ollamaUrl = ollamaUrl;
    this.modelMap = new Map<Role, string>([
      ['planner', 'llama3.1:8b'],
      ['analyzer', 'qwen2.5-coder:7b'],
      ['creator', 'deepseek-coder:6.7b'],
      ['tester', 'qwen2.5-coder:3b'],
      ['inspector', 'llama3.1:8b'],
      ['documenter', 'qwen2.5-coder:7b'],
    ]);
  }

  getModelForRole(role: Role): string {
    return this.modelMap.get(role) || 'llama3.1:8b';
  }

  getRoleForModel(model: string): Role | undefined {
    for (const [role, modelName] of this.modelMap.entries()) {
      if (modelName === model) return role;
    }
    return undefined;
  }

  setModelForRole(role: Role, model: string): void {
    this.modelMap.set(role, model);
  }

  async checkModelAvailability(model: string): Promise<boolean> {
    try {
      const response = await fetch(`${this.ollamaUrl}/api/tags`);
      if (!response.ok) return false;
      
      const data = await response.json() as { models: ModelInfo[] };
      return data.models.some((m) => m.name === model);
    } catch {
      return false;
    }
  }

  async getAvailableModels(): Promise<string[]> {
    try {
      const response = await fetch(`${this.ollamaUrl}/api/tags`);
      if (!response.ok) return [];
      
      const data = await response.json() as { models: ModelInfo[] };
      return data.models.map((m) => m.name);
    } catch {
      return [];
    }
  }

  async getOptimalModelForRole(role: Role): Promise<string> {
    const preferred = this.getModelForRole(role);
    const available = await this.getAvailableModels();
    
    if (available.includes(preferred)) {
      return preferred;
    }
    
    const fallback: Record<Role, string> = {
      planner: 'llama3.1:8b',
      analyzer: 'codellama:7b',
      creator: 'codellama:7b',
      tester: 'llama3.1:8b',
      inspector: 'llama3.1:8b',
      documenter: 'llama3.1:8b',
    };
    
    const fb = fallback[role];
    if (available.includes(fb)) {
      return fb;
    }
    
    return available[0] || 'llama3.1:8b';
  }
}
```

### 📁 src/orchestrator/state-manager.ts

```ts
import { Logger } from '../utils/logger.js';
import { Role } from '../roles/planner/types.js';

export interface PipelineMetadata {
  startTime?: number;
  endTime?: number;
  duration?: number;
  totalRetries?: number;
}

export interface PipelineState {
  task: string;
  currentStage: string;
  completedStages: string[];
  failedStages: string[];
  context: Record<Role, unknown>;
  metadata: PipelineMetadata;
  error?: string;
}

const DEFAULT_STATE: PipelineState = {
  task: '',
  currentStage: 'idle',
  completedStages: [],
  failedStages: [],
  context: {
    planner: null,
    analyzer: null,
    creator: null,
    tester: null,
    inspector: null,
    documenter: null,
  },
  metadata: {
    startTime: undefined,
    endTime: undefined,
    duration: undefined,
    totalRetries: 0,
  },
};

export class StateManager {
  private currentState: PipelineState;
  private logger: Logger;
  private history: PipelineState[];

  constructor() {
    this.currentState = { ...DEFAULT_STATE };
    this.logger = new Logger();
    this.history = [];
  }

  async createState(task: string, initialContext?: Record<string, unknown>): Promise<PipelineState> {
    this.currentState = {
      ...DEFAULT_STATE,
      task,
      currentStage: 'planning',
      context: {
        planner: null,
        analyzer: null,
        creator: null,
        tester: null,
        inspector: null,
        documenter: null,
        ...initialContext,
      },
      metadata: {
        startTime: Date.now(),
        endTime: undefined,
        duration: undefined,
        totalRetries: 0,
      },
    };

    this.logger.info(`Created new state for task: ${task}`);
    return this.currentState;
  }

  async updateState(
    state: PipelineState,
    updates: Partial<PipelineState>
  ): Promise<PipelineState> {
    this.history.push({ ...this.currentState });

    this.currentState = {
      ...state,
      ...updates,
      metadata: {
        ...state.metadata,
        ...updates.metadata,
      },
      context: {
        ...state.context,
        ...updates.context,
      },
    };

    this.logger.info('Updated state');
    return this.currentState;
  }

  async markStageComplete(stage: string): Promise<PipelineState> {
    const state = {
      ...this.currentState,
      completedStages: [...this.currentState.completedStages, stage],
      currentStage: this.getNextStage(stage),
    };

    return this.updateState(state, { currentStage: stage });
  }

  async markStageFailed(stage: string, error: string): Promise<PipelineState> {
    const state = {
      ...this.currentState,
      failedStages: [...this.currentState.failedStages, stage],
      error,
      metadata: {
        ...this.currentState.metadata,
        totalRetries: (this.currentState.metadata.totalRetries || 0) + 1,
      },
    };

    return this.updateState(state, { error });
  }

  async getCurrentState(): Promise<PipelineState> {
    return { ...this.currentState };
  }

  async getContext(): Promise<Record<Role, unknown>> {
    return { ...this.currentState.context };
  }

  async getByRole(role: Role): Promise<unknown> {
    return this.currentState.context[role] ?? null;
  }

  async snapshot(): Promise<string> {
    const snapshot = JSON.stringify(this.currentState);
    this.logger.info('Created state snapshot');
    return snapshot;
  }

  async restore(snapshot: string): Promise<void> {
    try {
      const state = JSON.parse(snapshot) as PipelineState;
      this.currentState = state;
      this.logger.info('Restored state from snapshot');
    } catch (e) {
      throw new Error(`Failed to restore state: ${e}`);
    }
  }

  async reset(): Promise<void> {
    this.history.push({ ...this.currentState });
    this.currentState = { ...DEFAULT_STATE };
    this.logger.info('State reset');
  }

  getHistory(): PipelineState[] {
    return [...this.history];
  }

  private getNextStage(currentStage: string): string {
    const stages = [
      'planning',
      'analysis',
      'development',
      'testing',
      'validation',
      'documentation',
    ];
    const currentIndex = stages.indexOf(currentStage);
    if (currentIndex >= 0 && currentIndex < stages.length - 1) {
      return stages[currentIndex + 1];
    }
    return 'complete';
  }
}
```

### 📁 src/server/api-server.ts

```ts
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { z } from 'zod';
import { Logger } from '../utils/logger.js';
import { MCOrchestrator } from '../orchestrator/mc-orchestrator.js';
import { SessionStore, type Session, type SessionMetadata } from '../mcp/session-store.js';
import { RobustParser } from '../utils/robust-parser.js';
import { ProjectSpecSchema, CreateProjectRequestSchema, type ProjectSpec, type ProjectStatus } from '../schemas/project.spec.js';
import * as fs from 'fs/promises';
import * as path from 'path';

export interface ServerConfig {
  port: number;
  ollamaUrl: string;
  sessionStorageDir: string;
  outputDir: string;
}

const CreateRequestSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  type: z.enum(['website', 'api', 'library', 'cli']).default('website'),
  language: z.string().default('typescript'),
  framework: z.string().optional(),
  features: z.array(z.string()).default([]),
});

export class APIServer {
  private app: express.Application;
  private config: ServerConfig;
  private logger: Logger;
  private orchestrator: MCOrchestrator | null;
  private sessionStore: SessionStore;
  private parser: RobustParser;
  private projects: Map<string, ProjectSpec>;

  constructor(config: Partial<ServerConfig> = {}) {
    this.config = {
      port: config.port || 3000,
      ollamaUrl: config.ollamaUrl || 'http://localhost:11434',
      sessionStorageDir: config.sessionStorageDir || './sessions',
      outputDir: config.outputDir || './output',
    };

    this.app = express();
    this.logger = new Logger();
    this.orchestrator = null;
    this.sessionStore = new SessionStore({ storageDir: this.config.sessionStorageDir });
    this.parser = new RobustParser();
    this.projects = new Map();

    this.setupMiddleware();
    this.setupRoutes();
  }

  private setupMiddleware(): void {
    this.app.use(cors());
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true }));
  }

  private setupRoutes(): void {
    // Health check
    this.app.get('/health', (req, res) => {
      res.json({ status: 'ok', timestamp: Date.now() });
    });

    // Create project
    this.app.post('/api/projects', async (req, res, next) => {
      try {
        const input = CreateRequestSchema.parse(req.body);
        
        this.logger.info(`Creating project: ${input.name}`);
        
        const spec = ProjectSpecSchema.parse({
          name: input.name,
          description: input.description,
          type: input.type,
          techStack: {
            language: input.language,
            framework: input.framework,
          },
          features: input.features,
          outputDir: path.join(this.config.outputDir, input.name),
        });

        const task = this.buildTaskFromSpec(spec);
        
        if (!this.orchestrator) {
          throw new Error('Orchestrator not initialized');
        }

        const session = await this.sessionStore.createSession(task);
        
        this.projects.set(session.id, spec);
        
        // Start async
        this.runProject(session.id, spec, task).catch(e => {
          this.logger.error(`Project failed: ${e}`);
        });

        res.status(201).json({
          sessionId: session.id,
          name: spec.name,
          status: 'pending',
          message: 'Project queued',
        });
      } catch (e) {
        next(e);
      }
    });

    // List projects
    this.app.get('/api/projects', async (req, res) => {
      const sessions = await this.sessionStore.listSessions();
      res.json(sessions.map(s => ({
        sessionId: s.id,
        name: s.task.substring(0, 50),
        status: s.status,
        createdAt: s.createdAt,
        updatedAt: s.updatedAt,
      })));
    });

    // Get project status
    this.app.get('/api/projects/:sessionId', async (req, res, next) => {
      try {
        const session = await this.sessionStore.getSession(req.params.sessionId);
        if (!session) {
          res.status(404).json({ error: 'Project not found' });
          return;
        }

        const spec = this.projects.get(session.id);
        res.json({
          sessionId: session.id,
          name: spec?.name || session.task,
          status: this.getProjectStatus(session),
          currentStage: session.currentStage,
          completedStages: session.completedStages,
          error: session.error,
        });
      } catch (e) {
        next(e);
      }
    });

    // Get project files
    this.app.get('/api/projects/:sessionId/files', async (req, res, next) => {
      try {
        const session = await this.sessionStore.getSession(req.params.sessionId);
        if (!session) {
          res.status(404).json({ error: 'Project not found' });
          return;
        }

        const files: Array<{ path: string; content: string }> = [];
        
        // Get creator output
        const creatorOutput = session.context.creator as unknown as Record<string, unknown> | null;
        if (creatorOutput?.files) {
          for (const file of creatorOutput.files as Array<{ path: string; content?: string }>) {
            files.push({
              path: file.path,
              content: file.content || '',
            });
          }
        }

        res.json(files);
      } catch (e) {
        next(e);
      }
    });

    // Get file content
    this.app.get('/api/projects/:sessionId/files/*', async (req, res, next) => {
      try {
        const session = await this.sessionStore.getSession(req.params.sessionId);
        if (!session) {
          res.status(404).json({ error: 'Project not found' });
          return;
        }

        const filePath = req.params[0];
        const creatorOutput = session.context.creator as unknown as Record<string, unknown> | null;
        
        if (creatorOutput?.files) {
          const file = (creatorOutput.files as Array<{ path: string; content?: string }>)
            .find(f => f.path === filePath);
          
          if (file) {
            res.type('text/plain').send(file.content || '');
            return;
          }
        }

        res.status(404).json({ error: 'File not found' });
      } catch (e) {
        next(e);
      }
    });

    // Delete project
    this.app.delete('/api/projects/:sessionId', async (req, res, next) => {
      try {
        const deleted = await this.sessionStore.deleteSession(req.params.sessionId);
        if (deleted) {
          this.projects.delete(req.params.sessionId);
          res.json({ success: true });
        } else {
          res.status(404).json({ error: 'Project not found' });
        }
      } catch (e) {
        next(e);
      }
    });

    // Error handler
    this.app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      this.logger.error(`API error: ${err.message}`);
      res.status(500).json({ error: err.message });
    });
  }

  private buildTaskFromSpec(spec: ProjectSpec): string {
    const parts = [
      `Create a ${spec.type} project: ${spec.name}`,
    ];

    if (spec.description) {
      parts.push(spec.description);
    }

    if (spec.techStack.framework) {
      parts.push(`Using: ${spec.techStack.framework}`);
    }

    if (spec.features.length > 0) {
      parts.push(`Features: ${spec.features.join(', ')}`);
    }

    return parts.join('. ') + '.';
  }

  private getProjectStatus(session: Session): ProjectStatus['status'] {
    if (session.error) return 'failed';
    if (session.currentStage === 'complete') return 'completed';
    if (session.completedStages.length > 0) return 'running';
    return 'pending';
  }

  private async runProject(sessionId: string, spec: ProjectSpec, task: string): Promise<void> {
    try {
      if (!this.orchestrator) return;

      const state = await this.orchestrator.run({ task, sessionId });
      
      // Save files
      const creatorOutput = state.context.creator as Record<string, unknown> | null;
      if (creatorOutput?.files) {
        const outDir = spec.outputDir;
        await fs.mkdir(outDir, { recursive: true });

        for (const file of creatorOutput.files as Array<{ path: string; content?: string; operation: string }>) {
          if (file.operation === 'create' && file.content) {
            const filePath = path.join(outDir, file.path);
            await fs.mkdir(path.dirname(filePath), { recursive: true });
            await fs.writeFile(filePath, file.content, 'utf-8');
            this.logger.info(`Written: ${file.path}`);
          }
        }
      }

      this.logger.info(`Project ${sessionId} completed`);
    } catch (e) {
      this.logger.error(`Project ${sessionId} failed: ${e}`);
    }
  }

  async start(): Promise<void> {
    await this.sessionStore.initialize();
    
    this.orchestrator = new MCOrchestrator({
      maxRetries: 3,
      timeout: 120000,
      ollamaUrl: this.config.ollamaUrl,
      sessionStorageDir: this.config.sessionStorageDir,
    });

    await this.orchestrator.initialize();

    return new Promise((resolve) => {
      this.app.listen(this.config.port, () => {
        this.logger.info(`API Server listening on port ${this.config.port}`);
        resolve();
      });
    });
  }
}
```

### 📁 src/server/index.ts

```ts
import { APIServer } from './api-server.js';
import * as path from 'path';
import * as fs from 'fs';

async function main() {
  const port = parseInt(process.env.PORT || '3000');
  const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
  
  console.log('\n' + '='.repeat(50));
  console.log('🤖 Agentic Workflow API Server');
  console.log('='.repeat(50));
  console.log(`Port: ${port}`);
  console.log(`Ollama: ${ollamaUrl}`);

  // Ensure directories exist
  await fs.promises.mkdir('./sessions', { recursive: true });
  await fs.promises.mkdir('./output', { recursive: true });
  await fs.promises.mkdir('./public', { recursive: true });

  const server = new APIServer({
    port,
    ollamaUrl,
    sessionStorageDir: './sessions',
    outputDir: './output',
  });

  await server.start();

  console.log('\n✅ Server ready!');
  console.log(`\nAPI: http://localhost:${port}/api`);
  console.log(`UI:  http://localhost:${port}/\n`);
}

main().catch(e => {
  console.error('Failed to start:', e);
  process.exit(1);
});
```

### 📁 src/tools/browser.ts

```ts
import { spawn, ChildProcess } from 'child_process';
import { Logger } from '../utils/logger.js';

export interface BrowserOptions {
  headless?: boolean;
  viewport?: { width: number; height: number };
  userAgent?: string;
}

export interface NavigationOptions {
  waitUntil?: 'load' | 'domcontentloaded' | 'networkidle';
  timeout?: number;
}

export interface ClickOptions {
  timeout?: number;
}

export class BrowserTool {
  private logger: Logger;
  private activeBrowser: ChildProcess | null;
  private options: BrowserOptions;

  constructor(options: BrowserOptions = {}) {
    this.logger = new Logger();
    this.activeBrowser = null;
    this.options = {
      headless: options.headless ?? true,
      viewport: options.viewport || { width: 1920, height: 1080 },
      userAgent: options.userAgent,
    };
  }

  async launch(): Promise<void> {
    if (this.activeBrowser) {
      this.logger.warn('Browser already running');
      return;
    }

    this.logger.info('Launching browser...');
    this.activeBrowser = spawn('npx', [
      'playwright',
      'browse',
      '--headless',
      this.options.headless ? 'true' : 'false',
    ], {
      stdio: 'pipe',
    });

    this.activeBrowser.on('close', () => {
      this.activeBrowser = null;
    });
  }

  async close(): Promise<void> {
    if (this.activeBrowser) {
      this.activeBrowser.kill();
      this.activeBrowser = null;
      this.logger.info('Browser closed');
    }
  }

  async navigate(url: string, options: NavigationOptions = {}): Promise<void> {
    this.logger.info(`Navigating to: ${url}`);
    
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    this.activeBrowser.stdin?.write(JSON.stringify({
      action: 'navigate',
      url,
      waitUntil: options.waitUntil || 'load',
      timeout: options.timeout || 30000,
    }) + '\n');
  }

  async click(selector: string, options: ClickOptions = {}): Promise<void> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    this.activeBrowser.stdin?.write(JSON.stringify({
      action: 'click',
      selector,
      timeout: options.timeout || 5000,
    }) + '\n');
  }

  async fillInput(selector: string, value: string): Promise<void> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    this.activeBrowser.stdin?.write(JSON.stringify({
      action: 'fill',
      selector,
      value,
    }) + '\n');
  }

  async getElementText(selector: string): Promise<string> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    return new Promise((resolve) => {
      this.activeBrowser!.stdin?.write(JSON.stringify({
        action: 'getText',
        selector,
      }) + '\n');

      const handler = (data: Buffer) => {
        try {
          const result = JSON.parse(data.toString());
          if (result.selector === selector) {
            this.activeBrowser?.stdout?.off('data', handler);
            resolve(result.text);
          }
        } catch {
        }
      };

      this.activeBrowser?.stdout?.on('data', handler);
    });
  }

  async evaluate(script: string): Promise<unknown> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    return new Promise((resolve) => {
      this.activeBrowser!.stdin?.write(JSON.stringify({
        action: 'evaluate',
        script,
      }) + '\n');

      const handler = (data: Buffer) => {
        try {
          const result = JSON.parse(data.toString());
          if (result.action === 'evaluate') {
            this.activeBrowser?.stdout?.off('data', handler);
            resolve(result.result);
          }
        } catch {
        }
      };

      this.activeBrowser?.stdout?.on('data', handler);
    });
  }

  async takeScreenshot(path?: string): Promise<void> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    this.activeBrowser.stdin?.write(JSON.stringify({
      action: 'screenshot',
      path,
    }) + '\n');
  }

  async reload(options: NavigationOptions = {}): Promise<void> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    this.activeBrowser.stdin?.write(JSON.stringify({
      action: 'reload',
      waitUntil: options.waitUntil || 'load',
    }) + '\n');
  }

  isRunning(): boolean {
    return this.activeBrowser !== null;
  }
}

export const browserTool = new BrowserTool();
```

### 📁 src/tools/filesystem.ts

```ts
import * as fs from 'fs/promises';
import * as path from 'path';
import { Logger } from '../utils/logger.js';

export interface FileOperation {
  path: string;
  operation: 'create' | 'update' | 'delete';
  content?: string;
}

export interface GlobOptions {
  pattern: string;
  cwd?: string;
  ignore?: string[];
}

export interface ReadOptions {
  encoding?: BufferEncoding;
  limit?: number;
  offset?: number;
}

export class ToolRegistry {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async readFile(filePath: string, options: ReadOptions = {}): Promise<string> {
    try {
      const content = await fs.readFile(filePath, options.encoding || 'utf-8');
      
      if (options.offset || options.limit) {
        const lines = content.split('\n');
        const start = options.offset || 0;
        const end = options.limit ? start + options.limit : lines.length;
        return lines.slice(start, end).join('\n');
      }
      
      return content;
    } catch (e) {
      this.logger.error(`Failed to read file ${filePath}: ${e}`);
      throw e;
    }
  }

  async writeFile(filePath: string, content: string): Promise<void> {
    try {
      const dir = path.dirname(filePath);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(filePath, content, 'utf-8');
      this.logger.info(`Wrote file: ${filePath}`);
    } catch (e) {
      this.logger.error(`Failed to write file ${filePath}: ${e}`);
      throw e;
    }
  }

  async deleteFile(filePath: string): Promise<void> {
    try {
      await fs.unlink(filePath);
      this.logger.info(`Deleted file: ${filePath}`);
    } catch (e) {
      this.logger.error(`Failed to delete file ${filePath}: ${e}`);
      throw e;
    }
  }

  async copyFile(src: string, dest: string): Promise<void> {
    try {
      const dir = path.dirname(dest);
      await fs.mkdir(dir, { recursive: true });
      await fs.copyFile(src, dest);
      this.logger.info(`Copied file: ${src} -> ${dest}`);
    } catch (e) {
      this.logger.error(`Failed to copy file: ${e}`);
      throw e;
    }
  }

  async moveFile(src: string, dest: string): Promise<void> {
    try {
      await this.copyFile(src, dest);
      await fs.unlink(src);
      this.logger.info(`Moved file: ${src} -> ${dest}`);
    } catch (e) {
      this.logger.error(`Failed to move file: ${e}`);
      throw e;
    }
  }

  async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  async stat(filePath: string): Promise<{
    size: number;
    isDirectory: boolean;
    isFile: boolean;
    modified: Date;
  }> {
    try {
      const stats = await fs.stat(filePath);
      return {
        size: stats.size,
        isDirectory: stats.isDirectory(),
        isFile: stats.isFile(),
        modified: stats.mtime,
      };
    } catch (e) {
      throw new Error(`Failed to stat ${filePath}: ${e}`);
    }
  }

  async listDirectory(dirPath: string): Promise<string[]> {
    try {
      const entries = await fs.readdir(dirPath);
      return entries;
    } catch (e) {
      this.logger.error(`Failed to list directory ${dirPath}: ${e}`);
      throw e;
    }
  }

  async createDirectory(dirPath: string): Promise<void> {
    try {
      await fs.mkdir(dirPath, { recursive: true });
      this.logger.info(`Created directory: ${dirPath}`);
    } catch (e) {
      this.logger.error(`Failed to create directory ${dirPath}: ${e}`);
      throw e;
    }
  }

  async deleteDirectory(dirPath: string): Promise<void> {
    try {
      await fs.rm(dirPath, { recursive: true, force: true });
      this.logger.info(`Deleted directory: ${dirPath}`);
    } catch (e) {
      this.logger.error(`Failed to delete directory ${dirPath}: ${e}`);
      throw e;
    }
  }

  async glob(pattern: string, cwd: string = process.cwd()): Promise<string[]> {
    const results: string[] = [];
    
    const parts = pattern.split('/');
    let currentDir = cwd;
    let currentPattern = pattern;
    
    if (!pattern.startsWith('*')) {
      const starIndex = pattern.indexOf('*');
      if (starIndex > 0) {
        currentDir = path.join(cwd, pattern.substring(0, starIndex));
        currentPattern = pattern.substring(starIndex);
      }
    }
    
    try {
      const entries = await fs.readdir(currentDir);
      
      for (const entry of entries) {
        const fullPath = path.join(currentDir, entry);
        const matches = this.matchPattern(entry, currentPattern) || this.matchPattern(fullPath, pattern);
        
        if (matches) {
          results.push(fullPath);
        }
      }
    } catch {
    }
    
    return results;
  }

  private matchPattern(name: string, pattern: string): boolean {
    const regexPattern = pattern
      .replace(/\./g, '\\.')
      .replace(/\*/g, '.*')
      .replace(/\?/g, '.')
      .replace(/\[\!/g, '[^');
    
    try {
      const regex = new RegExp(`^${regexPattern}$`);
      return regex.test(name);
    } catch {
      return name === pattern;
    }
  }

  async applyOperations(operations: FileOperation[]): Promise<void> {
    for (const op of operations) {
      switch (op.operation) {
        case 'create':
          if (op.content) {
            await this.writeFile(op.path, op.content);
          }
          break;
        case 'update':
          if (op.content) {
            await this.writeFile(op.path, op.content);
          }
          break;
        case 'delete':
          await this.deleteFile(op.path);
          break;
      }
    }
  }
}

export const toolRegistry = new ToolRegistry();
```

### 📁 src/tools/git.ts

```ts
import { spawn } from 'child_process';
import { Logger } from '../utils/logger.js';
import { terminalTool } from './terminal.js';

export interface GitStatus {
  branch: string;
  tracked: string[];
  untracked: string[];
  modified: string[];
  deleted: string[];
  staged: string[];
  clean: boolean;
}

export interface GitCommit {
  hash: string;
  message: string;
  author: string;
  date: Date;
}

export interface GitLogOptions {
  maxCount?: number;
  file?: string;
}

export class GitTool {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async isRepository(): Promise<boolean> {
    const result = await terminalTool.execute('git rev-parse --git-dir', { shell: true });
    return result.exitCode === 0;
  }

  async status(): Promise<GitStatus> {
    const result = await terminalTool.execute('git status --porcelain', { shell: true });
    
    if (result.exitCode !== 0) {
      throw new Error('Failed to get git status');
    }

    const lines = result.stdout.split('\n').filter(Boolean);
    const staged: string[] = [];
    const modified: string[] = [];
    const deleted: string[] = [];
    const untracked: string[] = [];

    for (const line of lines) {
      const indexStatus = line[0];
      const workTreeStatus = line[1];
      const file = line.substring(3);

      if (indexStatus === '?') {
        untracked.push(file);
      } else {
        if (indexStatus !== ' ' && indexStatus !== '?') {
          staged.push(file);
        }
        if (workTreeStatus === 'M') {
          modified.push(file);
        }
        if (workTreeStatus === 'D') {
          deleted.push(file);
        }
      }
    }

    const branchResult = await terminalTool.execute('git branch --show-current', { shell: true });
    const branch = branchResult.stdout.trim();

    return {
      branch,
      tracked: staged,
      untracked,
      modified,
      deleted,
      staged,
      clean: lines.length === 0,
    };
  }

  async add(files: string | string[]): Promise<void> {
    const fileList = Array.isArray(files) ? files.join(' ') : files;
    const result = await terminalTool.execute(`git add ${fileList}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git add failed: ${result.stderr}`);
    }

    this.logger.info(`Added files: ${fileList}`);
  }

  async commit(message: string): Promise<string> {
    const result = await terminalTool.execute(
      `git commit -m "${message.replace(/"/g, '\\"')}"`,
      { shell: true }
    );

    if (result.exitCode !== 0) {
      throw new Error(`git commit failed: ${result.stderr}`);
    }

    const hashResult = await terminalTool.execute('git rev-parse HEAD', { shell: true });
    this.logger.info(`Committed: ${hashResult.stdout.substring(0, 7)}`);
    return hashResult.stdout.trim();
  }

  async push(remote: string = 'origin', branch?: string): Promise<void> {
    const branchPart = branch ? ` ${branch}` : '';
    const result = await terminalTool.execute(`git push ${remote}${branchPart}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git push failed: ${result.stderr}`);
    }

    this.logger.info(`Pushed to ${remote}`);
  }

  async pull(remote: string = 'origin', branch?: string): Promise<void> {
    const branchPart = branch ? ` ${branch}` : '';
    const result = await terminalTool.execute(`git pull${branchPart}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git pull failed: ${result.stderr}`);
    }

    this.logger.info(`Pulled from ${remote}`);
  }

  async log(options: GitLogOptions = {}): Promise<GitCommit[]> {
    const maxCount = options.maxCount || 10;
    const filePart = options.file ? ` -- ${options.file}` : '';
    
    const result = await terminalTool.execute(
      `git log --oneline -${maxCount}${filePart}`,
      { shell: true }
    );

    if (result.exitCode !== 0) {
      throw new Error(`git log failed: ${result.stderr}`);
    }

    const commits: GitCommit[] = [];
    const lines = result.stdout.split('\n').filter(Boolean);

    for (const line of lines) {
      const hash = line.substring(0, 7);
      const message = line.substring(8);
      
      commits.push({
        hash,
        message,
        author: 'unknown',
        date: new Date(),
      });
    }

    return commits;
  }

  async diff(file?: string): Promise<string> {
    const filePart = file ? ` -- ${file}` : '';
    const result = await terminalTool.execute(`git diff${filePart}`, { shell: true });
    
    if (result.exitCode !== 0) {
      throw new Error(`git diff failed: ${result.stderr}`);
    }
    
    return result.stdout;
  }

  async diffCached(file?: string): Promise<string> {
    const filePart = file ? ` -- ${file}` : '';
    const result = await terminalTool.execute(`git diff --cached${filePart}`, { shell: true });
    
    if (result.exitCode !== 0) {
      throw new Error(`git diff --cached failed: ${result.stderr}`);
    }
    
    return result.stdout;
  }

  async branch(name?: string, create: boolean = false): Promise<string[]> {
    if (name && create) {
      const result = await terminalTool.execute(`git branch ${name}`, { shell: true });
      if (result.exitCode !== 0) {
        throw new Error(`git branch failed: ${result.stderr}`);
      }
    }

    const listResult = await terminalTool.execute('git branch --list', { shell: true });
    return listResult.stdout.split('\n').filter(Boolean).map((b) => b.trim().replace(/^\*/, ''));
  }

  async checkout(branch: string, create: boolean = false): Promise<void> {
    const flag = create ? '-b' : '';
    const result = await terminalTool.execute(`git checkout ${flag} ${branch}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git checkout failed: ${result.stderr}`);
    }

    this.logger.info(`Checked out branch: ${branch}`);
  }

  async fetch(remote: string = 'origin'): Promise<void> {
    const result = await terminalTool.execute(`git fetch ${remote}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git fetch failed: ${result.stderr}`);
    }

    this.logger.info(`Fetched from ${remote}`);
  }

  async merge(branch: string, message?: string): Promise<void> {
    const msgPart = message ? ` -m "${message}"` : '';
    const result = await terminalTool.execute(`git merge ${branch}${msgPart}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git merge failed: ${result.stderr}`);
    }

    this.logger.info(`Merged branch: ${branch}`);
  }

  async reset(mode: 'soft' | 'mixed' | 'hard' = 'mixed', target: string = 'HEAD'): Promise<void> {
    const result = await terminalTool.execute(`git reset --${mode} ${target}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git reset failed: ${result.stderr}`);
    }

    this.logger.info(`Reset ${mode} to ${target}`);
  }
}

export const gitTool = new GitTool();
```

### 📁 src/tools/terminal.ts

```ts
import { spawn, ChildProcess } from 'child_process';
import { Logger } from '../utils/logger.js';

export interface CommandOptions {
  cwd?: string;
  env?: Record<string, string>;
  timeout?: number;
  shell?: boolean;
}

export interface CommandResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  duration: number;
}

export class TerminalTool {
  private logger: Logger;
  private activeProcesses: Map<string, ChildProcess>;

  constructor() {
    this.logger = new Logger();
    this.activeProcesses = new Map();
  }

  async execute(command: string, options: CommandOptions = {}): Promise<CommandResult> {
    const startTime = Date.now();
    const processId = `proc_${Date.now()}`;

    this.logger.info(`Executing: ${command}`);

    return new Promise((resolve, reject) => {
      const args = options.shell ? [command] : command.split(' ');
      const cmd = options.shell ? command : args[0];
      const cmdArgs = options.shell ? [] : args.slice(1);

      const proc = spawn(cmd, cmdArgs, {
        cwd: options.cwd || process.cwd(),
        env: { ...process.env, ...options.env },
        shell: options.shell || true,
        stdio: ['pipe', 'pipe', 'pipe'],
      });

      this.activeProcesses.set(processId, proc);

      let stdout = '';
      let stderr = '';

      proc.stdout?.on('data', (data) => {
        stdout += data.toString();
      });

      proc.stderr?.on('data', (data) => {
        stderr += data.toString();
      });

      const timeout = options.timeout || 120000;
      const timeoutId = setTimeout(() => {
        this.logger.warn(`Command timed out after ${timeout}ms`);
        proc.kill('SIGTERM');
        reject(new Error(`Command timed out after ${timeout}ms`));
      }, timeout);

      proc.on('close', (code) => {
        clearTimeout(timeoutId);
        this.activeProcesses.delete(processId);

        const duration = Date.now() - startTime;
        this.logger.info(`Command completed with exit code ${code} in ${duration}ms`);

        resolve({
          stdout: stdout.trim(),
          stderr: stderr.trim(),
          exitCode: code || 0,
          duration,
        });
      });

      proc.on('error', (error) => {
        clearTimeout(timeoutId);
        this.activeProcesses.delete(processId);
        this.logger.error(`Command failed: ${error.message}`);
        reject(error);
      });
    });
  }

  async executeBatch(commands: string[], options: CommandOptions = {}): Promise<CommandResult[]> {
    const results: CommandResult[] = [];

    for (const cmd of commands) {
      const result = await this.execute(cmd, options);
      results.push(result);

      if (result.exitCode !== 0) {
        this.logger.warn(`Command failed with exit code ${result.exitCode}`);
        break;
      }
    }

    return results;
  }

  kill(processId: string): boolean {
    const proc = this.activeProcesses.get(processId);
    if (proc) {
      proc.kill('SIGTERM');
      this.activeProcesses.delete(processId);
      return true;
    }
    return false;
  }

  killAll(): void {
    for (const [id, proc] of this.activeProcesses.entries()) {
      proc.kill('SIGTERM');
    }
    this.activeProcesses.clear();
  }

  async runScript(scriptPath: string, args: string[] = [], options: CommandOptions = {}): Promise<CommandResult> {
    const command = `node "${scriptPath}" ${args.join(' ')}`;
    return this.execute(command, options);
  }
}

export const terminalTool = new TerminalTool();
```

### 📁 test-output/sessions/index.json

```json
[
  {
    "id": "sess_moqid95a_p9h8sm",
    "task": "Create a simple computer website with HTML, CSS, and JavaScript. Include a header with title, a main content section showing computer specs, and a footer.",
    "currentStage": "planning",
    "createdAt": 1777857358222,
    "updatedAt": 1777857358222,
    "status": "active"
  }
]
```

### 📁 test-output/sessions/sess_moqid95a_p9h8sm.json

```json
{
  "id": "sess_moqid95a_p9h8sm",
  "task": "Create a simple computer website with HTML, CSS, and JavaScript. Include a header with title, a main content section showing computer specs, and a footer.",
  "createdAt": 1777857358222,
  "updatedAt": 1777857358222,
  "currentStage": "planning",
  "completedStages": [],
  "failedStages": [],
  "context": {
    "planner": {
      "role": "planner",
      "output": null,
      "timestamp": 1777857358222
    },
    "analyzer": {
      "role": "analyzer",
      "output": null,
      "timestamp": 1777857358222
    },
    "creator": {
      "role": "creator",
      "output": null,
      "timestamp": 1777857358222
    },
    "tester": {
      "role": "tester",
      "output": null,
      "timestamp": 1777857358222
    },
    "inspector": {
      "role": "inspector",
      "output": null,
      "timestamp": 1777857358222
    },
    "documenter": {
      "role": "documenter",
      "output": null,
      "timestamp": 1777857358222
    }
  },
  "metadata": {}
}
```

### 📁 src/utils/logger.ts

```ts
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  data?: unknown;
}

export class Logger {
  private level: LogLevel;
  private logs: LogEntry[];
  private logFile?: string;

  constructor(level: LogLevel = 'info', logFile?: string) {
    this.level = level;
    this.logs = [];
    this.logFile = logFile;
  }

  private shouldLog(level: LogLevel): boolean {
    const levels: LogLevel[] = ['debug', 'info', 'warn', 'error'];
    return levels.indexOf(level) >= levels.indexOf(this.level);
  }

  private formatEntry(entry: LogEntry): string {
    const parts = [
      entry.timestamp,
      entry.level.toUpperCase(),
      entry.message,
    ];
    
    if (entry.data) {
      parts.push(JSON.stringify(entry.data));
    }
    
    return parts.join(' | ');
  }

  debug(message: string, data?: unknown): void {
    if (this.shouldLog('debug')) {
      const entry: LogEntry = {
        timestamp: new Date().toISOString(),
        level: 'debug',
        message,
        data,
      };
      console.debug(`[DEBUG] ${message}`, data || '');
    }
  }

  info(message: string, data?: unknown): void {
    if (this.shouldLog('info')) {
      const entry: LogEntry = {
        timestamp: new Date().toISOString(),
        level: 'info',
        message,
        data,
      };
      console.info(`[INFO] ${message}`, data || '');
    }
  }

  warn(message: string, data?: unknown): void {
    if (this.shouldLog('warn')) {
      const entry: LogEntry = {
        timestamp: new Date().toISOString(),
        level: 'warn',
        message,
        data,
      };
      console.warn(`[WARN] ${message}`, data || '');
    }
  }

  error(message: string, data?: unknown): void {
    if (this.shouldLog('error')) {
      const entry: LogEntry = {
        timestamp: new Date().toISOString(),
        level: 'error',
        message,
        data,
      };
      console.error(`[ERROR] ${message}`, data || '');
    }
  }

  getLogs(level?: LogLevel): LogEntry[] {
    if (level) {
      return this.logs.filter((l) => l.level === level);
    }
    return [...this.logs];
  }

  clear(): void {
    this.logs = [];
  }
}

export const logger = new Logger();
```

### 📁 src/utils/robust-parser.ts

```ts
import { Logger } from '../utils/logger.js';

export interface ParseResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  raw?: string;
}

export class RobustParser {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  parse<T>(text: string, schema: (data: unknown) => T): ParseResult<T> {
    const cleaned = this.preprocess(text);
    
    const jsonMatch = this.extractJSON(cleaned);
    if (!jsonMatch) {
      this.logger.warn('No JSON found in response');
      return { success: false, error: 'No valid JSON found', raw: text };
    }

    try {
      const parsed = JSON.parse(jsonMatch);
      const validated = schema(parsed);
      return { success: true, data: validated, raw: jsonMatch };
    } catch (e) {
      const errorMsg = e instanceof Error ? e.message : String(e);
      this.logger.warn(`JSON parse failed: ${errorMsg}`);
      
      // Try to fix common issues
      const fixed = this.fixJSON(jsonMatch);
      if (fixed !== jsonMatch) {
        try {
          const parsed = JSON.parse(fixed);
          const validated = schema(parsed);
          return { success: true, data: validated, raw: fixed };
        } catch {
          // Still failed
        }
      }
      
      return { success: false, error: errorMsg, raw: jsonMatch };
    }
  }

  private preprocess(text: string): string {
    let cleaned = text.trim();
    
    // Remove markdown code blocks
    if (cleaned.startsWith('```')) {
      const firstNewline = cleaned.indexOf('\n');
      const lastBacktick = cleaned.lastIndexOf('```');
      if (lastBacktick > firstNewline) {
        cleaned = cleaned.substring(firstNewline + 1, lastBacktick).trim();
      }
    }

    // Remove any leading text before first {
    const firstBrace = cleaned.indexOf('{');
    if (firstBrace > 0) {
      cleaned = cleaned.substring(firstBrace);
    }

    // Remove trailing text after last }
    const lastBrace = cleaned.lastIndexOf('}');
    if (lastBrace >= 0 && lastBrace < cleaned.length - 1) {
      cleaned = cleaned.substring(0, lastBrace + 1);
    }

    return cleaned;
  }

  private extractJSON(text: string): string | null {
    // Simple extraction - find first { and last }
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    
    if (start >= 0 && end > start) {
      return text.substring(start, end + 1);
    }
    
    return null;
  }

  private fixJSON(json: string): string {
    let fixed = json;

    // Fix common issues
    
    // 1. Remove trailing commas
    fixed = fixed.replace(/,(\s*[}\]])/g, '$1');
    
    // 2. Fix unquoted keys
    fixed = fixed.replace(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_]*)(\s*:)/g, '$1"$2"$3');
    
    // 3. Fix single quotes to double quotes
    fixed = fixed.replace(/'([^']*)'/g, '"$1"');
    
    // 4. Fix comments
    fixed = fixed.replace(/\/\/.*$/gm, '');
    fixed = fixed.replace(/\/\*[\s\S]*?\*\//g, '');
    
    // 5. Fix trailing backslashes in content
    fixed = fixed.replace(/\\"/g, '"');
    
    // 6. Fix missing commas between array elements (basic)
    fixed = fixed.replace(/"\s*]\s*\{/g, '", {');
    
    return fixed;
  }

  extractFiles(text: string): Array<{ path: string; operation: string; content?: string }> {
    const result = this.parse(text, (data: unknown) => {
      const obj = data as Record<string, unknown>;
      
      if (Array.isArray(obj.files)) {
        return obj.files;
      }
      if (obj.files && typeof obj.files === 'object') {
        return Object.entries(obj.files).map(([path, content]) => ({
          path,
          operation: 'create',
          content: String(content),
        }));
      }
      return [];
    });

    return result.success ? result.data! : [];
  }
}
```

### 📁 src/utils/validator.ts

```ts
import type { ZodSchema } from 'zod';
import { ZodError } from 'zod';
import { Logger } from './logger.js';

export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  errors: ValidationError[];
}

export interface ValidationError {
  path: string;
  message: string;
}

export class Validator {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  validate<T>(schema: ZodSchema<T>, data: unknown): ValidationResult<T> {
    try {
      const parsed = schema.parse(data);
      this.logger.debug('Validation passed');
      return {
        success: true,
        data: parsed,
        errors: [],
      };
    } catch (e) {
      if (e instanceof ZodError) {
        const errors = e.errors.map((err) => ({
          path: err.path.join('.'),
          message: err.message,
        }));
        
        this.logger.warn(`Validation failed with ${errors.length} errors`);
        return {
          success: false,
          errors,
        };
      }
      
      return {
        success: false,
        errors: [{
          path: 'unknown',
          message: e instanceof Error ? e.message : String(e),
        }],
      };
    }
  }

  safeParse<T>(schema: ZodSchema<T>, data: unknown): T | null {
    const result = schema.safeParse(data);
    return result.success ? result.data : null;
  }

  isValid<T>(schema: ZodSchema<T>, data: unknown): boolean {
    return schema.safeParse(data).success;
  }
}

export function validateWithSchema<T>(schema: ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  
  if (!result.success) {
    const errors = result.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ');
    throw new Error(`Schema validation failed: ${errors}`);
  }
  
  return result.data;
}

export const validator = new Validator();
```

### 📁 src/roles/analyzer/executor.ts

```ts
import { ROLE_CONFIGS } from '../planner/types.js';
import { AnalyzerOutputSchema, type AnalyzerOutput } from '../../schemas/analyzer.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class AnalyzerExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    plannerOutput: unknown;
    retrievedContext?: string[];
  }): Promise<AnalyzerOutput> {
    this.logger.info(`Executing ANALYZER for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.analyzer;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(AnalyzerOutputSchema, parsed);

    this.logger.info(`Analyzer completed, defined ${validated.requirements.length} requirements`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    plannerOutput: unknown;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.plannerOutput) {
      contextSection = `\nPlanner output:\n${JSON.stringify(input.plannerOutput, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    return `You are an ANALYZER agent. Your role is to analyze requirements and define technical specifications.

Task: ${input.task}
${contextSection}

Analyze and produce a detailed specification:

Output ONLY a valid JSON object matching this exact schema:
{
  "requirements": [
    {
      "id": "uuid-string",
      "description": "requirement description",
      "type": "feature|fix|enhancement|refactor",
      "priority": "low|medium|high|critical",
      "status": "pending",
      "tasks": ["task-id"],
      "validation": "how to validate this requirement"
    }
  ],
  "dependencies": [
    {
      "name": "package-name",
      "version": "1.0.0",
      "resolved": false,
      "source": "npm|yarn|pnpm|local|builtin"
    }
  ],
  "techStack": {
    "language": "typescript",
    "framework": "framework-name",
    "runtime": "node-version",
    "packageManager": "npm|yarn|pnpm",
    "testing": "jest|vitest|mocha",
    "database": "optional-db"
  },
  "constraints": ["constraint-1", "constraint-2"],
  "estimatedComplexity": "low|medium|high"
}

Analyze dependencies, tech stack, and constraints thoroughly.`;
  }

  private async callModel(prompt: string, model: string, timeout: number): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          options: {
            temperature: 0.1,
            top_p: 0.9,
            top_k: 40,
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Model request failed: ${response.status}`);
      }

      const data = await response.json() as { response: string };
      return data.response;
    } catch (e) {
      clearTimeout(timeoutId);
      throw e;
    }
  }
}
```

### 📁 src/roles/analyzer/index.ts

```ts
export { AnalyzerExecutor } from './executor.js';
export { AnalyzerOutputSchema, type AnalyzerOutput, type Requirement, type Dependency, type TechStack, DependencySchema, TechStackSchema, RequirementSchema } from '../../schemas/analyzer.schema.js';
```

### 📁 src/roles/creator/executor.ts

```ts
import { ROLE_CONFIGS } from '../planner/types.js';
import { CreatorOutputSchema, type CreatorOutput } from '../../schemas/creator.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class CreatorExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    analyzerOutput: unknown;
    retrievedContext?: string[];
  }): Promise<CreatorOutput> {
    this.logger.info(`Executing CREATOR for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.creator;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(CreatorOutputSchema, parsed);

    this.logger.info(`Creator completed, generated ${validated.files.length} files`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    analyzerOutput: unknown;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.analyzerOutput) {
      contextSection = `\nAnalyzer output:\n${JSON.stringify(input.analyzerOutput, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    return `You are a CREATOR agent. Your role is to generate code files and implementations.

Task: ${input.task}
${contextSection}

Generate the necessary code files based on analysis:

Output ONLY a valid JSON object matching this exact schema:
{
  "files": [
    {
      "path": "src/index.ts",
      "operation": "create|update|delete",
      "content": "// full TypeScript code",
      "description": "file description"
    }
  ],
  "imports": [
    {
      "name": "package-name",
      "source": "npm-package",
      "defaultImport": false,
      "namedImports": ["export1", "export2"]
    }
  ],
  "codeSnippets": [
    {
      "language": "typescript",
      "framework": "optional-framework",
      "code": "code snippet",
      "description": "snippet description"
    }
  ],
  "compilationStatus": "success|failed|pending",
  "errors": [],
  "warnings": []
}

Generate complete, working code that can be compiled.`;
  }

  private async callModel(prompt: string, model: string, timeout: number): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          options: {
            temperature: 0.2,
            top_p: 0.9,
            top_k: 40,
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Model request failed: ${response.status}`);
      }

      const data = await response.json() as { response: string };
      return data.response;
    } catch (e) {
      clearTimeout(timeoutId);
      throw e;
    }
  }
}
```

### 📁 src/roles/creator/index.ts

```ts
export { CreatorExecutor } from './executor.js';
export { CreatorOutputSchema, type CreatorOutput, type FileChange } from '../../schemas/creator.schema.js';
```

### 📁 src/roles/documenter/executor.ts

```ts
import type { Role } from '../planner/types.js';
import { ROLE_CONFIGS } from '../planner/types.js';
import { DocumenterOutputSchema, type DocumenterOutput } from '../../schemas/documenter.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class DocumenterExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    fullContext: Record<Role, unknown>;
    retrievedContext?: string[];
  }): Promise<DocumenterOutput> {
    this.logger.info(`Executing DOCUMENTER for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.documenter;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(DocumenterOutputSchema, parsed);

    this.logger.info(`Documenter completed, generated ${validated.generatedFiles.length} files`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    fullContext: Record<string, unknown>;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.fullContext) {
      contextSection = `\nProject context:\n${JSON.stringify(input.fullContext, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    const installCmd = "npm install";
    const importCode = "import { }";
    
    return `You are a DOCUMENTER agent. Your role is to generate comprehensive documentation.

Task: ${input.task}
${contextSection}

Generate documentation for the project:

Output ONLY a valid JSON object matching this exact schema:
{
  "readme": {
    "title": "Project Title",
    "description": "Project description",
    "installation": "\\\`\`\`bash\\n${installCmd}\\n\\\`\`\`",
    "usage": "\\\`\`\`typescript\\n${importCode}\\n\\\`\`\`",
    "api": "API documentation summary"
  },
  "modules": [
    {
      "name": "module-name",
      "description": "module description",
      "filePath": "src/module.ts",
      "exports": [
        {
          "name": "exportName",
          "type": "function",
          "description": "export description"
        }
      ]
    }
  ],
  "apiEndpoints": [
    {
      "method": "GET|POST|PUT|PATCH|DELETE",
      "path": "/api/endpoint",
      "description": "endpoint description",
      "requestBody": "JSON schema",
      "response": "response schema",
      "statusCodes": [200, 404]
    }
  ],
  "changelog": {
    "version": "0.1.0",
    "changes": ["initial release"],
    "date": "2026-05-03"
  },
  "generatedFiles": ["README.md", "docs/api.md"]
}

Create complete, professional documentation.`;
  }

  private async callModel(prompt: string, model: string, timeout: number): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          options: {
            temperature: 0.2,
            top_p: 0.9,
            top_k: 40,
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Model request failed: ${response.status}`);
      }

      const data = await response.json() as { response: string };
      return data.response;
    } catch (e) {
      clearTimeout(timeoutId);
      throw e;
    }
  }
}
```

### 📁 src/roles/documenter/index.ts

```ts
export { DocumenterExecutor } from './executor.js';
export { DocumenterOutputSchema, type DocumenterOutput, type ModuleDoc, type ApiEndpoint } from '../../schemas/documenter.schema.js';
```

### 📁 src/roles/inspector/executor.ts

```ts
import { ROLE_CONFIGS } from '../planner/types.js';
import { InspectorOutputSchema, type InspectorOutput } from '../../schemas/inspector.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class InspectorExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    creatorOutput: unknown;
    testerOutput: unknown;
    retrievedContext?: string[];
  }): Promise<InspectorOutput> {
    this.logger.info(`Executing INSPECTOR for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.inspector;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(InspectorOutputSchema, parsed);

    this.logger.info(`Inspector completed: ${validated.decision} with ${validated.issues.length} issues`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    creatorOutput: unknown;
    testerOutput: unknown;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.creatorOutput) {
      contextSection += `\nCreator output:\n${JSON.stringify(input.creatorOutput, null, 2)}\n`;
    }
    
    if (input.testerOutput) {
      contextSection += `\nTester output:\n${JSON.stringify(input.testerOutput, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    return `You are an INSPECTOR agent. Your role is to validate architecture, security, and code quality.

Task: ${input.task}
${contextSection}

Review and validate the generated code:

Output ONLY a valid JSON object matching this exact schema:
{
  "decision": "approved|rejected|needs_revision",
  "issues": [
    {
      "id": "uuid-string",
      "title": "issue title",
      "description": "issue description",
      "severity": "critical|high|medium|low|info",
      "category": "architecture|security|performance|code_quality|test|documentation",
      "location": "file:line",
      "rule": "rule-name",
      "suggestion": "how to fix",
      "autoFixable": false
    }
  ],
  "summary": "overall summary",
  "feedback": "actionable feedback",
  "architectureScore": 85,
  "securityScore": 90,
  "codeQualityScore": 80,
  "testCoverageScore": 75
}

Be strict. Only approve if no critical or high issues.`;
  }

  private async callModel(prompt: string, model: string, timeout: number): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          options: {
            temperature: 0.05,
            top_p: 0.9,
            top_k: 40,
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Model request failed: ${response.status}`);
      }

      const data = await response.json() as { response: string };
      return data.response;
    } catch (e) {
      clearTimeout(timeoutId);
      throw e;
    }
  }
}
```

### 📁 src/roles/inspector/index.ts

```ts
export { InspectorExecutor } from './executor.js';
export { InspectorOutputSchema, type InspectorOutput, type Issue, type InspectorDecision } from '../../schemas/inspector.schema.js';
```

### 📁 src/roles/planner/executor.ts

```ts
import { ROLE_CONFIGS } from './types.js';
import { PlannerOutputSchema, type PlannerOutput } from '../../schemas/planner.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class PlannerExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    context?: Record<string, unknown>;
    retrievedContext?: string[];
  }): Promise<PlannerOutput> {
    this.logger.info(`Executing PLANNER for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.planner;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(PlannerOutputSchema, parsed);

    this.logger.info(`Planner completed, generated ${validated.tasks.length} tasks`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    context?: Record<string, unknown>;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.context) {
      contextSection = `\nPrevious context:\n${JSON.stringify(input.context, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    return `You are a PLANNER agent. Your role is to decompose tasks into actionable execution plans.

Task: ${input.task}
${contextSection}

Based on the task above, generate a task graph with the following:
1. List all subtasks needed to complete this task
2. Define dependencies between tasks
3. Set priority levels
4. Determine execution order

Output ONLY a valid JSON object matching this exact schema:
{
  "tasks": [
    {
      "id": "uuid-string",
      "name": "task name",
      "description": "what this task does",
      "dependencies": ["task-id-1", "task-id-2"],
      "status": "pending",
      "priority": "low|medium|high|critical"
    }
  ],
  "executionOrder": ["task-id-1", "task-id-2", ...],
  "parallelGroups": [["task-id-1", "task-id-2"], ["task-id-3"]],
  "estimatedDuration": 60000
}

Ensure:
- At least one task is generated
- Dependencies reference valid task IDs
- Execution order respects dependencies
- JSON is valid and parseable`;
  }

  private async callModel(prompt: string, model: string, timeout: number): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          options: {
            temperature: 0.1,
            top_p: 0.9,
            top_k: 40,
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Model request failed: ${response.status}`);
      }

      const data = await response.json() as { response: string };
      return data.response;
    } catch (e) {
      clearTimeout(timeoutId);
      throw e;
    }
  }
}
```

### 📁 src/roles/planner/index.ts

```ts
export type { Role, RoleConfig } from './types.js';
export { ROLES, ROLE_CONFIGS } from './types.js';
export { PlannerExecutor } from './executor.js';
```

### 📁 src/roles/planner/types.ts

```ts
export type Role = 
  | 'planner'
  | 'analyzer'
  | 'creator'
  | 'tester'
  | 'inspector'
  | 'documenter';

export const ROLES: Role[] = [
  'planner',
  'analyzer',
  'creator',
  'tester',
  'inspector',
  'documenter',
];

export interface RoleConfig {
  model: string;
  temperature: number;
  maxTokens: number;
  timeout: number;
}

export const ROLE_CONFIGS: Record<Role, RoleConfig> = {
  planner: {
    model: 'llama3.1:8b',
    temperature: 0.1,
    maxTokens: 4096,
    timeout: 60000,
  },
  analyzer: {
    model: 'qwen2.5-coder:7b',
    temperature: 0.1,
    maxTokens: 4096,
    timeout: 60000,
  },
  creator: {
    model: 'deepseek-coder:6.7b',
    temperature: 0.2,
    maxTokens: 8192,
    timeout: 120000,
  },
  tester: {
    model: 'qwen2.5-coder:3b',
    temperature: 0.1,
    maxTokens: 4096,
    timeout: 60000,
  },
  inspector: {
    model: 'llama3.1:8b',
    temperature: 0.05,
    maxTokens: 4096,
    timeout: 60000,
  },
  documenter: {
    model: 'qwen2.5-coder:7b',
    temperature: 0.2,
    maxTokens: 4096,
    timeout: 60000,
  },
};
```

### 📁 src/roles/tester/executor.ts

```ts
import { ROLE_CONFIGS } from '../planner/types.js';
import { TestOutputSchema, type TestOutput } from '../../schemas/tester.schema.js';
import { Logger } from '../../utils/logger.js';
import { validateWithSchema } from '../../utils/validator.js';

export class TesterExecutor {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async execute(input: {
    task: string;
    creatorOutput: unknown;
    retrievedContext?: string[];
  }): Promise<TestOutput> {
    this.logger.info(`Executing TESTER for task: ${input.task}`);

    const prompt = this.buildPrompt(input);
    const config = ROLE_CONFIGS.tester;

    const response = await this.callModel(prompt, config.model, config.timeout);
    
    const parsed = JSON.parse(response);
    const validated = validateWithSchema(TestOutputSchema, parsed);

    this.logger.info(`Tester completed, created ${validated.suites.length} test suites`);
    return validated;
  }

  private buildPrompt(input: {
    task: string;
    creatorOutput: unknown;
    retrievedContext?: string[];
  }): string {
    let contextSection = '';
    
    if (input.creatorOutput) {
      contextSection = `\nCreator output:\n${JSON.stringify(input.creatorOutput, null, 2)}\n`;
    }
    
    if (input.retrievedContext && input.retrievedContext.length > 0) {
      contextSection += `\nRetrieved context:\n${input.retrievedContext.join('\n')}\n`;
    }

    return `You are a TESTER agent. Your role is to create and run tests for generated code.

Task: ${input.task}
${contextSection}

Create comprehensive test files:

Output ONLY a valid JSON object matching this exact schema:
{
  "suites": [
    {
      "name": "unit-tests",
      "file": "tests/unit.test.ts",
      "cases": [
        {
          "id": "uuid-string",
          "name": "test name",
          "description": "what this test validates",
          "type": "unit|integration|e2e",
          "status": "pending|passed|failed|skipped",
          "file": "path/to/test.ts",
          "assertions": 5,
          "error": "error message if failed"
        }
      ],
      "status": "pending|passed|failed",
      "duration": 100
    }
  ],
  "totalTests": 10,
  "passedTests": 8,
  "failedTests": 2,
  "skippedTests": 0,
  "duration": 5000,
  "exitCode": 0,
  "logs": "test output logs",
  "coverage": {
    "lines": 85.5,
    "functions": 90.0,
    "branches": 75.0,
    "statements": 85.0
  }
}

Create meaningful tests that cover the generated code.`;
  }

  private async callModel(prompt: string, model: string, timeout: number): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          options: {
            temperature: 0.1,
            top_p: 0.9,
            top_k: 40,
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Model request failed: ${response.status}`);
      }

      const data = await response.json() as { response: string };
      return data.response;
    } catch (e) {
      clearTimeout(timeoutId);
      throw e;
    }
  }
}
```

### 📁 src/roles/tester/index.ts

```ts
export { TesterExecutor } from './executor.js';
export { TestOutputSchema, type TestOutput, type TestCase, type TestSuite } from '../../schemas/tester.schema.js';
```

