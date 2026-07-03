---
id: CAP-ATOMIC-0001-DECOMPOSITION
title: Capability Decomposition Rules
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - CAP-ATOMIC-0001
related:
  - CAP-ATOMIC-0001-COMPOSITION
tags:
  - decomposition
  - atomic-capability
---

# Capability Decomposition Rules

## Purpose

This document defines how functional Capabilities are decomposed into Composite and Atomic Capabilities.

## Decomposition Principle

Functional Capability must be decomposed when it contains more than one operation type.

The target structure is:

```text
Functional Capability
  -> Composite Capability
  -> Atomic Capability
```

## Decomposition Criteria

A Capability should be decomposed when it includes:

1. Retrieval plus generation.
2. Extraction plus scoring.
3. Classification plus formatting.
4. Validation plus output generation.
5. Multiple data dependencies.
6. Multiple runtime operations.
7. Reusable sub-operations.

## Atomic Boundary Rules

Atomic Capability must:

1. Perform one primary operation type.
2. Accept one declared input type.
3. Produce one declared output type.
4. Declare statefulness.
5. Declare data dependency.
6. Declare runtime binding.
7. Be reusable when possible.

Atomic Capability must not:

1. Own Workflow stage logic.
2. Own business decision.
3. Own Repository access outside Runtime Binding.
4. Combine unrelated operation types.
5. Hide multiple steps inside one atomic unit.

## Decomposition Examples

| Composite Capability | Decomposition Pattern |
|---|---|
| VOC Analyzer | Retrieve -> Filter -> Extract -> Classify -> Score -> Summarize -> Format |
| Amazon Listing Generator | Retrieve -> Extract -> Generate -> Validate -> Format |
| Forecast Generator | Retrieve -> Merge -> Filter -> Score -> Generate -> Format |
| Compliance Checker | Retrieve -> Extract -> Validate -> Score -> Format |
| Packaging Generator | Retrieve -> Extract -> Generate -> Validate -> Format |

## Decomposition Review Checklist

1. Does each Atomic Capability perform one operation?
2. Are input and output types explicit?
3. Is Runtime Binding declared?
4. Is data dependency declared?
5. Can the Atomic Capability be reused elsewhere?
6. Is the Composite Capability graph traceable?
7. Can Runtime execute or bind each Atomic Capability independently?

## Status

Draft

## Owner

AIOS Core

## Notes

This document defines decomposition rules only. It does not create business data.
