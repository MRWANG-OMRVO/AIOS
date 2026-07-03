---
id: ARCH-WF-REVIEW-0001
title: Workflow Review
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-WF-LAYER-0001
related:
  - 15_WORKFLOW_LAYER/workflow-quality-standard.md
tags:
  - workflow-layer
  - review
---

# Workflow Review

## Purpose

This document defines Workflow review requirements.

## Scope

Workflow Review applies before Workflow Approval and Release.

## Review Gates

| Gate | Focus | Exit Criteria |
|---|---|---|
| Requirement | Business need, owner, and scope. | Need and boundary are clear. |
| Stage Design | Stages, sequence, input, output. | Process order is complete. |
| Decision Point | Decision moments and responsible roles. | Decision points are explicit. |
| Review Gate | Required review moments. | Review gates are clear. |
| Capability Reference | Called capabilities and dependency direction. | Capability references are valid. |
| Quality | Reuse, traceability, compatibility, and versioning. | Quality criteria are met. |

## Rules

1. Workflow cannot be approved without clear stages.
2. Workflow cannot be approved without Decision Points where needed.
3. Workflow cannot be approved if it directly depends on Engine, Agent, Automation, or Runtime.
4. Failed review returns Workflow to Planning or Draft.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0017.

