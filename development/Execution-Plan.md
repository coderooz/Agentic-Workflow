# EXECUTION PLAN — Post-Audit Implementation Strategy

**Date:** 2026-05-04  
**Confidence Score:** 85% (up from 65%)

---

## Executive Summary

The forensic audit revealed that while the core orchestrator, roles, schemas, and MCP systems are fully functional, the **critical missing component is the Task Queue System**. This plan creates that system and stabilizes all identified issues.

**MVP Path:** 6 tasks → from 65% to 85% recovery

---

## System State

| Metric | Value |
|--------|-------|
| Total Files | 55 |
| Working Modules | 8 |
| Critical Missing | Task Queue |
| Stability | STABLE but incomplete |
| Recovery Needed | YES |

---

## SECTION 1 — Dependency Graph

```
orchestrator/controller
├── → orchestrator/role-router
├── → orchestrator/execution-engine
├── → orchestrator/retry-manager
├── → orchestrator/state-manager
├── → memory/retriever
├── → pipeline/pipeline-engine
└── → utils/logger

orchestrator/mc-orchestrator
├── → controller
├── → mcp/server
└── → mcp/session-store

mcp/server
├── → mcp/types
└── → utils/validator

server/api-server
├── → mcp/session-store
├── → orchestrator/mc-orchestrator
└── → schemas/project.spec

queue/task-scheduler  ⚠️ MISSING
├── → mcp/session-store
└── → orchestrator/mc-orchestrator
```

---

## SECTION 2 — Task Breakdown (Atomic)

### Task T-001: Create Task Queue System (JSONL)
- **Type:** Implementation
- **File:** `src/queue/task-queue.ts`
- **Dependencies:** None
- **Output:** JSONL queue with FIFO, priority, task states
- **Validation:** Queue creation, enqueue, dequeue, priority ordering

### Task T-002: Create Task Scheduler
- **Type:** Implementation  
- **File:** `src/queue/scheduler.ts`
- **Dependencies:** T-001
- **Output:** Sequential processor with interval events
- **Validation:** Scheduler start/stop, interval processing

### Task T-003: Create Checkpoint System
- **Type:** Implementation
- **File:** `src/queue/checkpoint.ts`
- **Dependencies:** T-001, T-002
- **Output:** State snapshots, transaction logs, resume
- **Validation:** Checkpoint create/restore, transaction logging

### Task T-004: Fix Pipeline Folder Location
- **Type:** Refactor
- **Files:** Move `src/pipeline/` → `src/orchestrator/pipeline/`
- **Dependencies:** None
- **Output:** Fix import paths in controller + mc-orchestrator
- **Validation:** Build passes, execution works

### Task T-005: Integrate Task Queue with Orchestrator
- **Type:** Refactor
- **File:** `src/orchestrator/mc-orchestrator.ts`
- **Dependencies:** T-001, T-002, T-003
- **Output:** Queue accepts tasks, scheduler executes, checkpoints persist
- **Validation:** Queue integration, scheduler integration, checkpoint integration

### Task T-006: Integrate Task Queue with API Server
- **Type:** Refactor
- **File:** `src/server/api-server.ts`
- **Dependencies:** T-005
- **Output:** API can queue, check status, list queue
- **Validation:** API queue submit, status, list endpoints

### Task T-007: Implement Parallel Execution Logic
- **Type:** Implementation
- **File:** `src/pipeline/pipeline-engine.ts`
- **Dependencies:** None (parallel with T-004)
- **Output:** Parallel stage execution for independent roles
- **Validation:** Parallel stages, parallel safe

### Task T-008: Enhance Browser Tool with Playwright
- **Type:** Implementation
- **File:** `src/tools/browser.ts`
- **Dependencies:** None (parallel with T-004)
- **Output:** Full Playwright integration
- **Validation:** Launch, navigate, screenshot

### Task T-009: Add API Rate Limiting
- **Type:** Optimization
- **File:** `src/server/api-server.ts`
- **Dependencies:** None
- **Output:** Rate limiter middleware
- **Validation:** Rate limit hits, allows legitimate

### Task T-010: Add Embedding Cache Layer
- **Type:** Optimization
- **File:** `src/memory/embedding.ts`
- **Dependencies:** None
- **Output:** LRU cache for embeddings
- **Validation:** Cache hit, miss, eviction

---

## SECTION 3 — Task Ordering

### Phase 1 — Stabilization (2 hours)
- Tasks: T-004, T-007, T-008
- Parallel: Yes (T-007, T-008 can run with T-004)
- **Goal:** Build passes, basic execution works

### Phase 2 — Core Completion (4 hours)
- Tasks: T-001, T-002, T-003
- Parallel: No (dependencies required)
- **Goal:** Can queue tasks, execute sequentially, checkpoint

### Phase 3 — Task Queue Integration (2 hours)
- Tasks: T-005, T-006
- Parallel: No
- **Goal:** API can queue tasks, scheduler processes

### Phase 4 — Validation (1 hour)
- Tasks: T-009
- Parallel: Yes
- **Goal:** Rate limiting active

### Phase 5 — Optimization (1 hour)
- Tasks: T-010
- Parallel: Yes
- **Goal:** Cache reduces embedding calls by 50%

---

## SECTION 4 — Task Queue System Design

### Task Format (JSONL)
```json
{"id": "task_001", "task": "Create website", "state": "pending", "priority": 1, "created_at": 1234567890}
{"id": "task_002", "task": "Create API", "state": "running", "priority": 2, "created_at": 1234567891}
```

