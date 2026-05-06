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