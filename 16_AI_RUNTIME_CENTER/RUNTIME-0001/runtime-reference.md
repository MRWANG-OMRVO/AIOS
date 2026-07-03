---
id: RUNTIME-0001-REFERENCE
title: Runtime Reference
version: V1.0
status: Draft
owner: AI Runtime Center
department: 16 AI Runtime Center
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - RUNTIME-0001-CORE
  - RUNTIME-0001-FLOW
related:
  - AIOS/21_RUNTIME_LAYER
  - AIOS/01_AI_OS_CORE/KERNEL
  - AIOS/01_AI_OS_CORE/ENTERPRISE_CONTEXT_FRAMEWORK
  - AIOS/01_AI_OS_CORE/AI_CAPABILITY_REGISTRY
tags:
  - runtime-reference
  - runtime-boundary
  - acceptance
---

# Runtime Reference

## Purpose

This document defines AI Runtime Core references, boundaries, and acceptance mapping.

## Reference Position

Runtime Core sits between execution request and all executable AIOS systems.

```text
Execution Request
  -> AI Runtime Core
  -> Context
  -> Project
  -> Workflow
  -> Stage
  -> Capability
  -> Atomic Capability
  -> Object
  -> Repository Update Instruction
  -> Execution Result
```

## Reference Map

| Runtime Need | Reference Source | Runtime Action | Modification Allowed |
|---|---|---|---|
| Kernel boundary | AIOS Kernel | Validate boundary. | No |
| Context restoration | Enterprise Context Framework | Restore or create Execution Context. | No source modification |
| Project scope | Project Center | Load Project reference. | No |
| Workflow route | Workflow Center or Workflow Registry | Load Workflow reference. | No |
| Stage execution point | Workflow stage definition | Resolve Stage. | No |
| Capability route | AI Capability Registry | Resolve Capability. | No |
| Executable unit | Atomic Capability Registry | Resolve Atomic Capability. | No |
| Business object | Business Object Center or Object Registry | Resolve Object. | No |
| Repository access | Repository reference | Issue update instruction. | No schema modification |
| Execution record | Runtime Core | Create state, session, queue, result. | Yes, Runtime records only |

## Runtime Boundary Rules

1. Runtime Core is the only execution entry.
2. Runtime Core may reference Kernel but must not modify Kernel.
3. Runtime Core may load Workflow but must not modify Workflow.
4. Runtime Core may resolve Capability but must not modify Capability.
5. Runtime Core may resolve Atomic Capability but must not modify Atomic Capability.
6. Runtime Core may resolve Object but must not redefine Object.
7. Runtime Core may issue Repository Update Instruction but must not redefine Repository.
8. Runtime Core may produce Execution Result.
9. Runtime Core must preserve traceability across every reference.
10. Runtime Core must block execution when any required reference is missing, invalid, unapproved, or incompatible.

## Runtime Records

Runtime Core owns these records:

1. Execution Context.
2. Execution State.
3. Execution Session.
4. Execution Queue.
5. Execution Result.
6. Runtime Trace.

Runtime Core does not own these definitions:

1. Kernel.
2. Workflow.
3. Repository.
4. Capability.
5. Atomic Capability.
6. Project.
7. Business Object.
8. Organization.

## Runtime Entry Rule

The following paths are allowed:

```text
Request -> Runtime Core -> Workflow
Request -> Runtime Core -> Capability
Request -> Runtime Core -> Atomic Capability
Request -> Runtime Core -> Object
Request -> Runtime Core -> Repository Update Instruction
```

The following paths are prohibited:

```text
Request -> Workflow
Request -> Capability
Request -> Atomic Capability
Request -> Repository
Workflow -> Repository
Capability -> Repository
Atomic Capability -> Repository
Agent -> Repository
Automation -> Repository
Generator -> Repository
```

Repository access must be mediated by Runtime Core and approved runtime binding.

## Gap Closure Mapping

| Simulation Gap | Runtime Core Response |
|---|---|
| GAP-001 Capability Runtime | Runtime resolves Capability and Atomic Capability only through approved runtime binding. |
| GAP-002 Context Runtime Binding | Runtime starts with Restore Context and blocks execution when restoration fails. |
| GAP-003 Object Registry Discoverability | Runtime resolves Object before execution and must not bypass registry rules. |
| GAP-004 Repository Instantiation | Runtime issues controlled Repository Update Instruction instead of direct schema changes. |
| GAP-005 Decision Execution | Runtime can treat approval and decision requirements as Waiting, Blocked, or Next Stage conditions. |
| GAP-010 Simulation Automation | Runtime provides traceable state, session, queue, and result records for repeatable simulation or replay. |

## Acceptance Mapping

| Acceptance Requirement | Runtime Core Evidence |
|---|---|
| AI Runtime Core established | `runtime-core.md` defines Runtime Core as execution control framework. |
| Execution Flow established | `execution-flow.md` defines mandatory execution sequence. |
| Runtime is only AIOS execution entry | `runtime-core.md` and `runtime-reference.md` prohibit direct execution bypass. |
| Execution Context established | `execution-context.md` defines context object and restoration rules. |
| Execution State established | `execution-state.md` defines state model and transition rules. |
| Execution Session established | `execution-session.md` defines session lifecycle and records. |
| Execution Queue established | `execution-session.md` defines queue fields, status, and rules. |
| Execution Result established | `execution-session.md` defines result fields and terminal rules. |
| Kernel not modified | Runtime boundary declares reference-only Kernel use. |
| Workflow not modified | Runtime boundary declares reference-only Workflow use. |
| Repository not modified | Runtime boundary declares instruction-only Repository update. |
| Capability not modified | Runtime boundary declares reference-only Capability use. |

## Status

Draft

## Owner

AI Runtime Center

## Notes

Runtime Reference closes the architectural gap identified by Simulation Gap Analysis at the framework level. It does not claim production implementation of a running runtime service.
