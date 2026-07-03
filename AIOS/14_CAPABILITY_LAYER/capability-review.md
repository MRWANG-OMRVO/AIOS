---
id: ARCH-CAP-REVIEW-0001
title: Capability Review
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-CAP-LAYER-0001
related:
  - 14_CAPABILITY_LAYER/capability-quality-standard.md
tags:
  - capability-layer
  - review
---

# Capability Review

## Purpose

This document defines Capability Review gates.

## Scope

Capability Review applies before Capability Approval and Release.

## Review Gates

```text
Gate 1: Requirement
  ↓
Gate 2: Design
  ↓
Gate 3: Dependency
  ↓
Gate 4: Quality
  ↓
Gate 5: Approval
```

## Gate Definitions

| Gate | Focus | Exit Criteria |
|---|---|---|
| Gate 1 Requirement | Confirms need, scope, and owner. | Requirement is clear and non-duplicative. |
| Gate 2 Design | Confirms interface, inputs, outputs, and responsibilities. | Design is complete enough for reference. |
| Gate 3 Dependency | Confirms allowed dependencies and prohibits direct runtime dependency. | Dependency list is valid. |
| Gate 4 Quality | Confirms reusable, independent, composable, evidence-based, traceable, version-controlled, and cross-Studio compatible qualities. | Quality criteria are met. |
| Gate 5 Approval | Confirms capability may be registered or released. | Approval is recorded. |

## Rules

1. Gates must be completed in order.
2. Failed gate returns the capability to Design or Planning.
3. Approval cannot occur before Dependency and Quality gates pass.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0016.

