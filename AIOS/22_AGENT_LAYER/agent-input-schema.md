---
id: AGENT-LAYER-0024-INPUT
title: Agent Input Schema
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - AGENT-LAYER-0024
related: []
tags:
  - agent-input
  - schema
---

# Agent Input Schema

## Purpose

This document defines the standard Agent input protocol.

## Input Fields

| Field | Required | Description |
|---|---|---|
| Agent Request ID | Yes | Unique request identifier. |
| Executive Decision | Yes | Approved decision or intent source. |
| Workflow Context | Yes | Workflow context relevant to planning. |
| Event Data | Optional | Related event payload or event history. |
| Capability Catalog | Yes | Available capability definitions for matching. |
| Runtime State | Optional | Current Runtime state and constraints. |
| Historical Case Data | Optional | Relevant past cases for reference. |
| Constraints | Optional | Policy, boundary, compliance, or dependency constraints. |
| Priority | Optional | Priority inherited from Executive or Event. |
| Evidence | Optional | Evidence supporting the request. |
| Timestamp | Yes | Input timestamp. |
| Version | Yes | Agent input schema version. |

## Input Rules

1. Agent must not process input without Executive Decision.
2. Agent must not select Capability without Capability Catalog.
3. Agent must consider Runtime State when available.
4. Agent must preserve Evidence when provided.
5. Agent must not modify input source records.
6. Agent must not accept direct execution instruction that bypasses Engine.

## YAML Example

```yaml
agent_request_id: AGENT-REQ-0001
executive_decision: {}
workflow_context: {}
event_data: {}
capability_catalog: []
runtime_state: {}
historical_case_data: []
constraints: []
priority: Medium
evidence: []
timestamp: YYYY-MM-DDTHH:MM:SS
version: V1.0
```

## Status

Draft

## Owner

AIOS Core

## Notes

This schema defines input only. It does not implement Agent processing.
