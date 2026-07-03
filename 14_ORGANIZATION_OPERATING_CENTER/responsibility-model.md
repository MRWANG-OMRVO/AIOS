---
id: ORG-0001-RESPONSIBILITY
title: Responsibility Model V1
version: V1.0
status: Established
owner: Organization Operating Center
department: 14 Organization Operating Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - responsibility-model
  - raci
  - organization-model
---

# Responsibility Model V1

## Purpose

Responsibility Model V1 defines the responsibility assignment model for AIOS Enterprise Organization Framework.

The model is compatible with the existing RACI concept and provides a unified way to assign responsibility across Department, Role, Project, Workflow, and Task references.

## Responsibility Types

| Type | Definition |
|---|---|
| Responsible | Role or Department that performs the work and produces the required output. |
| Accountable | Role or Department that owns the final outcome, decision, quality, or acceptance. |
| Consulted | Role or Department that provides required input before work, review, or decision. |
| Informed | Role or Department that must receive status, outcome, decision, or release information. |

## RACI Compatibility

The Responsibility Model may be represented as RACI:

| RACI | Organization Responsibility |
|---|---|
| R | Responsible |
| A | Accountable |
| C | Consulted |
| I | Informed |

RACI is a responsibility assignment method. Organization Framework owns the enterprise responsibility definitions.

## Assignment Rules

1. Every managed Project, Workflow, Task, decision, approval, or handover should identify Responsible and Accountable where applicable.
2. Only one Accountable owner should exist for a single final outcome unless a governance exception is documented.
3. Responsible may include one or more Roles or Departments.
4. Consulted must provide input before the defined decision or handover point.
5. Informed must receive the defined information but does not approve or execute the work.
6. Responsibility assignment must reference Department or Role and must not redefine those objects.

## Responsibility Record

Each responsibility assignment should include:

| Field | Definition |
|---|---|
| Responsibility ID | Stable responsibility assignment identifier. Format: `RESP-NNNN`. |
| Target Object | Project, Workflow, Task, decision, approval, handover, or other managed object being assigned. |
| Responsible | Department or Role performing the work. |
| Accountable | Department or Role owning the outcome. |
| Consulted | Department or Role providing required input. |
| Informed | Department or Role receiving status or outcome information. |
| Authority Reference | Authority rule applied to approval or decision, if applicable. |

## Quality Rule

Responsibility assignment is valid only when target object, Responsible, Accountable, Consulted, and Informed fields are present or explicitly marked as not applicable.

