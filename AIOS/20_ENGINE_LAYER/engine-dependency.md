---
id: ENGINE-LAYER-0022-DEPENDENCY
title: Engine Dependency
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ENGINE-LAYER-0022
related: []
tags:
  - engine-dependency
---

# Engine Dependency

## Purpose

This document defines allowed and prohibited Engine dependencies.

## Allowed Dependencies

Engine may depend on:

1. Executive Decision.
2. Workflow Definition.
3. Capability Definition.
4. Interface Schema.
5. Execution Context.
6. Execution Status Model.
7. Execution Error Model.
8. Lifecycle Framework.

## Prohibited Dependencies

Engine must not directly depend on:

1. Agent behavior.
2. Automation workflow.
3. Runtime implementation.
4. Prompt.
5. AI model.
6. Image generation.
7. Business judgment.
8. Direct Knowledge modification.

## Dependency Rules

1. Dependencies must be declared before execution.
2. Engine must not call undeclared Capability.
3. Engine must not bypass Interface schema.
4. Engine must not create circular dependency with Workflow or Capability.
5. Engine must not own Business, Studio, Agent, Automation, or Runtime responsibility.

## Dependency Failure

Dependency failure must produce:

1. Execution ID.
2. Failed dependency.
3. Failure reason.
4. Root cause.
5. Recovery suggestion.
6. Status.

## Status

Draft

## Owner

AIOS Core

## Notes

Dependency rules do not create real integrations.
