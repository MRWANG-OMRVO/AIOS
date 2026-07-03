---
id: BUSINESS-SCENARIO-ARCH-0001
title: Scenario Architecture V1
version: V1.0
status: Draft
owner: AIOS Business Scenario
reviewer: AIOS Platform
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - BUSINESS-SCENARIO-TASK-0001
related:
  - README.md
tags:
  - scenario-architecture
  - business-execution-logic-layer
---

# Scenario Architecture V1

## Purpose

This document defines the architecture of the AIOS Business Scenario Layer.

## Architecture Position

The Business Scenario Layer sits above Core, Platform, Studio, Capability, and Interface definitions.

It converts real business triggers into standardized Scenario records and routing plans.

## Layer Role

The layer is responsible for:

1. Scenario definition.
2. Scenario classification.
3. Scenario input and output structure.
4. Studio mapping.
5. Capability allocation.
6. Dependency mapping.
7. Completion criteria.

## Execution Boundary

The layer defines business execution logic, but it does not directly execute business.

Execution must be delegated through:

```text
Scenario -> Studio -> Capability -> Output
```

## Architecture Relationships

| Relationship | Rule |
|---|---|
| AIOS Core | Read-only dependency only. |
| Platform | Registry dependency only; no Platform modification. |
| Studio | Scenario maps to Studio; Scenario does not modify Studio. |
| Capability | Scenario allocates Capability reference; Scenario does not create Capability. |
| Interface | Scenario references Interface Schema; Scenario does not create execution logic. |

## Forbidden Architecture Coupling

Scenario must not depend on:

1. Engine instance.
2. Runtime instance.
3. Agent instance.
4. Automation instance, not enabled.

## Boundary Check

This architecture does not create Engine, Runtime, Agent, Automation, Studio, Capability, or Workflow implementation.

It does not modify AIOS Core, Platform, or any Studio.
