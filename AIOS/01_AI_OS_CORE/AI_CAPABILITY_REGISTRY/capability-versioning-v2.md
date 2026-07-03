---
id: CAP-ATOMIC-0001-VERSION
title: Capability Versioning V2
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - CAP-REGISTRY-0001-VERSION
  - CAP-ATOMIC-0001
related: []
tags:
  - capability-versioning
  - atomic-versioning
---

# Capability Versioning V2

## Purpose

This document extends Capability versioning to support Atomic and Composite Capability structure.

## Version Scope

Capability Versioning V2 applies to:

1. Composite Capability.
2. Atomic Capability.
3. Composition Model.
4. Runtime Binding.
5. Capability Execution Graph.
6. Input and Output Contract.

## Version Types

| Version Type | Composite Capability | Atomic Capability |
|---|---|---|
| Major | Composition graph changes in non-compatible way. | Input type, output type, operation type, or state model changes in non-compatible way. |
| Minor | Compatible Atomic node added, optional fallback added, or supported stage added. | Compatible metadata, runtime binding, or reusable flag update. |
| Patch | Clarification or non-behavioral update. | Clarification or non-behavioral update. |
| Deprecated | Composite no longer recommended for new Workflow. | Atomic no longer recommended for new Composition. |
| Archived | Preserved for history only. | Preserved for history only. |

## Compatibility Rules

1. Atomic Capability Major change may require Composite Capability Major change.
2. Composite Capability must declare Atomic Capability versions.
3. Runtime Binding version must be compatible with Atomic Capability version.
4. Execution Graph version must be compatible with Composite Capability version.
5. Workflow must reference Composite Capability version.
6. Runtime must execute Atomic Capability through compatible Runtime Binding.
7. Deprecated Atomic Capability must not be used in new Composite Capability.

## Version Record Template

```yaml
capability_type: Composite
capability_id: CAP-ANALYTICS-0002
capability_name: VOC Analyzer
current_version: V1.0
atomic_dependencies:
  - atomic_capability_id: ATOM-REPO-0001
    version: V1.0
  - atomic_capability_id: ATOM-DATA-0003
    version: V1.0
composition_model_version: V1.0
runtime_binding_version: V1.0
execution_graph_version: V1.0
change_type: Minor
change_reason: ""
compatibility_impact: None
reviewer: AIOS Core
approval: Pending
date: YYYY-MM-DD
```

## Status Values

Status must be one of:

1. `Draft`
2. `Review`
3. `Approved`
4. `Released`
5. `Deprecated`
6. `Archived`

## Status

Draft

## Owner

AIOS Core

## Notes

Versioning V2 governs capability structure only. It does not create Workflow, Agent, Runtime implementation, or business data.
