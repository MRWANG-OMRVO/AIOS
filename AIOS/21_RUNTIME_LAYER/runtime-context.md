---
id: RUNTIME-LAYER-0023-CONTEXT
title: Runtime Context
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - RUNTIME-LAYER-0023
related:
  - ENGINE-LAYER-0022
tags:
  - runtime-context
  - execution-context
---

# Runtime Context

## Purpose

This document defines Execution Context for Runtime Layer.

## Execution Context Definition

Execution Context is the runtime container for one execution scope.

It preserves identity, scope, variables, references, state, and traceability while Engine execution is managed by Runtime.

## Context Fields

| Field | Required | Description |
|---|---|---|
| Context ID | Yes | Unique runtime context identifier. |
| Parent Context | Optional | Parent context when execution is nested or resumed. |
| Execution Scope | Yes | Scope of execution managed by Runtime. |
| Variables | Optional | Runtime variables required for execution management. |
| References | Optional | References to decision, workflow, interface, engine, capability, event, or evidence. |
| Runtime State | Yes | Current state from Runtime State Machine. |
| Session ID | Optional | Related Runtime Session. |
| Queue ID | Optional | Related Execution Queue item. |
| Created At | Yes | Context creation timestamp. |
| Updated At | Yes | Last context update timestamp. |
| Version | Yes | Context schema version. |

## Context Rules

1. Context ID must be unique.
2. Parent Context must not create circular context reference.
3. Execution Scope must be explicit.
4. Variables must not contain hidden business decisions.
5. References must remain traceable.
6. Runtime State must be updated through defined state transitions only.
7. Context must be archived when execution record is archived.

## Context Example

```yaml
context_id: CTX-0001
parent_context: null
execution_scope: single_engine_execution
variables: {}
references:
  executive_decision_id: DEC-0001
  workflow_id: WF-0001
  engine_id: ENGINE-LAYER
runtime_state: Ready
session_id: SESSION-0001
queue_id: QUEUE-0001
created_at: YYYY-MM-DDTHH:MM:SS
updated_at: YYYY-MM-DDTHH:MM:SS
version: V1.0
```

## Status

Draft

## Owner

AIOS Core

## Notes

This document defines context standard only. It does not create runtime storage.
