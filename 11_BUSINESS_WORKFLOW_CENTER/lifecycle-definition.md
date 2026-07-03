---
id: LIFECYCLE-DEF-0001
title: Lifecycle Definition
version: V1.0
status: Approved
owner: Business Workflow Center
reviewer: CEO Office
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - WORKFLOW-0003
tags:
  - lifecycle-definition
  - governance-only
---

# Lifecycle Definition

## Purpose

This document defines what Lifecycle means in AIOS Enterprise and how Lifecycle relates to Workflow.

## Lifecycle Definition

Lifecycle is the governed state model for a long-term business object.

Lifecycle defines how an enterprise object moves through long-term states, what criteria allow entry and exit, what workflows may operate within the lifecycle, and what references are required for governance.

Lifecycle does not execute work by itself.

## Lifecycle Is Above Workflow

Lifecycle is the parent governance structure for Workflow.

Workflow must belong to one Lifecycle.

Workflow can coordinate business work inside a lifecycle status or across lifecycle status transitions.

## Lifecycle Is Not Workflow Object

Lifecycle is not part of the Workflow Object Model.

Lifecycle does not replace Workflow, Stage, Deliverable, or Gate.

Lifecycle provides the upper-level context that a Workflow references.

## Standard Lifecycle Status

All future Lifecycle definitions must start from the standard status set:

| Status | Definition |
|---|---|
| Planning | Lifecycle object is being prepared, scoped, or assessed. |
| Active Development | Lifecycle object is being actively built, developed, configured, or prepared. |
| Validation | Lifecycle object is under review, testing, approval, or readiness confirmation. |
| Released | Lifecycle object is approved for formal business use, launch, or publication. |
| Growth | Lifecycle object is expanding, scaling, gaining adoption, or accumulating business value. |
| Optimization | Lifecycle object is being improved for quality, cost, performance, conversion, or efficiency. |
| Maintenance | Lifecycle object is stable and maintained for continuity, compliance, and operational quality. |
| Deprecated | Lifecycle object remains visible but should not be used for new business activity. |
| Archived | Lifecycle object is retired and retained only for history, audit, or reference. |

## Status Subset Rule

A Lifecycle may use a subset of the standard status set when:

1. The excluded statuses are documented.
2. The reason for exclusion is documented.
3. Entry and exit criteria remain complete.
4. Workflow references remain valid.
5. Governance approval confirms the subset.

## Lifecycle Entry Criteria

Entry Criteria define what must be true before a lifecycle may begin or enter a specific status.

Entry Criteria must be observable, reviewable, and linked to related workflow or repository references when applicable.

## Lifecycle Exit Criteria

Exit Criteria define what must be true before a lifecycle may leave a status, move to another status, become Deprecated, or become Archived.

Exit Criteria must be measurable and must not rely on undocumented judgment.

## Relationship Rule

The approved relationship is:

```text
Enterprise -> Lifecycle -> Workflow -> Stage -> Deliverable -> Gate
```

Workflow may reference Lifecycle, but Workflow Foundation files are not modified by this task.

