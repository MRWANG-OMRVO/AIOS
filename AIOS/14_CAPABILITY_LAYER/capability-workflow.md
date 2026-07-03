---
id: ARCH-CAP-WORKFLOW-0001
title: Capability Workflow
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-CAP-LAYER-0001
related:
  - 14_CAPABILITY_LAYER/capability-routing.md
tags:
  - capability-layer
  - workflow
---

# Capability Workflow

## Purpose

This document defines the standard workflow for creating and referencing capabilities.

## Scope

This workflow applies to Capability Layer assets only.

It is not a business workflow and does not create execution logic.

## Workflow

```text
Business Need
  ↓
Capability Request
  ↓
Capability Planning
  ↓
Capability Design
  ↓
Capability Review
  ↓
Capability Approval
  ↓
Capability Registration
  ↓
Studio Reference
  ↓
Execution
```

## Capability Inputs

| Input | Description |
|---|---|
| Executive Decision | Decision from Executive Layer requiring capability support. |
| Studio Proposal | Studio proposal requiring reusable ability support. |
| Business Request | Business need that may require a reusable capability. |
| Knowledge | Knowledge object, learning, or standard used by a capability. |
| Case | Studio, project, or business case. |
| Event | Event System event requiring capability reference. |

## Capability Outputs

| Output | Description |
|---|---|
| Capability Specification | Standard capability definition. |
| Capability Interface | How Studios or layers reference the capability. |
| Capability Input Definition | Accepted inputs. |
| Capability Output Definition | Expected outputs. |
| Dependency List | Required upstream assets. |
| Quality Standard | Quality expectations. |
| Version | Version and change state. |

## Rules

1. Capability Request must come before Capability Planning.
2. Capability Approval must precede Capability Registration.
3. Studio Reference must use released or approved capabilities.
4. Execution is not defined by Capability Layer.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0016.

