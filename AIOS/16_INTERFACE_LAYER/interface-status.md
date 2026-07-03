---
id: ARCH-IF-STATUS-0001
title: Interface Status
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-IF-LAYER-0001
related:
  - 16_INTERFACE_LAYER/interface-output-schema.md
tags:
  - interface-layer
  - status
---

# Interface Status

## Purpose

This document defines standard Interface statuses.

## Scope

These statuses apply to Interface requests and responses.

## Status Values

| Status | Definition |
|---|---|
| Pending | Request has been created but not started. |
| Running | Request is being processed. |
| Completed | Request completed successfully. |
| Rejected | Request was rejected by validation, review, or policy. |
| Failed | Request failed during handling. |
| Blocked | Request cannot continue because a dependency or approval is missing. |
| Needs Review | Request requires review before continuation. |
| Cancelled | Request was cancelled before completion. |
| Archived | Request is preserved for history and no longer active. |

## Rules

1. Every Interface output must include a status.
2. Failed and Rejected statuses must include reason when available.
3. Archived status must preserve traceability.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0018.

