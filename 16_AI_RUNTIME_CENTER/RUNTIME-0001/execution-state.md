---
id: RUNTIME-0001-STATE
title: Execution State
version: V1.0
status: Draft
owner: AI Runtime Center
department: 16 AI Runtime Center
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - RUNTIME-0001-CORE
  - RUNTIME-0001-CONTEXT
related:
  - AIOS/21_RUNTIME_LAYER/runtime-state-machine.md
tags:
  - execution-state
  - runtime-state
---

# Execution State

## Purpose

This document defines Execution State for AI Runtime Core.

Execution State makes every runtime step explicit, traceable, recoverable, and auditable.

## Definition

Execution State is the formal state of one execution request inside Runtime Core.

Runtime Core must maintain Execution State from request intake through result closure.

## State Model

| State | Definition |
|---|---|
| Requested | Execution request has entered Runtime Core. |
| ContextRestoring | Runtime is restoring Execution Context. |
| ContextRestored | Execution Context is restored or created. |
| ProjectLoaded | Project reference is loaded. |
| WorkflowLoaded | Workflow reference is loaded. |
| StageResolved | Current stage is resolved. |
| CapabilityResolved | Capability is resolved for stage execution. |
| AtomicCapabilityResolved | Atomic Capability is resolved for executable unit. |
| ObjectResolved | Object reference is resolved. |
| Queued | Execution is waiting in Execution Queue. |
| Ready | Execution is ready to run. |
| Running | Runtime is executing through approved binding. |
| RepositoryUpdating | Runtime is issuing controlled Repository update instruction. |
| StageAdvancing | Runtime is resolving next stage. |
| Completed | Execution completed successfully. |
| Waiting | Execution is waiting for dependency, approval, or external input. |
| Paused | Execution is paused. |
| Retrying | Runtime is retrying a recoverable execution. |
| Cancelled | Execution was cancelled. |
| Failed | Execution failed. |
| Blocked | Execution cannot proceed due to boundary, dependency, or validation issue. |

## Standard Flow

```text
Requested
  -> ContextRestoring
  -> ContextRestored
  -> ProjectLoaded
  -> WorkflowLoaded
  -> StageResolved
  -> CapabilityResolved
  -> AtomicCapabilityResolved
  -> ObjectResolved
  -> Queued
  -> Ready
  -> Running
  -> RepositoryUpdating
  -> StageAdvancing
  -> Completed
```

## Waiting Flow

```text
Running
  -> Waiting
  -> Ready
  -> Running
```

## Retry Flow

```text
Running
  -> Failed
  -> Retrying
  -> Ready
  -> Running
```

## Blocked Flow

```text
ContextRestoring
  -> Blocked

ProjectLoaded
  -> Blocked

WorkflowLoaded
  -> Blocked

StageResolved
  -> Blocked

CapabilityResolved
  -> Blocked

AtomicCapabilityResolved
  -> Blocked

ObjectResolved
  -> Blocked

RepositoryUpdating
  -> Blocked
```

## Terminal States

Terminal states are:

1. Completed
2. Cancelled
3. Failed
4. Blocked

Terminal state records must include Execution Result.

## State Transition Rules

1. Runtime Core must not execute without ContextRestored state.
2. Runtime Core must not resolve Workflow before ProjectLoaded state.
3. Runtime Core must not resolve Stage before WorkflowLoaded state.
4. Runtime Core must not resolve Capability before StageResolved state.
5. Runtime Core must not resolve Atomic Capability before CapabilityResolved state.
6. Runtime Core must not resolve Object before AtomicCapabilityResolved state.
7. Runtime Core must not update Repository before Running state produces an approved output.
8. Runtime Core must not move from Completed to Running in the same Session.
9. Runtime Core must not move from Cancelled, Failed, or Blocked to Running without a new Session or approved retry.
10. Every transition must preserve Context ID, Session ID, Queue ID when available, and Trace ID.

## State Record

| Field | Required | Description |
|---|---|---|
| State ID | Yes | Unique state record identifier. |
| Context ID | Yes | Related Execution Context. |
| Session ID | Yes | Related Execution Session. |
| Previous State | Optional | Previous execution state. |
| Current State | Yes | Current execution state. |
| Transition Reason | Yes | Reason for state change. |
| Actor | Yes | Runtime actor or system controller. |
| Timestamp | Yes | State transition timestamp. |
| Trace ID | Yes | Runtime trace identifier. |
| Version | Yes | State schema version. |

## Status

Draft

## Owner

AI Runtime Center

## Notes

Execution State is controlled by Runtime Core only. It does not modify Workflow stage definitions or Capability status definitions.
