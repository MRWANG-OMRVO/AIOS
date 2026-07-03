---
id: ENGINE-LAYER-0022-OUTPUT
title: Engine Output Schema
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ENGINE-LAYER-0022
related:
  - 16_INTERFACE_LAYER
tags:
  - engine-output
  - schema
---

# Engine Output Schema

## Purpose

This document defines the standard Engine output protocol.

## Output Fields

| Field | Required | Description |
|---|---|---|
| Execution ID | Yes | Unique execution identifier. |
| Status | Yes | Final or current execution status. |
| Execution Result | Yes | Result produced by Engine coordination. |
| Capability Results | Optional | Results returned from each Capability call. |
| Interface Validation Result | Yes | Input and output validation result. |
| Execution Errors | Optional | Errors encountered during execution. |
| Evidence | Optional | Evidence preserved or generated through execution. |
| Review Required | Yes | Whether human or governance review is required. |
| Next Action | Optional | Next recommended system action. |
| Execution Time | Optional | Time consumed by execution. |
| Timestamp | Yes | Output creation time. |
| Version | Yes | Engine output schema version. |

## Execution Result

Execution Result must include:

1. Result status.
2. Completed steps.
3. Blocked steps.
4. Capability outputs.
5. Validation results.
6. Evidence links.
7. Next action.

## Output Rules

1. Every Engine output must include Status.
2. Every Engine output must include Execution Result.
3. Failed or blocked execution must include Execution Errors.
4. Engine output must be traceable to Execution ID and Executive Decision ID.
5. Engine must not output unapproved business decisions.

## Status

Draft

## Owner

AIOS Core

## Notes

This schema defines output only. It does not implement output generation.
