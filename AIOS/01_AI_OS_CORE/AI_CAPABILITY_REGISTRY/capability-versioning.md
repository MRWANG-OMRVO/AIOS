---
id: CAP-REGISTRY-0001-VERSION
title: Capability Versioning
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - CAP-REGISTRY-0001
related: []
tags:
  - capability-versioning
---

# Capability Versioning

## Purpose

This document defines versioning rules for AI Capability Registry.

## Version Types

| Version Type | Condition |
|---|---|
| Major | Capability object, contract, runtime map, or repository access model changes in a non-compatible way. |
| Minor | New compatible field, category, capability, workflow support, stage support, or runtime mapping is added. |
| Patch | Clarification, typo fix, or non-behavioral wording update. |
| Deprecated | Capability is no longer recommended for new workflow use. |
| Archived | Capability is preserved for history only. |

## Status Values

Capability Status must be one of:

1. `Draft`
2. `Review`
3. `Approved`
4. `Released`
5. `Deprecated`
6. `Archived`

## Version Rules

1. Capability Version must be explicit.
2. Contract Version must be explicit.
3. Runtime Map Version must be explicit.
4. Major changes require AIOS Core review.
5. Minor changes must remain backward compatible.
6. Patch changes must not change capability meaning.
7. Deprecated capabilities must retain compatibility guidance.
8. Archived capabilities must not be used by new Workflow.

## Version Record Template

```yaml
capability_id: CAP-PROD-0001
capability_name: Formula Generator
current_version: V1.0
change_type: Minor
change_reason: ""
contract_impact: None
runtime_impact: None
repository_access_impact: None
reviewer: AIOS Core
approval: Pending
date: YYYY-MM-DD
```

## Status

Draft

## Owner

AIOS Core

## Notes

Versioning governs registry changes only. It does not create Capability implementation.
