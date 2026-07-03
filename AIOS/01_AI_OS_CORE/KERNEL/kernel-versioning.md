---
id: KERNEL-0001-VERSIONING
title: AIOS Kernel Versioning
version: V1.0
status: Released
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - KERNEL-0001-DEFINITION
related:
  - KERNEL-0001-CHANGE
tags:
  - kernel-versioning
---

# AIOS Kernel Versioning V1.0

## Purpose

This document defines AIOS Kernel versioning rules.

## Current Kernel Version

AIOS Kernel Version:

`V1.0 Released`

Foundation Status:

`Foundation Closed`

## Version Rule

Kernel can only change through:

`Major Version Upgrade`

## Version Types

| Version Type | Kernel Policy |
|---|---|
| Major | Allowed through AIOS Core architecture review and release approval. |
| Minor | Not allowed for Kernel Object change. |
| Patch | Not allowed for Kernel Object change. |
| Deprecated | Allowed only as part of Major Version Upgrade path. |
| Archived | Allowed only after replacement Kernel version is released. |

## Major Version Upgrade Conditions

Major Version Upgrade is required when changing:

1. Kernel Object list.
2. Kernel Object identity rule.
3. Kernel Object boundary.
4. Runtime Interface definition.
5. Object Registry foundation rule.
6. Capability Atomic Layer foundation rule.
7. Kernel change policy.

## Version Record Template

```yaml
kernel_version: V1.0
release_status: Released
foundation_status: Foundation Closed
change_policy: Major Version Upgrade Only
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
```

## Status

Released

## Owner

AIOS Core

## Notes

Kernel versioning governs Kernel only.
