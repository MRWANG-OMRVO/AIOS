---
id: MASTER-DEPENDENCY-MAP-0001
title: Dependency Map V1
version: V1.0
status: Draft
owner: AIOS Platform
reviewer: AIOS Platform Governance
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - MASTER-ARCH-MAP-0001
related:
  - AIOS/25_ARCHITECTURE_FREEZE/dependency-baseline.md
  - 30_BUSINESS_SCENARIO/scenario-dependency-map.md
tags:
  - dependency-map
  - architecture-dependency
---

# Dependency Map V1

## Purpose

This document maps the major AIOS dependency directions.

## Layer Dependency

```text
Platform Registry
-> Business Scenario Library
-> Studio Definition
-> Capability Definition
-> Workflow Definition
-> Interface Schema
-> Engine Layer
-> Runtime Layer
-> Agent Layer
-> Automation Layer
```

## Studio Dependency

```text
Business Scenario
-> Studio Mapping
-> Studio Governance
-> Studio Workflow
-> Capability Reference
-> Routed Output
```

## Capability Dependency

```text
Studio Need
-> Capability Definition
-> Capability Dependency
-> Workflow Reference
-> Interface Schema
```

## Workflow Dependency

```text
Scenario Route
-> Studio Workflow
-> Workflow Stage
-> Review Gate
-> Interface Schema
-> Output Definition
```

## Scenario Dependency

Allowed:

```text
Scenario
-> AIOS Core, read-only
-> Platform Registry
-> Studio Definition
-> Capability Definition
-> Interface Schema
```

Forbidden:

```text
Scenario
-> Engine instance
-> Runtime instance
-> Agent instance
-> Automation instance
```

## Dependency Rules

1. AIOS Core remains read-only.
2. Platform Registry governs registration references.
3. Scenario organizes business routing.
4. Studio owns domain execution responsibility.
5. Capability provides reusable ability definitions.
6. Workflow organizes process order.
7. Interface validates communication.
8. Engine, Runtime, Agent, and Automation remain governed Core architecture positions.
9. No dependency in this map creates a new component.

## Boundary

This dependency map is descriptive.

It does not implement dependencies and does not modify any existing repository.
