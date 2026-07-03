---
id: ARCH-CAP-VERSION-0001
title: Capability Versioning
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-CAP-LAYER-0001
related:
  - 02_INFRASTRUCTURE/metadata-standard.md
tags:
  - capability-layer
  - versioning
---

# Capability Versioning

## Purpose

This document defines versioning rules for Capability Layer assets.

## Scope

This applies to capability definitions and standards.

## Version Types

| Version Type | Definition |
|---|---|
| V1 | First stable major capability version. |
| Minor | Compatible expansion, added fields, or added rules. |
| Patch | Typo, formatting, clarification, or small correction. |
| Deprecated | Capability is no longer recommended for reference. |
| Archive | Capability is preserved for historical reference only. |

## Rules

1. Version must be recorded in metadata.
2. Minor changes must not break existing Studio references.
3. Patch changes must not change capability meaning.
4. Deprecated capabilities must identify replacement when available.
5. Archived capabilities must remain readable.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0016.

