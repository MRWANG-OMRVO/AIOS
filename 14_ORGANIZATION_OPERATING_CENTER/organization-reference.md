---
id: ORG-0001-REFERENCE
title: Organization Reference V1
version: V1.0
status: Established
owner: Organization Operating Center
department: 14 Organization Operating Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - organization-reference
  - project-reference
  - workflow-reference
  - task-reference
---

# Organization Reference V1

## Purpose

Organization Reference V1 defines how Project, Workflow, and Task reference Organization Framework objects.

Organization is the operating context for accountability, role assignment, approval, escalation, and department collaboration. Project, Workflow, and Task reference Organization but do not own Organization definitions.

## Reference Direction

```text
Project
-> Organization

Workflow
-> Organization

Task
-> Organization
```

Organization object references may resolve to:

```text
Department
-> Role
-> Responsibility
-> Authority
-> Collaboration
```

## Reference Matrix

| Referencing Object | Organization Reference Purpose |
|---|---|
| Project | Identify accountable Department, Owner Role, approval authority, and cross-department collaboration rules. |
| Workflow | Identify participating Departments, Role responsibilities, handover points, authority rules, and escalation paths. |
| Task | Identify Responsible Role, Accountable Role, consulted parties, informed parties, and decision or escalation boundary. |

## Project Reference Rules

1. Project may reference Department for accountable business ownership.
2. Project may reference Role for owner, reviewer, approver, or contributor assignment.
3. Project may reference Responsibility for RACI-compatible assignment.
4. Project may reference Authority for approvals, changes, and escalation.
5. Project may reference Collaboration for cross-department coordination.
6. Project must not redefine Organization objects.
7. Organization Framework must not modify Project Framework.

## Workflow Reference Rules

1. Workflow may reference Department for stage participation and handover responsibility.
2. Workflow may reference Role for stage owner, performer, reviewer, or approver assignment.
3. Workflow may reference Responsibility for RACI-compatible routing context.
4. Workflow may reference Authority for gate approval and escalation context.
5. Workflow may reference Collaboration for cross-department handover rules.
6. Workflow must not redefine Organization objects.
7. Organization Framework must not modify Workflow logic.

## Task Reference Rules

1. Task may reference Department for operating context.
2. Task may reference Role for assignee, owner, reviewer, or approver.
3. Task may reference Responsibility for Responsible, Accountable, Consulted, and Informed assignments.
4. Task may reference Authority for decision and escalation boundaries.
5. Task may reference Collaboration when cross-department handover is required.
6. Task must not redefine Organization objects.

## Reference Integrity Rules

1. All Organization references must use stable IDs.
2. References must preserve upstream traceability to Department and Role where applicable.
3. Responsibility references must remain compatible with the Responsibility Model.
4. Authority references must remain compatible with the Authority Model.
5. Collaboration references must remain compatible with the Collaboration Model.
6. Missing Organization references must be marked as not applicable or pending assignment.

## Boundary Confirmation

This reference model confirms:

1. Project can reference Organization.
2. Workflow can reference Organization.
3. Task can reference Organization.
4. Organization Framework does not modify Project Framework.
5. Organization Framework does not modify Workflow.
6. Organization Framework does not modify Kernel or Capability.

