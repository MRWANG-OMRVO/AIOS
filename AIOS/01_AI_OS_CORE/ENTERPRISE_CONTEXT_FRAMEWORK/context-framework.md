---
id: CONTEXT-0001-FRAMEWORK
title: Enterprise Context Framework
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - KERNEL-0001-DEFINITION
  - OBJ-REGISTRY-0001
  - CAP-REGISTRY-0001
related:
  - CONTEXT-0001-DEFINITION
  - CONTEXT-0001-BINDING
tags:
  - context
  - enterprise-context
  - runtime-context
---

# Enterprise Context Framework V1

## Purpose

This document establishes the AIOS Enterprise Context Framework.

Context is the unified entry point for AI Runtime to understand user, workflow, project, object, repository, department, role, version, and execution state before running any Workflow.

## Core Rule

All AI Runtime must restore Context before executing Workflow.

Runtime must not execute Workflow without Context.

## Context Relationship

```text
User
  -> Context
  -> Workflow
  -> Capability
  -> Repository
```

## Context Types

Enterprise Context includes:

1. User Context.
2. Conversation Context.
3. Project Context.
4. Workflow Context.
5. Stage Context.
6. Task Context.
7. Object Context.
8. Repository Context.
9. Department Context.
10. Role Context.
11. Version Context.
12. Execution Context.

## Framework Scope

This framework defines:

1. Context definition.
2. Context object model.
3. Context reference.
4. Context restoration.
5. Context versioning.
6. Runtime context binding.

## Framework Rules

1. Context must be restored before Runtime execution.
2. Context must preserve current Workflow and Stage.
3. Context must preserve related Object and Repository Reference.
4. Context must preserve Current Version.
5. Context must preserve Department and Role.
6. Context must be versioned.
7. Context must not modify Kernel, Repository, Workflow, Capability, Organization, or Project.

## Status

Draft

## Owner

AIOS Core

## Notes

This framework establishes context standards only. It does not implement Runtime, modify Kernel, or create business data.
