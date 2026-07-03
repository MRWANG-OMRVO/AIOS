---
id: KERNEL-0001-MAP
title: AIOS Kernel Object Map
version: V1.0
status: Released
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - KERNEL-0001-DEFINITION
related:
  - OBJ-REGISTRY-0001
  - CAP-REGISTRY-0001
  - CAP-ATOMIC-0001
tags:
  - kernel-object-map
---

# AIOS Kernel Object Map V1.0

## Purpose

This document maps all AIOS Kernel Objects.

## Kernel Object Map

| Kernel Object | Object Type | Source Standard | Kernel Status |
|---|---|---|---|
| Enterprise | Core Object | Enterprise Blueprint / Object Registry | Frozen |
| Lifecycle | Core Object | Lifecycle Framework | Frozen |
| Workflow | Core Object | Workflow Foundation / Workflow Layer | Frozen |
| Stage | Core Object | Workflow Foundation | Frozen |
| Deliverable | Core Object | Workflow Foundation / Repository Framework | Frozen |
| Gate | Core Object | Lifecycle Framework / Workflow Foundation | Frozen |
| Repository | Core Object | Repository Framework | Frozen |
| Library | Core Object | Library Framework | Frozen |
| Capability | Core Object | AI Capability Registry | Frozen |
| Atomic Capability | Core Object | Atomic Capability Layer | Frozen |
| Runtime Interface | Core Object | Runtime Layer / Interface Layer | Frozen |
| Object Registry | Core Object | Enterprise Object Registry | Frozen |

## Kernel Object Relationship

```text
Enterprise
  -> Lifecycle
  -> Workflow
  -> Stage
  -> Gate
  -> Deliverable
  -> Capability
  -> Atomic Capability
  -> Runtime Interface
  -> Object Registry
  -> Repository
  -> Library
```

## Runtime Discovery Relationship

```text
Runtime Interface
  -> Object Registry
  -> Repository
  -> Library
```

## Capability Execution Relationship

```text
Workflow
  -> Stage
  -> Capability
  -> Atomic Capability
  -> Runtime Interface
  -> Object Registry
```

## Kernel Object Rules

1. Kernel Object is frozen in V1.0.
2. Kernel Object must not be directly modified by business modules.
3. Kernel Object must be referenced through approved Registry or Foundation rules.
4. Kernel Object change requires Major Version Upgrade.
5. Kernel Object must remain versioned and traceable.

## Release Output

`AIOS Kernel V1.0 Released`

`Foundation Closed`

## Status

Released

## Owner

AIOS Core

## Notes

Kernel Object Map records the frozen object baseline.
