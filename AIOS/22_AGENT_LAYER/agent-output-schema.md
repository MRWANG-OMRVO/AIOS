---
id: AGENT-LAYER-0024-OUTPUT
title: Agent Output Schema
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
  - agent-output
  - schema
---

# Agent Output Schema

## Purpose

This document defines the standard Agent output protocol.

## Output Fields

| Field | Required | Description |
|---|---|---|
| Agent Request ID | Yes | Original Agent request identifier. |
| Execution Plan | Yes | Structured plan for Engine and Runtime coordination. |
| Capability Selection | Yes | Selected Capability or capabilities. |
| Routing Decision | Yes | Selected routing pattern. |
| Priority Decision | Yes | Priority for execution path. |
| Risk Evaluation | Yes | Risk score and explanation. |
| Fallback Plan | Optional | Recovery or alternative path when primary plan fails. |
| Reasoning Summary | Yes | Traceable reasoning summary. |
| Constraints Applied | Optional | Constraints considered in the output. |
| No Action Reason | Optional | Required when Routing Decision is No Action. |
| Evidence | Optional | Evidence referenced in decision. |
| Timestamp | Yes | Output timestamp. |
| Version | Yes | Agent output schema version. |

## Output Rules

1. Agent output must include Execution Plan.
2. Agent output must include Capability Selection unless Routing Decision is No Action.
3. Agent output must include Risk Evaluation.
4. Agent output must be traceable to input evidence and context.
5. Agent output must not contain direct task execution.
6. Agent output must not modify Engine, Runtime, Capability, or Knowledge.

## Status

Draft

## Owner

AIOS Core

## Notes

This schema defines output only. It does not execute the plan.
