---
id: CAP-ATOMIC-0001-COMPOSITION
title: Capability Composition Model
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - CAP-ATOMIC-0001
related:
  - CAP-REGISTRY-0001
tags:
  - composition
  - composite-capability
---

# Capability Composition Model

## Purpose

This document defines how Composite Capabilities are composed from Atomic Capabilities.

## Composite Capability Definition

Composite Capability is a reusable capability assembled from one or more Atomic Capabilities.

Composite Capability is called by Workflow Stage and decomposed into an Atomic Capability execution graph.

## Composition Relationship

```text
Workflow Stage
  -> Composite Capability
  -> Atomic Capability Graph
  -> Runtime Binding
  -> Repository Reference
```

## Composition Types

| Composition Type | Definition |
|---|---|
| Sequential | Atomic Capabilities execute in defined order. |
| Parallel | Atomic Capabilities may execute independently and merge later. |
| Conditional | Atomic Capability is selected based on condition or validation result. |
| Fallback | Atomic Capability is used when primary path fails or is blocked. |
| Review Gated | Atomic Capability output requires review before next step. |

## Composite Capability Examples

| Composite Capability | Atomic Capability Composition |
|---|---|
| VOC Analyzer | Retrieve Repository Data -> Filter Data -> Extract Entity -> Classify Content -> Compute Score -> Summarize Text -> Format Output |
| Amazon Listing Generator | Retrieve Repository Data -> Extract Entity -> Generate Text -> Validate Rule -> Format Output |
| Forecast Generator | Retrieve Repository Data -> Merge Data -> Filter Data -> Compute Score -> Generate Text -> Format Output |
| Compliance Checker | Retrieve Repository Data -> Extract Entity -> Validate Rule -> Compute Score -> Format Output |
| Packaging Generator | Retrieve Repository Data -> Extract Entity -> Generate Text -> Validate Rule -> Format Output |

## Composition Rule Object

```yaml
composite_capability_id: CAP-ANALYTICS-0002
composite_capability_name: VOC Analyzer
composition_type: Sequential
atomic_graph:
  - atomic_capability_id: ATOM-REPO-0001
    order: 1
  - atomic_capability_id: ATOM-DATA-0003
    order: 2
  - atomic_capability_id: ATOM-DATA-0001
    order: 3
  - atomic_capability_id: ATOM-CLASS-0001
    order: 4
  - atomic_capability_id: ATOM-SCORE-0001
    order: 5
  - atomic_capability_id: ATOM-TEXT-0001
    order: 6
  - atomic_capability_id: ATOM-FORMAT-0001
    order: 7
runtime_binding: AIOS Runtime
version: V1.0
status: Draft
```

## Composition Rules

1. Composite Capability must declare all Atomic Capabilities used.
2. Atomic order must be explicit for Sequential composition.
3. Merge point must be explicit for Parallel composition.
4. Condition must be explicit for Conditional composition.
5. Fallback path must define trigger and recovery path.
6. Composite Capability must preserve input and output contract compatibility.
7. Workflow calls Composite Capability, not Atomic Capability directly unless explicitly approved.

## Status

Draft

## Owner

AIOS Core

## Notes

This model defines composition only. It does not create Workflow or execute Runtime.
