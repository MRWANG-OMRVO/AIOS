---
id: CAP-ATOMIC-0001-RUNTIME
title: Capability Runtime Binding
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - CAP-ATOMIC-0001
related:
  - 21_RUNTIME_LAYER
tags:
  - runtime-binding
  - atomic-capability
---

# Capability Runtime Binding

## Purpose

This document defines how Atomic Capabilities bind to Runtime.

## Runtime Binding Definition

Runtime Binding is the approved connection between Atomic Capability and AIOS Runtime.

Runtime Binding allows Runtime to execute, manage, validate, recover, or reject Atomic Capability execution according to contracts.

## Runtime Binding Object

```yaml
atomic_capability_id: ATOM-DATA-0001
atomic_capability_name: Extract Entity
runtime_binding_id: RT-BIND-ATOM-DATA-0001
runtime: AIOS Runtime
execution_mode: managed
state_model: stateless
input_type: Text
output_type: Entity Set
data_dependency: []
repository_access: prohibited
timeout_policy: standard
retry_policy: standard
version: V1.0
status: Draft
```

## Runtime Binding Fields

| Field | Required | Description |
|---|---|---|
| Atomic Capability ID | Yes | Atomic capability being bound. |
| Runtime Binding ID | Yes | Unique runtime binding identifier. |
| Runtime | Yes | Runtime responsible for execution management. |
| Execution Mode | Yes | Managed, read-controlled, controlled, or prohibited. |
| State Model | Yes | Stateless or Stateful. |
| Input Type | Yes | Accepted input type. |
| Output Type | Yes | Produced output type. |
| Data Dependency | Optional | Required data dependency. |
| Repository Access | Yes | Repository access boundary. |
| Timeout Policy | Yes | Timeout policy reference. |
| Retry Policy | Yes | Retry policy reference. |
| Version | Yes | Binding version. |
| Status | Yes | Binding status. |

## Binding Rules

1. Runtime may execute Atomic Capability only when Runtime Binding exists.
2. Stateful Atomic Capability must declare Context requirement.
3. Repository retrieval must use read-controlled or controlled access.
4. Atomic Capability must not call Repository directly.
5. Runtime must validate input and output type.
6. Runtime must preserve execution trace.
7. Runtime Binding must be versioned.

## Repository Access Boundary

| Access Mode | Meaning |
|---|---|
| prohibited | No Repository access. |
| read-controlled | Runtime may retrieve approved Repository data. |
| controlled | Runtime may retrieve and produce approved Repository-bound output. |

## Status

Draft

## Owner

AIOS Core

## Notes

Runtime Binding defines execution connection only. It does not implement Runtime.
