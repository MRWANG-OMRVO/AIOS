---
id: PROJECT-0001-PROJECT
title: Project Definition V1
version: V1.0
status: Established
owner: Project Center
department: 13 Project Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - project-definition
  - project-object
  - first-business-object
---

# Project Definition V1

## Object Definition

Project defines the highest business object and primary enterprise work container in AIOS Enterprise.

Every business initiative, execution stream, product effort, operational program, and managed change must belong to a Project.

## Required Fields

| Field | Definition |
|---|---|
| Project ID | Stable unique identifier for the Project. Format: `PRJ-YYYY-NNNN`. |
| Project Name | Human-readable project name. |
| Department | Accountable department or business center. |
| Owner | Accountable role or person responsible for outcome, status, and object quality. |
| Lifecycle | Current phase of the Project lifecycle. |
| Workflow | Reference to the approved Workflow used by the Project. Reference only. |
| Repository References | References to repositories, documents, records, evidence, or data locations used by the Project. |
| Status | Current operating status of the Project. |
| Priority | Business priority used for sequencing and resource allocation. |

## Lifecycle Values

| Lifecycle | Meaning |
|---|---|
| Draft | Project identity is created but not yet approved for execution. |
| Planning | Scope, owner, references, workflow, and delivery structure are being defined. |
| Active | Project is approved and work is in progress. |
| Review | Project is under gate review, milestone review, or management review. |
| Release | Project output is preparing for release or approval. |
| Completed | Project outcome has been accepted and active work is closed. |
| Suspended | Project is paused by decision, blocker, or dependency. |
| Archived | Project is retained for history and reference only. |

## Status Values

| Status | Meaning |
|---|---|
| Not Started | Project has not begun execution. |
| In Progress | Project work is currently active. |
| Blocked | Project cannot proceed without resolution. |
| Pending Review | Project requires review or gate decision. |
| Pending Approval | Project requires approval before continuation or release. |
| Completed | Project delivery is complete. |
| Archived | Project is no longer active. |

## Priority Values

| Priority | Meaning |
|---|---|
| P0 | Critical enterprise priority. |
| P1 | High business priority. |
| P2 | Normal planned priority. |
| P3 | Low priority or backlog candidate. |

## Governance Rules

1. Project ID must remain stable for the full project lifecycle.
2. Project must have one accountable Owner.
3. Project must reference Department.
4. Project may reference Workflow but must not define or modify Workflow.
5. Project may reference Repository data but must not own Repository source data.
6. Project is the parent object for Sprint, Milestone, and Release.
7. Project is the required upstream reference for business execution.

## Quality Rule

Project is valid only when Project ID, Project Name, Department, Owner, Lifecycle, Workflow, Repository References, Status, and Priority are present or explicitly marked as not applicable.

