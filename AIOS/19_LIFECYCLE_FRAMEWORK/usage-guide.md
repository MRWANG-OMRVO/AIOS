---
id: LIFE-FRAMEWORK-0021-USAGE
title: AIOS Lifecycle Framework Usage Guide
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - LIFE-FRAMEWORK-0021
related:
  - LIFE-FRAMEWORK-0021-LIFECYCLE
  - LIFE-FRAMEWORK-0021-GATES
  - LIFE-FRAMEWORK-0021-EVALUATION
  - LIFE-FRAMEWORK-0021-SCORING
  - LIFE-FRAMEWORK-0021-STATE
tags:
  - usage-guide
  - lifecycle-governance
---

# AIOS Lifecycle Framework Usage Guide

## Purpose

This document explains how future AIOS modules should use the Lifecycle and Readiness Framework.

## When to Use

Use this framework when evaluating:

1. New Layer.
2. New Studio.
3. New Capability.
4. New Workflow.
5. New Event.
6. New Interface.
7. Future Engine.
8. Future Agent.
9. Future Automation.
10. Future Runtime.

## Evaluation Procedure

### Step 1: Identify Component

Record:

1. Component ID.
2. Component type.
3. Owner.
4. Current lifecycle phase.
5. Related specifications.

### Step 2: Run Readiness Gates

Evaluate:

1. Gate 1: Structure Ready.
2. Gate 2: Boundary Ready.
3. Gate 3: Dependency Ready.
4. Gate 4: Interface Ready.
5. Gate 5: Execution Ready Check.

Each gate must return:

1. `PASS`
2. `WARNING`
3. `FAIL`
4. `NOT APPLICABLE`

### Step 3: Score Evaluation Dimensions

Score:

1. Architecture Completeness.
2. Boundary Clarity.
3. Dependency Stability.
4. Interface Standardization.
5. Execution Readiness.
6. Future Scalability.

### Step 4: Calculate Overall Readiness Score

Calculate the average score and round to one decimal place.

### Step 5: Assign Final State

Use the scoring system:

| Score | State |
|---:|---|
| 0-4 | `NOT READY` |
| 5-6 | `ARCHITECTURE READY` |
| 7 | `CAPABILITY READY` |
| 8-9 | `EXECUTION READY` |
| 10 | `PRODUCTION READY` |

### Step 6: Apply Blocking Rules

Before finalizing, check whether any blocking rule lowers the maximum allowed state.

### Step 7: Record Decision

Record:

1. Score.
2. Final state.
3. Gate results.
4. Evidence.
5. Risks.
6. Next action.
7. Reviewer.
8. Approval.

## Standard Output Template

```yaml
component_id: ""
component_type: ""
current_phase: ""
target_phase: ""
gate_results:
  structure_ready: ""
  boundary_ready: ""
  dependency_ready: ""
  interface_ready: ""
  execution_ready_check: ""
scores:
  architecture_completeness: 0
  boundary_clarity: 0
  dependency_stability: 0
  interface_standardization: 0
  execution_readiness: 0
  future_scalability: 0
overall_readiness_score: 0
final_state: ""
blocking_rules_applied: []
evidence: []
risks: []
next_action: ""
reviewer: ""
approval: ""
date: "YYYY-MM-DD"
```

## Usage Rules

1. No future module should be promoted without lifecycle evaluation.
2. No module should be treated as execution-ready without Gate 5 review.
3. No module should be treated as production-ready without real business loop evidence.
4. Manual judgment must be supported by documented evidence.
5. Lifecycle state must be versioned and traceable.

## Status

Draft

## Owner

AIOS Core

## Notes

This usage guide standardizes evaluation behavior only.
