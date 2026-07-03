---
id: ENGINE-LAYER-0022-STATUS
title: Engine Status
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
  - engine-status
  - execution-state
  - execution-error
---

# Engine Status

## Purpose

This document defines Engine execution state, status, and error categories.

## Execution State

| State | Definition |
|---|---|
| Created | Execution context has been created. |
| Validating | Engine is validating input and Interface contract. |
| Ready | Execution is ready to start. |
| Running | Execution is in progress. |
| Waiting | Execution is waiting for dependency or review. |
| Blocked | Execution cannot continue due to missing requirement. |
| Completed | Execution completed successfully. |
| Failed | Execution failed. |
| Cancelled | Execution was cancelled before completion. |
| Archived | Execution record has been archived. |

## Execution Error

| Error Category | Definition |
|---|---|
| Input Missing | Required input is missing. |
| Invalid Decision | Executive Decision is missing, invalid, or not approved. |
| Workflow Missing | Required Workflow cannot be found or read. |
| Capability Missing | Required Capability reference is missing. |
| Capability Failure | Capability call failed or returned invalid output. |
| Interface Validation Error | Input or output does not match Interface schema. |
| Dependency Mismatch | Required dependency is unavailable or incompatible. |
| Permission Error | Execution is not allowed by policy or approval. |
| Timeout | Execution exceeded allowed time. |
| Unknown | Error category cannot be determined. |

## Status Rules

1. Every execution must have one current state.
2. Every failure must include an error category.
3. Blocked execution must include recovery suggestion.
4. Completed execution must include Execution Result.
5. Archived execution must preserve traceability.

## Status

Draft

## Owner

AIOS Core

## Notes

This document defines status vocabulary only.
