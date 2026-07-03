---
id: PLATFORM-REPO-0001
title: AIOS Platform Repository Management V1
version: V1.0
status: Planning
owner: AIOS Platform
reviewer: AIOS Platform Governance
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - PLATFORM-GOV-0001
related:
  - registry-management.md
tags:
  - repository-management
  - repository-structure
---

# AIOS Platform Repository Management V1

## Purpose

This document defines the repository management rules governed by AIOS Platform.

## Managed Repository Scope

Platform only manages repository rules for:

1. AIOS Core Repository, read-only.
2. Studio Repositories.
3. Capability Repositories.
4. Workflow Repositories.
5. Interface Repositories.

## AIOS Core Repository Rule

AIOS Core Repository is read-only for Platform governance.

Platform may reference AIOS Core for baseline, dependency, and compatibility records.

Platform must not edit, move, restructure, or extend AIOS Core.

## Studio Repository Rule

Studio Repositories must be registered through Studio Registry before release tracking.

Platform records Studio repository metadata, but does not create or modify Studio content.

## Capability Repository Rule

Capability Repositories must declare:

1. Capability identifier.
2. Owning Studio, if applicable.
3. Version.
4. Status.
5. Dependencies.
6. Interface references, if applicable.

Platform records these fields without creating Capability content.

## Workflow Repository Rule

Workflow Repositories must declare:

1. Workflow identifier.
2. Owning Studio or governance owner.
3. Version.
4. Status.
5. Capability dependencies.
6. Interface dependencies.

Platform records these fields without creating Workflow content.

## Interface Repository Rule

Interface Repositories must declare:

1. Interface identifier.
2. Input schema reference.
3. Output schema reference.
4. Version.
5. Status.
6. Compatibility notes.

Platform records these fields without creating execution logic.

## Repository Metadata Standard

Every governed repository must include:

1. Repository name.
2. Repository type.
3. Owner.
4. Reviewer.
5. Lifecycle status.
6. Current version.
7. Release channel.
8. Dependency references.
9. Migration status.
10. Archive policy.

## Repository Lifecycle

Repository lifecycle follows:

```text
Planning -> Review -> Approved -> Released -> Maintenance -> Deprecated -> Archived
```

## Boundary Check

Repository management does not create repositories for Engine, Runtime, Agent, or Automation.

If those objects exist elsewhere, Platform may record their registry metadata only.
