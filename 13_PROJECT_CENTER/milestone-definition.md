---
id: PROJECT-0001-MILESTONE
title: Milestone Definition V1
version: V1.0
status: Established
owner: Project Center
department: 13 Project Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - milestone-definition
  - project-object
  - gate
---

# Milestone Definition V1

## Object Definition

Milestone defines a gate-based outcome checkpoint under a Project.

A Milestone confirms that required deliverables, gate conditions, and review status are visible before a Project proceeds to release or the next execution segment.

## Required Fields

| Field | Definition |
|---|---|
| Milestone ID | Stable unique identifier for the Milestone. Format: `MS-YYYY-NNNN`. |
| Project | Parent Project reference. |
| Deliverables | Required outputs, artifacts, records, or evidence for the Milestone. |
| Gate | Gate or review checkpoint referenced by the Milestone. Reference only. |
| Status | Current Milestone status. |

## Status Values

| Status | Meaning |
|---|---|
| Planned | Milestone is defined but not yet active. |
| In Progress | Deliverables are being prepared or reviewed. |
| Pending Gate | Gate review is required before completion. |
| Passed | Gate conditions are met and Milestone is accepted. |
| Failed | Gate conditions are not met. |
| Deferred | Milestone is postponed by decision or dependency. |
| Cancelled | Milestone is no longer required. |

## Governance Rules

1. Milestone must belong to one Project.
2. Milestone must list required Deliverables or explicitly state that no deliverable is required.
3. Gate is a reference only; Milestone must not create or modify Workflow gates.
4. Milestone status must be traceable to deliverable evidence or gate decision.
5. Milestone may provide readiness input for Release approval.

## Quality Rule

Milestone is valid only when Milestone ID, Project, Deliverables, Gate, and Status are present or explicitly marked as not applicable.

