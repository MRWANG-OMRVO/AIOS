---
id: OBJECT-0001-CHANGE
title: Change Object V1
version: V1.0
status: Established
owner: Enterprise Business Object Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - business-object
  - change-object
  - business-layer
---

# Change Object V1

## Object Definition

Change Object defines an approved or proposed modification to a target object.

Change Object records reason, impact, approval, and version. It does not directly mutate the target object; the owning layer performs the actual update under its own rules.

## Required Fields

| Field | Definition |
|---|---|
| Change ID | Stable unique identifier for the Change Object. Format: `CHG-YYYY-NNNN`. |
| Target Object | Object, record, document, workflow reference, repository reference, or business object that the change affects. |
| Reason | Business reason or issue that requires the change. |
| Impact | Expected effect on scope, workflow reference, repository reference, owner, lifecycle, quality, schedule, or downstream object. |
| Approval | Decision or approver reference authorizing the change. |
| Version | Version assigned to the change record or target object update. |

## Change State Rule

Change status may be derived from Approval:

| Approval State | Meaning |
|---|---|
| Proposed | Change has been raised but not approved. |
| Approved | Change is authorized. |
| Rejected | Change must not be applied. |
| Conditional Approval | Change may be applied only when conditions are met. |
| Implemented | Approved change has been applied by the owning layer. |
| Archived | Change is retained for history and no longer active. |

## Version Rule

Version must follow one of:

1. Major version when identity, scope, or lifecycle meaning changes.
2. Minor version when structure or field set changes without identity change.
3. Patch version when wording, metadata, reference, or correction changes.
4. Archive version when a change is closed for historical record.

## Relationship Rules

1. Change may be triggered by Issue, Decision, Task, or Project activity.
2. Change must reference Approval before implementation.
3. Change may create Event after proposal, approval, rejection, implementation, or archive.
4. Change Object does not bypass the target object's owning layer.
5. Change Object must not modify Kernel, Repository, Workflow, or Capability directly.

## Quality Rule

Change Object is valid only when Change ID, Target Object, Reason, Impact, Approval, and Version are defined.

