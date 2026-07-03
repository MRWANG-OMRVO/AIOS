---
id: KERNEL-0001-DEFINITION
title: AIOS Kernel Definition
version: V1.0
status: Released
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - CAP-REGISTRY-0001
  - CAP-ATOMIC-0001
  - OBJ-REGISTRY-0001
related:
  - KERNEL-0001-MAP
  - KERNEL-0001-BOUNDARY
tags:
  - kernel
  - freeze
  - foundation
---

# AIOS Kernel Definition V1.0

## Purpose

This document defines AIOS Kernel V1.0.

AIOS Kernel is the frozen core object system that all AIOS business modules, workflows, capabilities, registries, and runtime bindings must reference.

## Kernel Release

Release status:

`AIOS Kernel V1.0 Released`

Foundation status:

`Foundation Closed`

## Kernel Definition

AIOS Kernel is the immutable foundation object layer of AIOS V1.

It defines the core objects and rules required for AIOS to operate as a governed, composable, runtime-discoverable system.

## Kernel Includes

Kernel includes:

1. Enterprise.
2. Lifecycle.
3. Workflow.
4. Stage.
5. Deliverable.
6. Gate.
7. Repository.
8. Library.
9. Capability.
10. Atomic Capability.
11. Runtime Interface.
12. Object Registry.

## Kernel Rules

1. Kernel Object must be registered.
2. Kernel Object must be versioned.
3. Kernel Object must have an owner.
4. Kernel Object must have a boundary.
5. Kernel Object must not be directly modified by business modules.
6. Kernel Object can change only through Major Version Upgrade.

## Kernel Relationship

```text
Business Module
  -> Workflow
  -> Stage
  -> Capability
  -> Atomic Capability
  -> Runtime Interface
  -> Object Registry
  -> Repository / Library
```

## Status

Released

## Owner

AIOS Core

## Notes

This document releases Kernel definition only. It does not modify Repository, Library, Workflow, Capability, or business modules.
