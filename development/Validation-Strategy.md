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