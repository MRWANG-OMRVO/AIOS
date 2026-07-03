---
id: AUTO-LAYER-0025-ROUTING
title: Automation Routing
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - AUTO-LAYER-0025
related: []
tags:
  - automation-routing
---

# Automation Routing

## Purpose

This document defines Automation Routing standards.

## Routing Types

Automation may trigger:

1. Single Workflow Execution.
2. Multi Workflow Chain.
3. Agent-driven Execution.
4. Event-driven Execution.
5. Scheduled Execution.

## Routing Definitions

| Routing Type | Definition |
|---|---|
| Single Workflow Execution | One workflow is activated from a trigger. |
| Multi Workflow Chain | Multiple workflows are activated in declared sequence. |
| Agent-driven Execution | Agent is invoked to generate plan before execution. |
| Event-driven Execution | Event causes automation activation. |
| Scheduled Execution | Schedule causes automation activation. |

## Routing Rules

1. Automation must not route without valid trigger.
2. Automation must not route to undefined Workflow.
3. Automation must not route to Capability directly.
4. Automation must call Agent when decision is required.
5. Automation must dispatch Engine when execution is required.
6. Automation must coordinate Runtime when execution state must be managed.
7. Automation must emit System Event when routing outcome changes system state.

## Routing Output

Routing output may include:

1. Trigger Execution.
2. Workflow Activation.
3. Agent Invocation.
4. Engine Invocation.
5. Capability Chain Start.
6. System Event Emission.

## Status

Draft

## Owner

AIOS Core

## Notes

Routing defines activation paths only. It does not execute workflows.
