# Contributing to Agentic Workflow

Thank you for your interest in contributing to Agentic Workflow! We welcome contributions from everyone.

## Code of Conduct

Our community is dedicated to providing a harassment-free experience for everyone. We ask that you follow our [Code of Conduct](CODE_OF_CONDUCT.md) in all community spaces.

## How to Contribute

### Reporting Bugs

1. Check [existing issues](https://github.com/coderooz/agentic-workflow/issues) to avoid duplicates
2. Use the [bug report template](.github/ISSUE_TEMPLATE/bug_report.md)
3. Include:
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Environment details (OS, Node version, Ollama version)
   - Relevant logs or screenshots

### Suggesting Features

1. Check [existing feature requests](https://github.com/coderooz/agentic-workflow/labels/enhancement)
2. Use the [feature request template](.github/ISSUE_TEMPLATE/feature_request.md)
3. Explain the problem your feature solves
4. Describe alternative solutions you've considered

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes following our coding standards
4. Add tests if applicable
5. Commit with descriptive messages following [Conventional Commits](https://www.conventionalcommits.org/)
6. Push to your branch: `git push origin feature/amazing-feature`
7. Open a [Pull Request](https://github.com/coderooz/agentic-workflow/compare)

## Development Setup

```bash
# Clone the repository
git clone https://github.com/coderooz/agentic-workflow.git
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
- Follow existing code patterns and architecture
- Add JSDoc comments for public APIs
- Run linting before committing: `npm run lint`
- Run type checking: `npm run typecheck`
- Format code: `npm run format`

## Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/):

| Type | Description |
|------|-------------|
| `feat:` | New features |
| `fix:` | Bug fixes |
| `docs:` | Documentation changes |
| `style:` | Code style changes (formatting, semicolons, etc.) |
| `refactor:` | Code refactoring |
| `test:` | Adding or updating tests |
| `chore:` | Maintenance tasks, dependencies |

### Examples

```
feat: add browser automation tool
fix: resolve schema validation edge case
docs: update README with installation steps
refactor: extract role router logic
test: add unit tests for retry manager
chore: update zod to v3.23.0
```

## Review Process

1. All submissions require review from maintainers
2. Address feedback promptly and constructively
3. Keep changes focused and atomic (one feature/fix per PR)
4. Update documentation if your changes affect usage
5. Ensure CI checks pass before requesting review

## Release Process

We use [standard-version](https://github.com/conventional-changelog/standard-version) for automated releases:

```bash
# Patch release (bug fixes)
npm run release:patch

# Minor release (new features)
npm run release:minor

# Major release (breaking changes)
npm run release:major
```

## Recognition

All contributors will be acknowledged in our [README](README.md) and release notes.

## Community

- 💬 **[Discussions](https://github.com/coderooz/agentic-workflow/discussions)** - Ask questions, share ideas, show what you've built
- 📖 **[Wiki](https://github.com/coderooz/agentic-workflow/wiki)** - In-depth documentation and guides
- 🐛 **[Issues](https://github.com/coderooz/agentic-workflow/issues)** - Report bugs and request features
- 🌐 **[coderooz.in](https://www.coderooz.in)** - Portfolio & services
- 📬 **[Contact](https://www.coderooz.in/contact?subject=Agentic+Workflow+Contribution&message=Hi+Coderooz%2C+I%27d+like+to+discuss+contributing)** - Get in touch

## Recognition

All contributors will be acknowledged in our [README](README.md) and release notes.

---

Thanks for contributing! Together we're making AI-powered development more accessible.
