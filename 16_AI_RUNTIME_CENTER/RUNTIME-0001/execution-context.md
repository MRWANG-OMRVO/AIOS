---
id: RUNTIME-0001-CONTEXT
title: Execution Context
version: V1.0
status: Draft
owner: AI Runtime Center
department: 16 AI Runtime Center
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - RUNTIME-0001-CORE
  - CONTEXT-0001-FRAMEWORK
  - CONTEXT-0001-RESTORE
related:
  - AIOS/21_RUNTIME_LAYER/runtime-context.md
tags:
  - execution-context
  - context-restoration
---

# Execution Context

## Purpose

This document defines Execution Context for AI Runtime Core.

Execution Context is the first runtime object created or restored by Runtime Core.

## Definition

Execution Context is the runtime container that preserves identity, scope, references, variables, state, permissions, and traceability for one execution request.

Execution Context must exist before Project, Workflow, Stage, Capability, Atomic Capability, Object, or Repository can be resolved for execution.

## Context Position

```text
Execution Request
  -> Runtime Core
  -> Execution Context
  -> Execution Session
```

## Context Fields

| Field | Required | Description |
|---|---|---|
| Context ID | Yes | Unique execution context identifier. |
| Parent Context ID | Optional | Previous or parent context for resumed or nested execution. |
| Request ID | Yes | Original execution request identifier. |
| Session ID | Optional | Runtime session linked to this context. |
| Queue ID | Optional | Queue item linked to this context. |
| Project Reference | Required before Load Project | Project reference loaded by Runtime. |
| Workflow Reference | Required before Load Workflow | Workflow reference loaded by Runtime. |
| Stage Reference | Required before Resolve Stage | Current workflow stage reference. |
| Capability Reference | Required before Resolve Capability | Capability resolved for stage execution. |
| Atomic Capability Reference | Required before Resolve Atomic Capability | Atomic capability resolved for executable unit. |
| Object Reference | Required before Resolve Object | Object resolved through approved registry rules. |
| Repository Reference | Required before Update Repository | Repository target or source reference. |
| Runtime Variables | Optional | Execution variables controlled by Runtime. |
| Boundary Policy | Yes | Runtime boundary and access policy snapshot. |
| Current State | Yes | Current Execution State. |
| Trace ID | Yes | Trace identifier across execution flow. |
| Created At | Yes | Context creation timestamp. |
| Updated At | Yes | Last context update timestamp. |
| Version | Yes | Context schema version. |

## Context Restoration

Runtime Core restores context in this order:

1. Identify request.
2. Locate prior context when request is resumed.
3. Restore project reference when available.
4. Restore workflow reference when available.
5. Restore stage reference when available.
6. Restore object and repository references when allowed.
7. Restore last execution state.
8. Validate version compatibility.
9. Create trace.
10. Mark context as restored or blocked.

## Context Rules

1. Runtime Core must restore or create Execution Context before any execution.
2. Context ID must be unique.
3. Parent Context must not create circular references.
4. Context must preserve Project, Workflow, Stage, Capability, Atomic Capability, Object, and Repository references as references only.
5. Runtime Variables must not contain hidden business decisions.
6. Repository Reference must not bypass Object Registry or approved Repository boundary.
7. Current State must change only through Execution State rules.
8. Context must be included in every Execution Result.
9. Context must be archived with the Session record.

## Context Status

| Status | Definition |
|---|---|
| Created | New context has been created. |
| Restored | Prior context has been restored. |
| Bound | Context is bound to an active session. |
| Blocked | Context cannot proceed because dependency or boundary validation failed. |
| Failed | Context restoration failed. |
| Archived | Context record is archived after session closure. |

## Context Example

```yaml
context_id: CTX-RUNTIME-0001
parent_context_id: null
request_id: REQ-0001
session_id: SES-RUNTIME-0001
queue_id: QUE-RUNTIME-0001
project_reference: PROJECT-0001
workflow_reference: WORKFLOW-0001
stage_reference: STAGE-0001
capability_reference: CAP-0001
atomic_capability_reference: ATOM-0001
object_reference: OBJ-0001
repository_reference: REPO-REF-0001
runtime_variables: {}
boundary_policy: RUNTIME-BOUNDARY-V1
current_state: ContextRestored
trace_id: TRACE-RUNTIME-0001
created_at: YYYY-MM-DDTHH:MM:SS
updated_at: YYYY-MM-DDTHH:MM:SS
version: V1.0
```

## Status

Draft

## Owner

AI Runtime Center

## Notes

Execution Context is a Runtime Core object. It references Context Framework but does not modify Context Framework.
