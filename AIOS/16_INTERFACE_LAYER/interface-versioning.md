---
id: ARCH-IF-VERSION-0001
title: Interface Versioning
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-IF-LAYER-0001
related:
  - 02_INFRASTRUCTURE/metadata-standard.md
tags:
  - interface-layer
  - versioning
---

# Interface Versioning

## Purpose

This document defines versioning rules for Interface Layer assets.

## Scope

This applies to Interface schemas and protocol definitions.

## Version Types

| Version Type | Definition |
|---|---|
| Major | Breaking protocol, schema, status, or routing change. |
| Minor | Compatible new field, status, error category, or rule. |
| Patch | Typo, formatting, clarification, or non-breaking correction. |
| Deprecated | Interface is no longer recommended for use. |
| Archive | Interface is preserved for historical reference only. |

## Rules

1. Version must be included in input and output schema.
2. Major changes must be reviewed before release.
3. Minor changes must preserve backward compatibility.
4. Deprecated interfaces must identify replacement when available.
5. Archived interfaces must remain readable.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0018.

