---
id: CONTEXT-0001-REFERENCE
title: Context Reference
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - CONTEXT-0001-FRAMEWORK
related:
  - OBJ-REGISTRY-0001-REFERENCE
tags:
  - context-reference
---

# Context Reference

## Purpose

This document defines how Enterprise Context references objects, repositories, workflows, stages, departments, roles, and versions.

## Reference Chain

```text
Context
  -> Object Registry
  -> Repository Reference
  -> Workflow
  -> Stage
  -> Capability
```

## Reference Types

| Reference Type | Purpose |
|---|---|
| Object Reference | Links Context to Enterprise Object Registry. |
| Repository Reference | Links Context to approved repository source through Object Registry. |
| Workflow Reference | Links Context to active Workflow. |
| Stage Reference | Links Context to active Stage. |
| Project Reference | Links Context to active Project. |
| Department Reference | Links Context to current Department. |
| Role Reference | Links Context to current Role. |
| Version Reference | Links Context to current version or baseline. |

## Reference Rules

1. Context must not construct Repository path directly.
2. Repository Reference must come from Object Registry.
3. Workflow Reference must identify current Workflow before execution.
4. Stage Reference must identify current Stage before stage execution.
5. Version Reference must be explicit when restoring context.
6. Role Reference must be available when permission or decision scope matters.
7. Context Reference must be traceable.

## Reference Request Template

```yaml
context_id: CTX-0001
reference_request_id: CTX-REF-0001
reference_type: Object Reference
canonical_id: PRODUCT
access_purpose: Restore Runtime Context
current_version: V1.0
request_source: AIOS Runtime
status: Pending
```

## Status

Draft

## Owner

AIOS Core

## Notes

Context Reference defines reference behavior only. It does not modify referenced systems.
