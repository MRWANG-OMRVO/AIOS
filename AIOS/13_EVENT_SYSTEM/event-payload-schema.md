---
id: ARCH-EVENT-PAYLOAD-0001
title: Event Payload Schema
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-EVENT-SYSTEM-0001
related:
  - 13_EVENT_SYSTEM/event-quality-standard.md
tags:
  - event-system
  - payload
---

# Event Payload Schema

## Purpose

This document defines the standard AIOS Event payload schema.

## Scope

All AIOS events should follow this schema.

## Payload Fields

| Field | Required | Description |
|---|---|---|
| Event ID | Yes | Unique event identifier. |
| Event Name | Yes | Event name from Event Catalog. |
| Source Module | Yes | Module or layer that created the event. |
| Target Module | Optional | Intended target module or layer. |
| Creator | Yes | Person, role, system, or module that created the event. |
| Timestamp | Yes | Creation timestamp. |
| Priority | Yes | Critical / High / Medium / Low / Archive. |
| Status | Yes | Event lifecycle status. |
| Evidence | Yes | Supporting evidence or reference. |
| Related Case | Optional | Related Studio, business, or project case. |
| Related Knowledge | Optional | Related knowledge object or file. |
| Dependencies | Optional | Required dependencies before handling. |
| Output | Optional | Output produced by the event handling process. |

## YAML Example

```yaml
event_id: EVT-EXAMPLE-0001
event_name: ReviewAlert
source_module: Operation
target_module: Executive
creator: Operation Studio
timestamp: YYYY-MM-DDTHH:MM:SS
priority: High
status: Created
evidence: []
related_case: null
related_knowledge: null
dependencies: []
output: null
```

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0015.

