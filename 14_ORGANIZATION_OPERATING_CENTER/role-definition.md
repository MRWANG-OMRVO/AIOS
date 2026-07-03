---
id: ORG-0001-ROLE
title: Role Definition V1
version: V1.0
status: Established
owner: Organization Operating Center
department: 14 Organization Operating Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - role-definition
  - organization-model
  - responsibility-bearing-position
---

# Role Definition V1

## Object Definition

Role defines a responsibility-bearing position, function, or accountable operating identity inside a Department.

A Role is used by Project, Workflow, and Task to identify who owns, executes, reviews, approves, consults, or receives information about work.

## Required Fields

| Field | Definition |
|---|---|
| Role ID | Stable unique identifier for the Role. Format: `ROLE-NNNN`. |
| Role Name | Human-readable role name. |
| Department | Department reference to which the Role belongs. |
| Responsibilities | Responsibility references assigned to the Role. |
| Capabilities | Capability or skill references required by the Role. Reference only. |
| Decision Scope | Decisions the Role may make without escalation. |

## Field Rules

1. Role ID must remain stable after establishment.
2. Role Name must describe the operating identity, not only a person.
3. Department must reference an established Department.
4. Responsibilities must connect to the Responsibility Model.
5. Capabilities may reference approved Capability or skill definitions but must not create or modify Capability.
6. Decision Scope must define what the Role can decide, what it must escalate, and what it can only recommend.

## Role Governance Rules

1. A Role belongs to one primary Department.
2. A Role may participate in multiple Projects, Workflows, and Tasks by reference.
3. A Role may hold Responsible, Accountable, Consulted, or Informed assignments.
4. A Role may have Authority only within its defined Decision Scope.
5. A Role must not redefine Department, Workflow, Capability, Project, or Task structure.

## Quality Rule

Role is valid only when Role ID, Role Name, Department, Responsibilities, Capabilities, and Decision Scope are present or explicitly marked as not applicable.

