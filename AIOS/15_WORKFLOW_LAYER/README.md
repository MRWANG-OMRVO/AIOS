---
id: ARCH-WF-LAYER-0001
title: AIOS Workflow Layer
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-META-STD-001
related:
  - 14_CAPABILITY_LAYER/README.md
  - 12_EXECUTIVE_LAYER/README.md
  - 13_EVENT_SYSTEM/README.md
tags:
  - workflow-layer
  - architecture
  - framework
---

# AIOS Workflow Layer V1

## Purpose

This directory defines AIOS Workflow Layer Architecture V1.

Workflow Layer is the shared business process layer for all AIOS Studios.

## Scope

Workflow Layer defines business execution order, stages, inputs, outputs, decision points, review gates, and capability call sequence.

It does not define business capability, engine logic, agent behavior, or automation.

## Framework Files

| File | Purpose |
|---|---|
| `workflow-architecture.md` | Defines Workflow Layer architecture and boundary. |
| `workflow-lifecycle.md` | Defines Workflow lifecycle. |
| `workflow-definition.md` | Defines what a Workflow describes and excludes. |
| `workflow-routing.md` | Defines Studio-to-Workflow-to-Capability routing. |
| `workflow-review.md` | Defines Workflow review rules. |
| `workflow-versioning.md` | Defines Workflow versioning. |
| `workflow-quality-standard.md` | Defines Workflow quality standard. |
| `workflow-dependency.md` | Defines allowed and prohibited dependencies. |

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0017.

