---
id: ARCH-EXEC-MULTI-STUDIO-0001
title: Multi Studio Coordination
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-EXEC-LAYER-0001
related:
  - 12_EXECUTIVE_LAYER/studio-selection.md
tags:
  - executive-layer
  - multi-studio
---

# Multi Studio Coordination

## Purpose

This document defines rules for coordinating multiple Studios.

## Scope

This applies when one business event requires more than one Studio.

## Allowed Multi-Studio Combinations

| Combination | Use Case |
|---|---|
| Packaging + Brand | Packaging expression affects brand language or identity. |
| Packaging + Product | Packaging affects product claims, formula presentation, or usage. |
| Product + Factory | Product change affects factory quality, feasibility, or production. |
| Operation + Brand | Review or operation trend affects brand expression. |
| Operation + Packaging | Review or operation trend affects packaging clarity or expectations. |

## Prohibited Behavior

1. Studio may not independently call another Studio.
2. Studio may not bypass Executive routing.
3. Studio may not expand scope without Executive approval.
4. Cross-Studio conflict must return to Executive.

## Coordination Rule

All cross-Studio coordination must return to Executive.

Executive then re-routes, updates owner, updates plan, and records dependencies.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0014.

