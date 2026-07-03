---
id: LIFE-FRAMEWORK-0021-SCORING
title: AIOS Scoring System
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - LIFE-FRAMEWORK-0021
related:
  - LIFE-FRAMEWORK-0021-EVALUATION
tags:
  - scoring
  - readiness-state
---

# AIOS Scoring System

## Purpose

This document defines how AIOS converts readiness scores into final component states.

## Final State Values

Final state must be one of:

1. `ARCHITECTURE READY`
2. `CAPABILITY READY`
3. `EXECUTION READY`
4. `PRODUCTION READY`
5. `NOT READY`

## Score to State Rules

| Overall Readiness Score | Final State |
|---:|---|
| 0-4 | `NOT READY` |
| 5-6 | `ARCHITECTURE READY` |
| 7 | `CAPABILITY READY` |
| 8-9 | `EXECUTION READY` |
| 10 | `PRODUCTION READY` |

## Rounding Rule

Overall Readiness Score should be rounded to one decimal place for reporting.

State assignment must use the rounded score.

## Blocking Rules

Even if average score is high, the final state cannot exceed:

| Condition | Maximum State |
|---|---|
| Missing structure | `NOT READY` |
| Boundary violation | `NOT READY` |
| Circular dependency | `NOT READY` |
| Missing input or output schema | `ARCHITECTURE READY` |
| No execution connection path | `CAPABILITY READY` |
| No real business loop | `EXECUTION READY` |

## State Interpretation

### NOT READY

The component lacks enough structure, boundary, dependency, or evidence to be safely used.

### ARCHITECTURE READY

The component is structurally defined but cannot yet function as a reusable capability or execution unit.

### CAPABILITY READY

The component has clear capability or function definition but is not connected to execution.

### EXECUTION READY

The component can be connected to Engine, Agent, Automation, or Runtime, but has not completed production validation.

### PRODUCTION READY

The component has completed real business loop validation and can be used in production operations.

## Status

Draft

## Owner

AIOS Core

## Notes

The scoring system is a governance mechanism. It does not execute any component.
