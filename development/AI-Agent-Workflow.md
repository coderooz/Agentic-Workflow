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