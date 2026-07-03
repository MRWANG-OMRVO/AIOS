---
id: LIFE-FRAMEWORK-0021-STATE
title: AIOS Lifecycle State Machine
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
  - LIFE-FRAMEWORK-0021-SCORING
tags:
  - state-machine
  - lifecycle-transition
---

# AIOS Lifecycle State Machine

## Purpose

This document defines allowed lifecycle state transitions for AIOS components.

## State Machine

```text
Architecture Phase
  -> Capability Phase
  -> Execution Ready Phase
  -> Production Ready Phase
  -> Deprecated Phase
  -> Archived Phase
```

## Allowed Transitions

| From | To | Condition |
|---|---|---|
| Architecture Phase | Capability Phase | Gates 1-3 pass and score reaches `CAPABILITY READY`. |
| Capability Phase | Execution Ready Phase | Gates 1-5 pass and score reaches `EXECUTION READY`. |
| Execution Ready Phase | Production Ready Phase | Real business loop is validated and score reaches `PRODUCTION READY`. |
| Production Ready Phase | Deprecated Phase | Replacement, risk, or retirement reason is approved. |
| Deprecated Phase | Archived Phase | Component is no longer used and archive record is complete. |

## Restricted Transitions

| From | To | Restriction |
|---|---|---|
| Architecture Phase | Execution Ready Phase | Not allowed without Capability Phase. |
| Architecture Phase | Production Ready Phase | Not allowed. |
| Capability Phase | Production Ready Phase | Not allowed without Execution Ready Phase. |
| Archived Phase | Any Active Phase | Not allowed without new version or new specification. |
| Deprecated Phase | Production Ready Phase | Not allowed without re-review and new approval. |

## Regression Rules

A component may move backward when review finds risk:

| Current Phase | Possible Regression | Reason |
|---|---|---|
| Capability Phase | Architecture Phase | Boundary or dependency issue found. |
| Execution Ready Phase | Capability Phase | Interface or execution path issue found. |
| Production Ready Phase | Execution Ready Phase | Production issue or failed validation found. |
| Production Ready Phase | Deprecated Phase | Component should no longer be recommended. |

## Transition Record Requirements

Every lifecycle transition must record:

1. Component ID.
2. Current phase.
3. Target phase.
4. Readiness score.
5. Gate results.
6. Evidence.
7. Reviewer.
8. Approval.
9. Date.
10. Reason.

## Status

Draft

## Owner

AIOS Core

## Notes

This state machine governs maturity movement. It does not define business workflow.
