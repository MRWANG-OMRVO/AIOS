---
id: OBJECT-0001-PROJECT
title: Project Object V1
version: V1.0
status: Established
owner: Enterprise Business Object Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - business-object
  - project-object
  - business-layer
---

# Project Object V1

## Object Definition

Project Object defines the enterprise work container that groups tasks, workflow references, lifecycle state, status, and repository references.

Project is the root object of the Business Object chain.

## Required Fields

| Field | Definition |
|---|---|
| Project ID | Stable unique identifier for the Project Object. Format: `PRJ-YYYY-NNNN`. |
| Name | Human-readable project name. |
| Owner | Accountable role or person responsible for project outcome and object quality. |
| Workflow | Reference to the approved Workflow used by the project. Workflow is referenced only and is not modified by this object. |
| Lifecycle | Current lifecycle phase of the project. |
| Status | Current operating status of the project. |
| Repository References | References to Repository records, documents, evidence, or data locations used by the project. Repository data is not copied into this object. |

## Lifecycle Rule

Allowed lifecycle values:

| Lifecycle | Meaning |
|---|---|
| Draft | Project identity is created but not yet approved for operation. |
| Active | Project is approved and work is in progress. |
| Review | Project is under review, gate check, or management assessment. |
| Completed | Project outcome is accepted and active work is closed. |
| Suspended | Project is temporarily paused by decision or issue. |
| Archived | Project is retained for history and reference only. |

## Status Rule

Allowed status values:

| Status | Meaning |
|---|---|
| Not Started | Project has not begun execution. |
| In Progress | Project work is currently active. |
| Blocked | Project cannot proceed without decision, issue resolution, resource, or dependency. |
| Pending Decision | Project requires a Decision Object before continuation. |
| Completed | Project is complete. |
| Archived | Project is no longer active. |

## Relationship Rules

1. One Project may contain many Task Objects.
2. One Project may reference one primary Workflow.
3. One Project may reference many Repository records.
4. Project Object must not contain Repository source data.
5. Project Object must not define Workflow stages, gates, or routing logic.

## Quality Rule

Project Object is valid only when Project ID, Name, Owner, Workflow reference, Lifecycle, Status, and Repository References are present or explicitly marked as not applicable.

