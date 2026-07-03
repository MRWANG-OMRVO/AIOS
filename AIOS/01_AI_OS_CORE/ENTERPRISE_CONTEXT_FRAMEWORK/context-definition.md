---
id: CONTEXT-0001-DEFINITION
title: Context Definition
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - CONTEXT-0001-FRAMEWORK
related: []
tags:
  - context-definition
---

# Context Definition

## Purpose

This document defines Enterprise Context and its approved context types.

## Enterprise Context Definition

Enterprise Context is the structured state and reference package that AI Runtime restores before executing Workflow.

Enterprise Context tells Runtime:

1. Who is acting.
2. What conversation or task is active.
3. Which project, workflow, stage, and object are in scope.
4. Which repository and version are relevant.
5. Which department and role own or participate in the execution.

## Context Types

| Context Type | Definition |
|---|---|
| User Context | User identity, preference, permission, and current operating scope. |
| Conversation Context | Active conversation state, prior decisions, and current request continuity. |
| Project Context | Current project, milestone, owner, and project state. |
| Workflow Context | Current workflow, workflow version, and workflow state. |
| Stage Context | Current workflow stage and stage state. |
| Task Context | Current task, task status, and task owner. |
| Object Context | Related Enterprise Object and Object Registry reference. |
| Repository Context | Repository Reference resolved through approved registry. |
| Department Context | Department ownership and operating boundary. |
| Role Context | Role authority, responsibility, and permission scope. |
| Version Context | Current version, compatibility, and baseline state. |
| Execution Context | Execution scope and runtime execution state reference. |

## Context Rules

1. Context Type must be declared.
2. Context must be linked to related object when applicable.
3. Context must not contain hidden business logic.
4. Context must not bypass Object Registry.
5. Context must not bypass Capability Registry.
6. Context must be restorable before Runtime execution.

## Status

Draft

## Owner

AIOS Core

## Notes

Context Definition defines concepts only. It does not create runtime implementation.
