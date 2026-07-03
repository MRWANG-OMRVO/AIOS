---
id: ARCH-EXEC-WORKFLOW-0001
title: Executive Workflow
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
  - workflow
---

# Executive Workflow

## Purpose

This document defines the standard Executive workflow.

## Scope

This workflow is used to move a business event from intake to classification, routing, review, approval, and close.

## Workflow

```text
Business Event
  ↓
Executive Intake
  ↓
Business Classification
  ↓
Priority Evaluation
  ↓
Risk Evaluation
  ↓
Studio Selection
  ↓
Execution Plan
  ↓
Studio Routing
  ↓
Review
  ↓
Approval
  ↓
Close
```

## Stage Rules

| Stage | Rule |
|---|---|
| Business Event | Must have a source and basic context. |
| Executive Intake | Must capture input type and requester. |
| Business Classification | Must classify the business domain. |
| Priority Evaluation | Must assign P0-P3 priority. |
| Risk Evaluation | Must identify business, brand, compliance, factory, finance, or knowledge risk. |
| Studio Selection | Must select one Studio, multiple Studios, Knowledge, or No Action. |
| Execution Plan | Must define owner, deadline, dependencies, and approval need. |
| Studio Routing | Must route through Executive, not Studio-to-Studio self-routing. |
| Review | Must verify output against routing request. |
| Approval | Must confirm approval path before close. |
| Close | Must record final status and any memory requirement. |

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0014.

