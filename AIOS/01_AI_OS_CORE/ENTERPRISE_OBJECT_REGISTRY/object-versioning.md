---
id: OBJ-REGISTRY-0001-VERSION
title: Object Versioning
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - OBJ-REGISTRY-0001
related: []
tags:
  - object-versioning
---

# Object Versioning

## Purpose

This document defines versioning rules for Enterprise Object Registry.

## Version Types

| Version Type | Condition |
|---|---|
| Major | Object field, canonical identity, reference contract, or discovery model changes in a non-compatible way. |
| Minor | New compatible object category, field, source, or reference metadata is added. |
| Patch | Clarification, typo fix, or non-behavioral wording update. |
| Deprecated | Object remains compatible but is no longer recommended for new runtime discovery. |
| Archived | Object is preserved for historical traceability only. |

## Object Status Values

Object Status must be one of:

1. `Draft`
2. `Review`
3. `Approved`
4. `Released`
5. `Deprecated`
6. `Archived`
7. `Reserved`

## Version Rules

1. Object Version must be explicit.
2. Reference Contract version must be compatible with Object Version.
3. Canonical ID must not change in Minor or Patch updates.
4. Major changes require AIOS Core review.
5. Deprecated objects must include compatibility guidance.
6. Archived objects must not be used for new runtime discovery.
7. Reserved objects must not be used for production discovery.

## Version Record Template

```yaml
object_id: OBJ-PRODUCT-0001
canonical_id: PRODUCT
object_name: Product
current_version: V1.0
change_type: Minor
change_reason: ""
reference_contract_impact: None
runtime_discovery_impact: None
repository_source_impact: None
reviewer: AIOS Core
approval: Pending
date: YYYY-MM-DD
```

## Status

Draft

## Owner

AIOS Core

## Notes

Object Versioning governs registry changes only.
