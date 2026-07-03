---
id: CAP-ATOMIC-0001
title: Atomic Capability Layer
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - CAP-REGISTRY-0001
related:
  - CAP-ATOMIC-0001-COMPOSITION
  - CAP-ATOMIC-0001-RUNTIME
tags:
  - atomic-capability
  - composite-capability
  - capability-runtime
---

# Atomic Capability Layer V1

## Purpose

This document establishes the Capability Atomic Layer for AIOS.

The purpose is to move Capability from a functional capability list into a composable capability system.

## Layer Definition

AIOS Capability is divided into two layers:

```text
Capability Layer 2 = Composite Capability
Capability Layer 1 = Atomic Capability
```

## Core Relationship

```text
Workflow
  -> Stage
  -> Composite Capability
  -> Atomic Capability
  -> Runtime
  -> Repository
```

## Atomic Capability Definition

Atomic Capability is the smallest reusable capability unit that Runtime can execute or bind.

Atomic Capability must define:

| Field | Required | Description |
|---|---|---|
| Atomic Capability ID | Yes | Unique atomic capability identifier. |
| Atomic Capability Name | Yes | Human-readable atomic capability name. |
| Input Type | Yes | Accepted input type. |
| Output Type | Yes | Produced output type. |
| Operation Type | Yes | Operation performed by the atomic capability. |
| Stateless / Stateful | Yes | Whether the capability requires runtime state. |
| Reusable Flag | Yes | Whether the capability can be reused across composite capabilities. |
| Runtime Binding | Yes | Runtime binding required for execution. |
| Data Dependency | Optional | Required repository, context, or reference data. |
| Composition Rule | Yes | Rule for how it can be composed with other atomic capabilities. |
| Version | Yes | Atomic capability version. |
| Status | Yes | Lifecycle status. |

## Atomic Capability Catalog

| Atomic Capability ID | Atomic Capability Name | Input Type | Output Type | Operation Type | State | Reusable |
|---|---|---|---|---|---|---|
| ATOM-DATA-0001 | Extract Entity | Text / Document / Data Object | Entity Set | Extraction | Stateless | Yes |
| ATOM-TEXT-0001 | Summarize Text | Text / Document | Summary Text | Summarization | Stateless | Yes |
| ATOM-TEXT-0002 | Generate Text | Prompted Context / Structured Input | Generated Text | Generation | Stateless | Yes |
| ATOM-CLASS-0001 | Classify Content | Text / Data Object | Classification Label | Classification | Stateless | Yes |
| ATOM-REPO-0001 | Retrieve Repository Data | Repository Reference | Repository Data | Retrieval | Stateful | Yes |
| ATOM-RULE-0001 | Validate Rule | Data Object / Rule Set | Validation Result | Validation | Stateless | Yes |
| ATOM-SCORE-0001 | Compute Score | Data Object / Criteria | Score | Computation | Stateless | Yes |
| ATOM-FORMAT-0001 | Format Output | Data Object / Text | Formatted Output | Formatting | Stateless | Yes |
| ATOM-DATA-0002 | Merge Data | Data Objects | Merged Data Object | Transformation | Stateless | Yes |
| ATOM-DATA-0003 | Filter Data | Data Object / Criteria | Filtered Data Object | Filtering | Stateless | Yes |

## Atomic Capability Rules

1. Atomic Capability must be small enough to be reused across Composite Capabilities.
2. Atomic Capability must have explicit input and output types.
3. Atomic Capability must declare whether it is stateless or stateful.
4. Atomic Capability must declare Runtime Binding.
5. Atomic Capability must not directly define Workflow.
6. Atomic Capability must not directly call business Repository without Runtime Binding.
7. Atomic Capability must be composable through declared Composition Rule.

## Status

Draft

## Owner

AIOS Core

## Notes

This document defines atomic capability structure only. It does not create AI Agent, Workflow, business data, or Runtime implementation.
