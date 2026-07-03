---
id: PROJECT-0001-SPRINT
title: Sprint Definition V1
version: V1.0
status: Established
owner: Project Center
department: 13 Project Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - sprint-definition
  - project-object
  - execution-container
---

# Sprint Definition V1

## Object Definition

Sprint defines a time-boxed execution container under a Project.

A Sprint groups tasks, dates, and goals so project execution can be planned, reviewed, and traced without changing Workflow or Capability definitions.

## Required Fields

| Field | Definition |
|---|---|
| Sprint ID | Stable unique identifier for the Sprint. Format: `SPR-YYYY-NNNN`. |
| Project | Parent Project reference. |
| Start | Sprint start date. |
| End | Sprint end date. |
| Tasks | Task references included in the Sprint. |
| Goals | Sprint goals, outcomes, or target results. |

## Status Values

| Status | Meaning |
|---|---|
| Planned | Sprint is defined but not started. |
| Active | Sprint is in execution. |
| Review | Sprint is under review or closure assessment. |
| Completed | Sprint goals and task review are complete. |
| Interrupted | Sprint was stopped before normal completion. |
| Cancelled | Sprint is no longer required. |

## Governance Rules

1. Sprint must belong to one Project.
2. Sprint must have Start and End dates.
3. Sprint Tasks must reference Task objects or approved task records.
4. Sprint Goals must be outcome-oriented and reviewable.
5. Sprint may group work but must not modify Workflow stages or Capability logic.
6. Sprint completion should feed Project status, Milestone readiness, or Release preparation when applicable.

## Quality Rule

Sprint is valid only when Sprint ID, Project, Start, End, Tasks, and Goals are present or explicitly marked as not applicable.

