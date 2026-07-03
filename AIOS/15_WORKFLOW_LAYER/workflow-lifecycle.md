---
id: ARCH-WF-LIFE-0001
title: Workflow Lifecycle
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-WF-LAYER-0001
related:
  - 02_INFRASTRUCTURE/lifecycle-standard.md
tags:
  - workflow-layer
  - lifecycle
---

# Workflow Lifecycle

## Purpose

This document defines lifecycle states for Workflow Layer assets.

## Scope

This lifecycle applies to workflow definitions and workflow standards.

## Lifecycle

```text
Draft
  ↓
Planning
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
| Draft | Initial workflow concept or process draft. |
| Planning | Business need, owner, stages, and dependencies are planned. |
| Review | Workflow is reviewed for boundary, quality, and compatibility. |
| Approved | Workflow is approved as a valid process definition. |
| Released | Workflow is available for Studio reference. |
| Deprecated | Workflow is replaced or no longer recommended. |
| Archived | Workflow is preserved for historical traceability only. |

## Rules

1. Draft must precede Planning.
2. Planning must precede Review.
3. Review must precede Approved.
4. Approved must precede Released.
5. Deprecated workflows must preserve replacement notes.
6. Archived workflows must remain traceable.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0017.

