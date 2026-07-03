---
id: PROJECT-0001-VERSIONING
title: Project Versioning V1
version: V1.0
status: Established
owner: Project Center
department: 13 Project Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - project-versioning
  - release-governance
  - project-framework
---

# Project Versioning V1

## Purpose

Project Versioning V1 defines how Project Framework objects are versioned, changed, released, and archived.

Versioning preserves traceability from Project planning to Sprint execution, Milestone acceptance, and Release approval.

## Version Format

Project Framework uses semantic versioning:

```text
VMAJOR.MINOR.PATCH
```

Example:

```text
V1.0.0
```

## Version Scope

| Object | Versioning Rule |
|---|---|
| Project | Version changes when project scope, lifecycle structure, ownership, or release baseline changes. |
| Sprint | Version changes when sprint dates, goals, or task scope materially change. |
| Milestone | Version changes when deliverables, gate reference, or acceptance conditions change. |
| Release | Version changes for each approved release package. |

## Change Levels

| Level | Meaning | Example |
|---|---|---|
| Major | Structural change to Project scope or release baseline. | `V1.0.0` to `V2.0.0` |
| Minor | Planned addition or scope extension that preserves the current baseline. | `V1.0.0` to `V1.1.0` |
| Patch | Correction, clarification, or non-structural update. | `V1.0.0` to `V1.0.1` |

## Version Governance

1. Every Project must have a current version.
2. Every Release must declare the Project version it is based on.
3. Sprint and Milestone versions may be tracked when their scope changes materially.
4. Version changes must preserve Project ID stability.
5. Version changes must record reason, owner, date, affected objects, and approval when required.
6. Versioning must not modify Kernel, Workflow, or Capability.

## Release Baseline Rule

A Release can be approved only when:

1. Parent Project is identifiable.
2. Release Version is declared.
3. Release Notes are complete.
4. Required Milestones are passed or explicitly waived by approval.
5. Approval is recorded.
6. Repository references and supporting evidence are traceable.

## Archive Rule

Archived Project versions, Sprint versions, Milestone versions, and Release versions must remain referenceable.

Archived versions must not be overwritten. New work must create a new version or new object reference.

## Boundary Confirmation

Project Versioning:

1. Does not change Kernel versioning.
2. Does not change Workflow versioning.
3. Does not change Capability versioning.
4. Applies only to Project Framework objects.