### Task States
| State | Description |
|-------|-------------|
| pending | Waiting in queue |
| running | Currently executing |
| completed | Successfully finished |
| failed | Failed (max retries exceeded) |

### Priority Levels
| Level | Meaning |
|-------|---------|
| 1 | Normal |
| 2 | High |
| 3 | Urgent |

### Scheduler Logic
```typescript
interface SchedulerConfig {
  maxConcurrent: 1        // Sequential only
  retryLimit: 3            // Max retries per task  
  retryDelayMs: 5000       // Delay between retries
  checkpointInterval: 10  // Checkpoint every 10 tasks
}
```

### Checkpoint System
- Save state every 10 tasks
- Atomic file writes
- Resume from last valid checkpoint

---

## SECTION 5 — Execution Loop Design

### Primary Flow
```
Load Task → Execute → Validate → Log → Next Task
    ↑                                      ↓
    ←────────── Resume ──────────────────→
```

### Failure Recovery
1. **Retry with Backoff** — Max 3 attempts, 5s delay
2. **Inspector Feedback** — Get correction from inspector role
3. **Checkpoint Resume** — Recover from last checkpoint
4. **Manual Intervention** — Log error, stop queue

### Validation Stages
1. Schema Validation — Zod checks
2. Output Format Check — Expected structure
3. File Integrity Check — Files created correctly

---

## SECTION 6 — File-Level Execution Plan

| Task | Files Modified | New Files |
|------|----------------|-----------|
| T-001 | — | `src/queue/task-queue.ts` |
| T-002 | — | `src/queue/scheduler.ts` |
| T-003 | — | `src/queue/checkpoint.ts` |
| T-004 | controller.ts, mc-orchestrator.ts | — |
| T-004 | Create: `src/orchestrator/pipeline/` (move pipeline-engine.ts) |
| T-005 | mc-orchestrator.ts | — |
| T-006 | api-server.ts | — |
| T-007 | pipeline-engine.ts (add parallel logic) | — |
| T-008 | browser.ts (enhance) | — |
| T-009 | api-server.ts (add rate limiter) | — |
| T-010 | embedding.ts (add cache) | — |

---

## SECTION 7 — Validation Strategy Per Task

| Task | Unit Validation | Integration Validation |
|------|---------------|----------------------|
| T-001 | Queue creation, enqueue, dequeue | Queue interacts with session-store |
| T-002 | Scheduler starts, processes, stops | Scheduler executes orchestrator |
| T-003 | Checkpoint save, restore | Persists across restarts |
| T-004 | Import update, build passes | Orchestrator executes pipeline |
| T-005 | Queue → scheduler executes | Full flow works |
| T-006 | API → queue → execution | End-to-end works |
| T-007 | Parallel stages, safe | No race conditions |
| T-008 | Browser launch, navigate | Playwright functional |
| T-009 | Rate limits hit, allows legitimate | No abuse possible |
| T-010 | Cache hit/miss/eviction | 50% reduction |

---

## SECTION 8 — Risk Control

### High Risks

| ID | Risk | Mitigation |
|----|------|-----------|
| R-001 | Queue file corruption (concurrent writes) | File locking or SQLite |
| R-002 | Scheduler infinite loop | State machine prevents pending→pending |

### Medium Risks

| ID | Risk | Mitigation |
|----|------|-----------|
| R-003 | Checkpoint corruption on crash | Atomic writes |
| R-004 | Import cycle on move | Build check before refactor |

---

## SECTION 9 — Minimal Viable Recovery Path

### To achieve 85% recovery, execute only these 6 tasks:

```
T-004 → T-001 → T-002 → T-003 → T-005 → T-006
  │       │       │       │       │
  │       │       │       │       └─► API queue integration
  │       │       │       └─► Orchestrator integration  
  │       │       └─► Checkpoint system
  │       └─► Task scheduler
  └─► Fix pipeline import
```

**Estimated Time:** 8 hours
**Status:** MVP reached

---

## SECTION 10 — Execution Phases

| Phase | Name | Tasks | Time | Success Criteria |
|-------|------|-------|------|-------------------|
| 1 | Stabilization | T-004, T-007, T-008 | 2h | Build passes |
| 2 | Core Completion | T-001, T-002, T-003 | 4h | Queue works |
| 3 | Integration | T-005, T-006 | 2h | API queues |
| 4 | Validation | T-009 | 1h | Safe API |
| 5 | Optimization | T-010 | 1h | Cached |

---

## SECTION 11 — Confidence Model

**Before:** 65% — System works for single projects, lacks queue

**After Tasks Complete:** 85% — Queue integrates, parallel executes, safe

**Remaining Gap (15%):**
- Optional: Browser automation
- Optional: Rate limiting (would add more safety)

---

## Plan Location

JSON: `development/Execution-Plan.json`  
Markdown: `development/Execution-Plan.md`

---

## Priority Action Items

### Immediately Required (for MVP)
1. T-004: Fix pipeline imports
2. T-001: Create queue  
3. T-002: Create scheduler
4. T-003: Create checkpoint
5. T-005: Integrate with orchestrator
6. T-006: Integrate with API

### Nice to Have (after MVP)
7. T-007: Parallel execution
8. T-008: Browser enhancement
9. T-009: Rate limiting
10. T-010: Embedding cache