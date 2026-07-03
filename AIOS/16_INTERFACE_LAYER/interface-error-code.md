---
id: ARCH-IF-ERROR-0001
title: Interface Error Code
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-IF-LAYER-0001
related:
  - 16_INTERFACE_LAYER/interface-status.md
tags:
  - interface-layer
  - error
---

# Interface Error Code

## Purpose

This document defines Interface error categories.

## Scope

These error categories apply to Interface requests and responses.

## Error Categories

| Error Category | Definition |
|---|---|
| Validation Error | Input, schema, status, or required field validation failed. |
| Business Error | Business rule or business context prevents continuation. |
| Capability Error | Capability reference, dependency, or response is invalid. |
| Engine Error | Future Engine layer error. |
| Agent Error | Future Agent layer error. |
| Dependency Error | Required dependency is missing, invalid, or unavailable. |
| Permission Error | Request lacks required permission or approval. |
| Timeout | Request exceeded expected handling time. |
| Unknown | Error cannot be classified. |

## Rules

1. Error category must be recorded when status is Failed or Rejected.
2. Unknown should be used only when no category fits.
3. Engine and Agent errors are reserved for future lower-layer references.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0018.

