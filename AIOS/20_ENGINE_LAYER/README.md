---
id: ENGINE-LAYER-0022
title: AIOS Engine Layer Framework
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - 12_EXECUTIVE_LAYER
  - 14_CAPABILITY_LAYER
  - 15_WORKFLOW_LAYER
  - 16_INTERFACE_LAYER
  - 19_LIFECYCLE_FRAMEWORK
related: []
tags:
  - engine-layer
  - execution
  - framework
---

# AIOS Engine Layer Framework V1

## Purpose

This directory defines AIOS Engine Layer Framework V1.

Engine Layer is the first AIOS layer responsible for execution coordination.

## Scope

Engine Layer is responsible for:

1. Receiving Executive Decision.
2. Reading Workflow.
3. Calling Capability.
4. Validating Interface.
5. Coordinating multiple Capabilities.
6. Producing Execution Result.

Engine Layer is not responsible for:

1. Business judgment.
2. Prompt writing.
3. Image generation.
4. Knowledge modification.
5. Agent behavior.
6. Automation.
7. Runtime implementation.

## Framework Files

| File | Purpose |
|---|---|
| `engine-architecture.md` | Defines Engine Layer position and architecture. |
| `engine-lifecycle.md` | Defines Engine lifecycle. |
| `engine-workflow.md` | Defines Engine execution workflow. |
| `engine-input-schema.md` | Defines Engine input schema. |
| `engine-output-schema.md` | Defines Engine output schema. |
| `engine-routing.md` | Defines routing between Workflow, Interface, Capability, and Engine. |
| `engine-dependency.md` | Defines allowed and prohibited dependencies. |
| `engine-status.md` | Defines execution status, state, and error categories. |
| `engine-quality-standard.md` | Defines Engine quality rules. |
| `engine-versioning.md` | Defines Engine versioning policy. |
| `engine-boundary.md` | Defines strict Engine boundary. |

## Status

Draft

## Owner

AIOS Core

## Notes

This framework does not create Engine Instance, Runtime, Agent, Automation, AI call, or business logic.
