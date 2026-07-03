---
id: ARCH-IF-INPUT-0001
title: Interface Input Schema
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
  - input-schema
---

# Interface Input Schema

## Purpose

This document defines the unified Interface input schema.

## Scope

All future Interface definitions should use this schema as the baseline input protocol.

## Input Fields

| Field | Required | Description |
|---|---|---|
| Request ID | Yes | Unique request identifier. |
| Workflow ID | Optional | Workflow requesting the interface. |
| Capability ID | Optional | Capability being referenced. |
| Source | Yes | Source layer, module, or caller. |
| Target | Yes | Target layer, module, or receiver. |
| Input Payload | Yes | Main input data or request content. |
| Reference | Optional | Related document, case, event, or record. |
| Evidence | Optional | Supporting evidence. |
| Priority | Yes | Request priority. |
| Timestamp | Yes | Request creation timestamp. |
| Version | Yes | Interface schema version. |

## Rules

1. Request ID must be unique.
2. Source and Target must be traceable.
3. Input Payload must not hide required context.
4. Evidence should be preserved when available.
5. Version must be included for compatibility.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0018.

