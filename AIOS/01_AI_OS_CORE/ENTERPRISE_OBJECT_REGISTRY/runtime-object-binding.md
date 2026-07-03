---
id: OBJ-REGISTRY-0001-BINDING
title: Runtime Object Binding
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - OBJ-REGISTRY-0001
  - OBJ-REGISTRY-0001-DISCOVERY
related:
  - 21_RUNTIME_LAYER
tags:
  - runtime-object-binding
  - object-registry
---

# Runtime Object Binding

## Purpose

This document defines how Runtime binds to Enterprise Object Registry.

## Runtime Binding Definition

Runtime Object Binding is the approved mechanism for Runtime to discover and reference Enterprise Objects without directly scanning Repository.

## Binding Relationship

```text
Runtime
  -> Object Registry
  -> Repository
```

## Binding Fields

| Field | Required | Description |
|---|---|---|
| Binding ID | Yes | Unique runtime object binding identifier. |
| Runtime ID | Yes | Runtime requesting object discovery. |
| Object ID | Optional | Object ID when known. |
| Canonical ID | Yes | Canonical object identity. |
| Object Category | Yes | Requested object category. |
| Reference Contract | Yes | Contract used for discovery and resolution. |
| Access Mode | Yes | Allowed runtime access mode. |
| Repository Source | Yes | Registry-resolved repository source. |
| Library Source | Optional | Registry-resolved library source. |
| Version | Yes | Binding version. |
| Status | Yes | Binding status. |

## Access Modes

| Access Mode | Definition |
|---|---|
| discover-only | Runtime may discover object metadata only. |
| reference-controlled | Runtime may receive controlled object reference. |
| read-controlled | Runtime may request controlled read through approved path. |
| prohibited | Runtime may not access or reference the object. |

## Binding Rules

1. Runtime must bind through Object Registry.
2. Runtime must not scan Repository directly.
3. Binding must preserve Canonical ID.
4. Binding must preserve Reference Contract.
5. Binding must declare Access Mode.
6. Binding must validate object status and version.
7. Binding must be traceable.

## Binding Result Values

Binding result must be one of:

1. `Bound`
2. `Blocked`
3. `Failed`
4. `Not Found`
5. `Deprecated`
6. `Archived`

## Status

Draft

## Owner

AIOS Core

## Notes

Runtime Object Binding defines access rules only. It does not modify Runtime, Repository, Library, Workflow, or Capability.
