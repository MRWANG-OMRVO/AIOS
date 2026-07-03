---
id: ARCH-WF-DEPENDENCY-0001
title: Workflow Dependency
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-WF-LAYER-0001
related:
  - 14_CAPABILITY_LAYER/capability-dependency.md
tags:
  - workflow-layer
  - dependency
---

# Workflow Dependency

## Purpose

This document defines allowed and prohibited dependencies for workflows.

## Scope

This applies to all Workflow Layer definitions.

## Allowed Dependencies

Workflow can depend on:

1. Knowledge
2. Case
3. Executive Policy
4. Studio Standard
5. Capability

## Prohibited Dependencies

Workflow must not depend directly on:

1. Engine
2. Agent
3. Automation
4. Runtime

## Rules

1. Dependencies must be declared.
2. Workflow may reference Capability.
3. Workflow must not directly invoke Engine.
4. Workflow must not directly invoke Agent.
5. Workflow must not directly invoke Automation.
6. Workflow must not own Runtime.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0017.

