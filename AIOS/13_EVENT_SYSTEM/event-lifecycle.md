---
id: ARCH-EVENT-LIFE-0001
title: Event Lifecycle
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-EVENT-SYSTEM-0001
related:
  - 13_EVENT_SYSTEM/event-routing.md
tags:
  - event-system
  - lifecycle
---

# Event Lifecycle

## Purpose

This document defines the AIOS Event workflow and lifecycle states.

## Scope

This lifecycle applies to all AIOS events.

## AIOS Event Workflow

```text
Business Event
  ↓
Create Event
  ↓
Validate Event
  ↓
Executive Receive
  ↓
Executive Decision
  ↓
Studio Routing
  ↓
Studio Execute
  ↓
Publish Result Event
  ↓
Archive
```

## Event Lifecycle States

| Status | Definition |
|---|---|
| Created | Event has been created but not validated. |
| Validated | Event schema, source, and evidence have been checked. |
| Queued | Event is waiting for routing or handling. |
| Routed | Event has been routed to a target. |
| Executing | Target is actively handling the event. |
| Completed | Event has been completed and output is available. |
| Rejected | Event has been rejected with reason. |
| Archived | Event is preserved for historical traceability. |

## Transition Rules

1. Created must precede Validated.
2. Validated must precede Queued or Rejected.
3. Queued must precede Routed.
4. Routed must precede Executing.
5. Executing must precede Completed or Rejected.
6. Completed and Rejected must eventually be Archived.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0015.

