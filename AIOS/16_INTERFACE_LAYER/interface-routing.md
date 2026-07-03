---
id: ARCH-IF-ROUTING-0001
title: Interface Routing
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-IF-LAYER-0001
related:
  - 15_WORKFLOW_LAYER/workflow-routing.md
  - 14_CAPABILITY_LAYER/capability-routing.md
tags:
  - interface-layer
  - routing
---

# Interface Routing

## Purpose

This document defines Interface routing path.

## Scope

This routing applies to communication between Workflow, Interface, Capability, Engine, Agent, Automation, and Runtime.

## Routing Path

```text
Workflow
  ↓
Interface
  ↓
Capability
  ↓
Engine
  ↓
Agent
  ↓
Automation
  ↓
Runtime
```

## Rules

1. Workflow communicates through Interface.
2. Interface routes to Capability.
3. Capability may route to Engine in future layers.
4. Engine may route to Agent in future layers.
5. Agent may route to Automation in future layers.
6. Interface does not implement downstream layers.
7. Interface routing must remain traceable.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0018.

