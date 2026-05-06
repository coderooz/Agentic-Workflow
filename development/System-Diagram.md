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