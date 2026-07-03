---
id: ARCH-EVENT-ROUTING-0001
title: Event Routing
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-EVENT-SYSTEM-0001
related:
  - 12_EXECUTIVE_LAYER/executive-routing.md
tags:
  - event-system
  - routing
---

# Event Routing

## Purpose

This document defines the AIOS Event routing path.

## Scope

Event Routing applies to all events moving through AIOS communication layers.

## Routing Path

```text
Executive
  ↓
Studio
  ↓
Capability
  ↓
Project
  ↓
Knowledge
  ↓
Archive
```

## Routing Rules

1. Executive receives and classifies business events.
2. Studio receives routed events from Executive.
3. Capability may be referenced or called only through approved routing.
4. Project receives event context when project work is required.
5. Knowledge receives event output when knowledge preservation is required.
6. Archive preserves completed or rejected event history.
7. Studio must not directly call another Studio.
8. Cross-Studio events must return to Executive for re-routing.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0015.

