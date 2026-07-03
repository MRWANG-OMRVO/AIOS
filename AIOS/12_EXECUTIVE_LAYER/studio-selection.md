---
id: ARCH-EXEC-STUDIO-0001
title: Studio Selection Rules
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-EXEC-LAYER-0001
related:
  - 12_EXECUTIVE_LAYER/executive-routing.md
tags:
  - executive-layer
  - studio-selection
---

# Studio Selection Rules

## Purpose

This document defines how Executive Layer selects a Studio.

## Scope

These rules apply to Executive routing decisions.

## Selection Rules

| Business Classification | Route To |
|---|---|
| Packaging Issue | Packaging Studio |
| Product Formula | Product Studio |
| Review Trend | Operation Studio |
| Factory Quality | Factory Studio |
| Brand Language | Brand Studio |
| Financial Risk | Finance Studio |
| Knowledge Change | Knowledge |

## No Action Rule

Route to `No Action` when:

1. The input has no clear business relevance.
2. The issue is already resolved.
3. There is insufficient evidence and no risk.
4. The request is outside current AIOS scope.

## Selection Requirements

1. Studio selection must follow business classification.
2. Multi-Studio routing must follow Multi Studio Coordination.
3. Studio cannot self-route to another Studio.
4. Unclear routing must return to Executive for classification.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0014.

