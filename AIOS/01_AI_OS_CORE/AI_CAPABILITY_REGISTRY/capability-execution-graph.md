---
id: CAP-ATOMIC-0001-GRAPH
title: Capability Execution Graph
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
  - CAP-ATOMIC-0001-RUNTIME
tags:
  - execution-graph
  - capability-graph
---

# Capability Execution Graph

## Purpose

This document defines how Workflow can schedule a Capability Graph.

## Execution Graph Definition

Capability Execution Graph is the ordered graph of Atomic Capabilities required to execute a Composite Capability.

It allows Runtime to execute Atomic Capability units through declared order, dependency, and contract rules.

## Graph Relationship

```text
Workflow
  -> Stage
  -> Composite Capability
  -> Capability Execution Graph
  -> Atomic Capability Node
  -> Runtime Binding
  -> Repository
```

## Graph Node

Each Atomic Capability node must include:

| Field | Required | Description |
|---|---|---|
| Node ID | Yes | Unique node identifier within graph. |
| Atomic Capability ID | Yes | Atomic capability used by node. |
| Input Mapping | Yes | Mapping from previous output or workflow input. |
| Output Mapping | Yes | Mapping to next node or composite output. |
| Dependency | Optional | Required previous node or data dependency. |
| Runtime Binding | Yes | Runtime binding used by node. |
| Failure Policy | Yes | Stop, retry, fallback, or continue. |
| Order | Optional | Required for sequential graph. |

## Graph Template

```yaml
graph_id: GRAPH-CAP-ANALYTICS-0002
composite_capability_id: CAP-ANALYTICS-0002
composite_capability_name: VOC Analyzer
graph_type: sequential
nodes:
  - node_id: NODE-001
    atomic_capability_id: ATOM-REPO-0001
    order: 1
    runtime_binding: RT-BIND-ATOM-REPO-0001
    failure_policy: stop
  - node_id: NODE-002
    atomic_capability_id: ATOM-DATA-0003
    order: 2
    runtime_binding: RT-BIND-ATOM-DATA-0003
    failure_policy: retry
  - node_id: NODE-003
    atomic_capability_id: ATOM-DATA-0001
    order: 3
    runtime_binding: RT-BIND-ATOM-DATA-0001
    failure_policy: stop
version: V1.0
status: Draft
```

## Graph Rules

1. Workflow schedules Composite Capability, not arbitrary Atomic nodes.
2. Composite Capability resolves to a Capability Execution Graph.
3. Runtime executes Atomic Capability nodes through Runtime Binding.
4. Node dependencies must be explicit.
5. Failure Policy must be explicit.
6. Graph must preserve traceability from Workflow ID to Atomic Capability result.
7. Graph must not bypass Runtime.

## Status

Draft

## Owner

AIOS Core

## Notes

Execution Graph defines orchestration structure only. It does not execute capability.
