---
id: CONTEXT-0001-OBJECT
title: Context Object Model
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - CONTEXT-0001-FRAMEWORK
related:
  - OBJ-REGISTRY-0001
tags:
  - context-object
  - object-model
---

# Context Object Model

## Purpose

This document defines the standard Context Object.

## Context Object Fields

| Field | Required | Description |
|---|---|---|
| Context ID | Yes | Unique context identifier. |
| Context Type | Yes | Approved context type. |
| Owner | Yes | User, role, department, or system owner of the context. |
| Related Object | Optional | Related Enterprise Object from Object Registry. |
| Repository Reference | Optional | Repository reference resolved through Object Registry. |
| Current Version | Yes | Current version or baseline. |
| Current Workflow | Optional | Active workflow. |
| Current Stage | Optional | Active workflow stage. |
| Current Project | Optional | Active project. |
| Current Department | Optional | Active department. |
| Status | Yes | Current context status. |

## Context Object Template

```yaml
context_id: CTX-0001
context_type: Workflow Context
owner: AIOS Core
related_object:
  object_id: OBJ-WF-0001
  canonical_id: WORKFLOW
repository_reference: null
current_version: V1.0
current_workflow: WF-0001
current_stage: STAGE-0001
current_project: null
current_department: AIOS Core
status: Active
```

## Context Status Values

Context Status must be one of:

1. `Draft`
2. `Active`
3. `Restored`
4. `Running`
5. `Paused`
6. `Completed`
7. `Blocked`
8. `Archived`

## Object Model Rules

1. Context ID must be unique.
2. Context Type must use approved Context Type.
3. Related Object must reference Object Registry when present.
4. Repository Reference must be registry-resolved.
5. Current Version must be explicit.
6. Current Workflow and Stage must be explicit before Workflow execution.
7. Context Status must control Runtime readiness.

## Status

Draft

## Owner

AIOS Core

## Notes

Context Object Model defines schema only. It does not create business data.
