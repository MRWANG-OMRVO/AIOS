---
id: ARCH-CAP-DEPENDENCY-0001
title: Capability Dependency
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-CAP-LAYER-0001
related:
  - 13_EVENT_SYSTEM/event-payload-schema.md
tags:
  - capability-layer
  - dependency
---

# Capability Dependency

## Purpose

This document defines allowed and prohibited dependencies for capabilities.

## Scope

This applies to all Capability Layer definitions.

## Allowed Dependencies

Capability can depend on:

1. Knowledge
2. Schema
3. Case
4. Studio Standard
5. Executive Policy
6. Event Payload

## Prohibited Direct Dependencies

Capability must not directly depend on:

1. Automation
2. Runtime
3. Engine Instance

## Dependency Rules

1. Dependencies must be declared.
2. Dependencies must be traceable.
3. Capability may reference Event Payload, but must not own Event System.
4. Capability may reference Studio Standard, but must not belong to Studio.
5. Runtime, Engine Instance, and Automation belong below Capability Layer.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0016.

