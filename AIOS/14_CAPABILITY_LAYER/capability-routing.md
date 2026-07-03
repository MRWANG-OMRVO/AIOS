---
id: ARCH-CAP-ROUTING-0001
title: Capability Routing
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-CAP-LAYER-0001
related:
  - 12_EXECUTIVE_LAYER/executive-routing.md
  - 13_EVENT_SYSTEM/event-routing.md
tags:
  - capability-layer
  - routing
---

# Capability Routing

## Purpose

This document defines how Studios reference Capability Layer assets.

## Scope

This applies to Studio and Executive references to capabilities.

## Routing Relationship

```text
Studio
  ↓
Reference Capability
  ↓
Reference Engine
  ↓
Reference Agent
  ↓
Automation
```

## Rules

1. Studio references Capability.
2. Capability does not belong to Studio.
3. Capability may reference Engine only as an interface requirement, not an instance.
4. Capability does not create Agent.
5. Capability does not create Automation.
6. Executive or Event routing may point to Capability when a reusable ability is required.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0016.

