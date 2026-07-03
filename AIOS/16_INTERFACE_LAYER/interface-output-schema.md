---
id: ARCH-IF-OUTPUT-0001
title: Interface Output Schema
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-IF-LAYER-0001
related:
  - 16_INTERFACE_LAYER/interface-input-schema.md
tags:
  - interface-layer
  - output-schema
---

# Interface Output Schema

## Purpose

This document defines the unified Interface output schema.

## Scope

All future Interface definitions should use this schema as the baseline output protocol.

## Output Fields

| Field | Required | Description |
|---|---|---|
| Status | Yes | Request status. |
| Output Payload | Optional | Main output data or result. |
| Evidence | Optional | Supporting evidence. |
| Validation Result | Optional | Validation outcome. |
| Review Result | Optional | Review outcome. |
| Quality Result | Optional | Quality assessment outcome. |
| Execution Time | Optional | Time used by downstream execution, if applicable. |
| Next Action | Optional | Next recommended or required action. |
| Timestamp | Yes | Output timestamp. |
| Version | Yes | Interface schema version. |

## Rules

1. Status must be included.
2. Output Payload must be traceable to the request.
3. Validation, Review, and Quality results should be included when applicable.
4. Version must be included for compatibility.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0018.

