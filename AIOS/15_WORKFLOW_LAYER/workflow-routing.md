---
id: ARCH-WF-ROUTING-0001
title: Workflow Routing
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-WF-LAYER-0001
related:
  - 14_CAPABILITY_LAYER/capability-routing.md
tags:
  - workflow-layer
  - routing
---

# Workflow Routing

## Purpose

This document defines how Workflow routes to Capability and future lower layers.

## Scope

This applies to Workflow references from Studio, Executive, Event, or other approved layers.

## Routing Chain

```text
Studio
  ↓
Workflow
  ↓
Capability
  ↓
Engine (Future)
  ↓
Agent (Future)
  ↓
Automation (Future)
```

## Rules

1. Studio may reference Workflow.
2. Workflow may call Capability.
3. Workflow must not directly call Engine.
4. Workflow must not directly call Agent.
5. Workflow must not directly call Automation.
6. Future Engine, Agent, and Automation references must remain below Capability.
7. Workflow routing must remain traceable.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0017.

