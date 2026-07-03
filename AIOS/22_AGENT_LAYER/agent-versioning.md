---
id: AGENT-LAYER-0024-VERSION
title: Agent Versioning
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - AGENT-LAYER-0024
related: []
tags:
  - agent-versioning
---

# Agent Versioning

## Purpose

This document defines versioning rules for Agent Layer assets.

## Version Types

| Version Type | Condition |
|---|---|
| Major | Decision model, routing model, boundary, or output contract changes in a non-compatible way. |
| Minor | New compatible input field, output field, risk category, routing type, or reasoning field is added. |
| Patch | Clarification, typo fix, or non-behavioral wording update. |
| Deprecated | Agent version is no longer recommended for new use. |
| Archive | Agent version is preserved for historical traceability only. |

## Version Rules

1. Agent version must be explicit in input and output schemas.
2. Major version changes require architecture review.
3. Minor version changes must remain backward compatible.
4. Patch changes must not change decision meaning.
5. Deprecated versions must preserve compatibility policy.
6. Archived versions must not be used for new decisions.

## Version Record

Agent version records must include:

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

Versioning does not create Agent instance.
