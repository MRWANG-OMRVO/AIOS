---
id: RUNTIME-LAYER-0023-ERROR
title: Runtime Error
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - RUNTIME-LAYER-0023
related: []
tags:
  - runtime-error
---

# Runtime Error

## Purpose

This document defines Runtime Error categories and required error record fields.

## Runtime Error Categories

| Error Category | Definition |
|---|---|
| Context Error | Runtime Context is missing, invalid, or inconsistent. |
| Session Error | Runtime Session is missing, invalid, expired, or failed. |
| Queue Error | Queue item is missing, invalid, blocked, or corrupted. |
| Scheduler Error | Scheduler cannot select or route execution. |
| State Transition Error | Runtime state transition is invalid. |
| Timeout Error | Timeout condition occurred. |
| Recovery Error | Recovery failed or is not allowed. |
| Retry Error | Retry failed, exceeded limit, or is not allowed. |
| Dependency Error | Required dependency is unavailable or incompatible. |
| Permission Error | Runtime action is not allowed. |
| Unknown | Error category cannot be determined. |

## Error Record Fields

| Field | Required | Description |
|---|---|---|
| Error ID | Yes | Unique runtime error identifier. |
| Error Category | Yes | Runtime error category. |
| Context ID | Optional | Related Context ID. |
| Session ID | Optional | Related Session ID. |
| Queue ID | Optional | Related Queue ID. |
| Current State | Optional | Runtime state when error occurred. |
| Root Cause | Yes | Known or suspected root cause. |
| Recoverable | Yes | Whether recovery is allowed. |
| Retry Allowed | Yes | Whether retry is allowed. |
| Recovery Suggestion | Optional | Suggested recovery action. |
| Timestamp | Yes | Error timestamp. |
| Version | Yes | Runtime error schema version. |

## Error Rules

1. Every runtime failure must create an error record.
2. Recoverable errors must reference Recovery Policy.
3. Retryable errors must reference Retry Policy.
4. Unknown errors must be reviewed before retry.
5. Runtime errors must not be hidden by Scheduler or Queue.

## Status

Draft

## Owner

AIOS Core

## Notes

Runtime error standard does not create error handling implementation.
