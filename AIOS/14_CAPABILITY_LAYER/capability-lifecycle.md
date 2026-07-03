---
id: ARCH-CAP-LIFE-0001
title: Capability Lifecycle
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-CAP-LAYER-0001
related:
  - 02_INFRASTRUCTURE/lifecycle-standard.md
tags:
  - capability-layer
  - lifecycle
---

# Capability Lifecycle

## Purpose

This document defines the lifecycle for Capability Layer assets.

## Scope

This lifecycle applies to capability definitions and capability standards.

## Lifecycle

```text
Draft
  ↓
Planning
  ↓
Design
  ↓
Review
  ↓
Approved
  ↓
Released
  ↓
Deprecated
  ↓
Archived
```

## Stage Definitions

| Stage | Definition |
|---|---|
| Draft | Initial capability concept or standard draft. |
| Planning | Scope, owner, dependencies, and intended use are planned. |
| Design | Interface, inputs, outputs, dependencies, and quality standard are designed. |
| Review | Capability is reviewed through required gates. |
| Approved | Capability is approved as a valid standard. |
| Released | Capability is available for Studio reference. |
| Deprecated | Capability is replaced or no longer recommended. |
| Archived | Capability is preserved for historical traceability only. |

## Rules

1. Draft must precede Planning.
2. Planning must precede Design.
3. Design must precede Review.
4. Review must precede Approved.
5. Approved must precede Released.
6. Deprecated capabilities must preserve replacement notes.
7. Archived capabilities must remain traceable.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0016.

