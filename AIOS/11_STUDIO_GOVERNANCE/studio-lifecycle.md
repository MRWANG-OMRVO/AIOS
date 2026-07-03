---
id: ARCH-STUDIO-LIFE-0001
title: Studio Lifecycle
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-STUDIO-GOV-0001
related:
  - 02_INFRASTRUCTURE/lifecycle-standard.md
tags:
  - studio-governance
  - lifecycle
---

# Studio Lifecycle

## Purpose

This document defines the lifecycle used by all AIOS Studios.

## Scope

This lifecycle applies to Studio work items, cases, projects, and releases.

## Lifecycle

```text
Proposal
  ↓
Planning
  ↓
Execution
  ↓
Review
  ↓
Approval
  ↓
Released
  ↓
Iteration
  ↓
Archive
```

## Stage Definitions

| Stage | Definition |
|---|---|
| Proposal | A Studio work item or case is proposed. |
| Planning | Scope, owner, evidence, constraints, and review path are planned. |
| Execution | Studio work is performed under the approved scope. |
| Review | Work is reviewed through the required review type. |
| Approval | Required approval level confirms release readiness. |
| Released | Approved work is released or handed off. |
| Iteration | Released work receives improvement or revision requests. |
| Archive | Completed or replaced work is preserved for memory and traceability. |

## Transition Rules

1. Proposal must precede Planning.
2. Planning must precede Execution.
3. Execution must precede Review.
4. Review must precede Approval.
5. Approval must precede Released.
6. Iteration must preserve prior release history.
7. Archive must preserve decision and review traceability.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0013.

