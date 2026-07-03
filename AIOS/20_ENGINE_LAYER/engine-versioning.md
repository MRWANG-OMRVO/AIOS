---
id: ENGINE-LAYER-0022-VERSION
title: Engine Versioning
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ENGINE-LAYER-0022
related: []
tags:
  - engine-versioning
---

# Engine Versioning

## Purpose

This document defines versioning rules for Engine Layer assets.

## Version Types

| Version Type | Condition |
|---|---|
| Major | Execution contract, routing model, or boundary changes in a non-compatible way. |
| Minor | New compatible execution status, error, dependency rule, or schema field is added. |
| Patch | Clarification, typo fix, or non-behavioral wording update. |
| Deprecated | Engine version is no longer recommended for new use. |
| Archive | Engine version is preserved for historical traceability only. |

## Version Rules

1. Engine version must be explicit in input and output schemas.
2. Major version changes require architecture review.
3. Minor version changes must remain backward compatible.
4. Patch changes must not change execution meaning.
5. Deprecated versions must preserve compatibility policy.
6. Archived versions must not be used for new execution.

## Version Record

Engine version records must include:

1. Version.
2. Change reason.
3. Change type.
4. Compatibility impact.
5. Reviewer.
6. Approval.
7. Date.

## Status

Draft

## Owner

AIOS Core

## Notes

Versioning does not create Engine Instance.
