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