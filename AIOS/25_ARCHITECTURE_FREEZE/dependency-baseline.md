---
id: FREEZE-CORE-0027-DEPENDENCY
title: Frozen Dependency Baseline
version: V1.0
status: Frozen
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - FREEZE-CORE-0027
related: []
tags:
  - dependency-baseline
---

# Frozen Dependency Baseline

## Purpose

This document defines the frozen dependency baseline for AIOS Core V1.

## Core Dependency Direction

```text
Studio
  -> Executive
  -> Event
  -> Workflow
  -> Interface
  -> Capability
  -> Agent
  -> Engine
  -> Runtime
  -> Automation
```

## Supporting Governance and Validation

```text
Studio Governance
Lifecycle Framework
Validation Framework
Architecture Review
System Integration
```

These frameworks govern, validate, or review the architecture. They do not act as business execution layers.

## Dependency Rules

1. Dependencies must be declared.
2. Circular dependencies are prohibited.
3. Reverse ownership dependencies are prohibited.
4. Cross-layer calls must follow authorized routing.
5. Lower layers must not control upper-layer business decisions.
6. Automation must not bypass Agent, Engine, or Runtime where those layers are required.
7. Agent must not bypass Engine for execution.
8. Engine must not bypass Interface validation.

## Frozen Dependency Status

Dependency baseline:

`Frozen`

## Status

Frozen

## Owner

AIOS Core

## Notes

This document freezes dependency direction. It does not implement dependencies.
