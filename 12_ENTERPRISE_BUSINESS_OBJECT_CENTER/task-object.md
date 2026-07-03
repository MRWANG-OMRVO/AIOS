---
id: OBJECT-0001-TASK
title: Task Object V1
version: V1.0
status: Established
owner: Enterprise Business Object Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - business-object
  - task-object
  - business-layer
---

# Task Object V1

## Object Definition

Task Object defines a concrete business work unit under a Project and Stage.

Task is the operational object that receives input, produces output, and carries status. It may reference Workflow Stage but does not own Workflow logic.

## Required Fields

| Field | Definition |
|---|---|
| Task ID | Stable unique identifier for the Task Object. Format: `TSK-YYYY-NNNN`. |
| Project | Reference to the parent Project Object. |
| Stage | Reference to the Workflow Stage or business stage where the task belongs. |
| Owner | Accountable role or person responsible for task completion and output quality. |
| Input | Required input references, data references, context, or upstream object references. |
| Output | Expected or produced output references, deliverables, evidence, or result objects. |
| Status | Current operating status of the task. |

## Status Rule

Allowed status values:

| Status | Meaning |
|---|---|
| Not Started | Task has been defined but not begun. |
| In Progress | Task is actively being worked on. |
| Waiting Input | Task cannot proceed because required input is missing. |
| Pending Decision | Task requires a Decision Object. |
| Blocked | Task is blocked by an Issue Object or external dependency. |
| Completed | Task output has been produced and accepted. |
| Cancelled | Task is closed without completion by decision or change. |

## Input Rule

Task Input may reference:

1. Project Object.
2. Repository records.
3. Workflow Stage.
4. Prior Task output.
5. Decision Object.
6. Issue Object.

Task Input must not copy Repository-owned source data unless the copied value is only a small descriptive field required for object identification.

## Output Rule

Task Output may create or reference:

1. Repository records.
2. Decision Object.
3. Issue Object.
4. Change Object.
5. Event Object.
6. Deliverable references defined by Workflow.

Task Object records output reference and status. It does not store full deliverable content when Repository owns the source.

## Relationship Rules

1. Every Task must belong to one Project.
2. Every Task should reference one Stage when the Project uses a Workflow.
3. One Task may create many Decision, Issue, Change, or Event Objects.
4. Task Object does not execute Runtime actions directly.

## Quality Rule

Task Object is valid only when Task ID, Project, Stage, Owner, Input, Output, and Status are defined.

