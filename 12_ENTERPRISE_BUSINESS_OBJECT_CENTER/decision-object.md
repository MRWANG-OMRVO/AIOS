---
id: OBJECT-0001-DECISION
title: Decision Object V1
version: V1.0
status: Established
owner: Enterprise Business Object Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - business-object
  - decision-object
  - business-layer
---

# Decision Object V1

## Object Definition

Decision Object defines an approval, rejection, routing, escalation, or selection result created during enterprise business work.

Decision Object records the result and reference. It does not replace approval workflow or governance policy.

## Required Fields

| Field | Definition |
|---|---|
| Decision ID | Stable unique identifier for the Decision Object. Format: `DEC-YYYY-NNNN`. |
| Decision Type | Category of decision being made. |
| Approver | Role or person authorized to approve, reject, or route the decision. |
| Decision Result | Final result of the decision. |
| Repository Reference | Reference to evidence, approval record, policy, source document, or decision log stored in Repository. |

## Decision Type Rule

Allowed decision type values:

| Decision Type | Meaning |
|---|---|
| Approval | Authorizes continuation, release, or acceptance. |
| Rejection | Blocks or denies continuation. |
| Routing | Sends work to another owner, stage, workflow, or review path. |
| Escalation | Sends decision authority to a higher governance level. |
| Exception | Approves a controlled exception from normal rule or path. |

## Decision Result Rule

Allowed decision result values:

| Decision Result | Meaning |
|---|---|
| Approved | Work may proceed under the stated condition. |
| Rejected | Work must stop or return for correction. |
| Conditional Approval | Work may proceed only when listed conditions are satisfied. |
| Escalated | Decision authority has moved upward. |
| Deferred | Decision is postponed and cannot be treated as approved. |

## Relationship Rules

1. Decision may be created by Project, Task, Issue, or Change activity.
2. Decision may unblock Task, resolve Issue, approve Change, or route Project.
3. Decision must reference Repository evidence when evidence exists.
4. Decision Object must not modify Workflow Gate definitions.
5. Decision Object must not replace governance approval rules.

## Quality Rule

Decision Object is valid only when Decision ID, Decision Type, Approver, Decision Result, and Repository Reference are defined or explicitly marked as not applicable.

