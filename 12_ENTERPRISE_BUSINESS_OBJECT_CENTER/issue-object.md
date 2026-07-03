---
id: OBJECT-0001-ISSUE
title: Issue Object V1
version: V1.0
status: Established
owner: Enterprise Business Object Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - business-object
  - issue-object
  - business-layer
---

# Issue Object V1

## Object Definition

Issue Object defines a problem, risk, exception, blocker, or defect discovered during enterprise business work.

Issue Object captures ownership, severity, and resolution. It may trigger Decision, Change, or Event objects.

## Required Fields

| Field | Definition |
|---|---|
| Issue ID | Stable unique identifier for the Issue Object. Format: `ISS-YYYY-NNNN`. |
| Category | Classification of the issue. |
| Severity | Impact level of the issue. |
| Owner | Accountable role or person responsible for issue resolution. |
| Resolution | Resolution status, action, result, or closure reference. |

## Category Rule

Allowed category values:

| Category | Meaning |
|---|---|
| Requirement | Issue related to missing, unclear, or conflicting requirement. |
| Resource | Issue related to people, budget, material, time, or capacity. |
| Quality | Issue related to output quality, standard, evidence, or acceptance. |
| Compliance | Issue related to policy, legal, regulatory, or governance constraint. |
| Dependency | Issue related to upstream or downstream object, system, or owner. |
| Runtime | Issue related to execution environment or operational execution. |
| Repository | Issue related to data reference, data completeness, or data integrity. |

## Severity Rule

Allowed severity values:

| Severity | Meaning |
|---|---|
| Critical | Stops project or creates unacceptable enterprise risk. |
| High | Blocks task or decision until resolved. |
| Medium | Affects quality, schedule, or dependency but has a workaround. |
| Low | Minor issue that should be tracked but does not block progress. |

## Resolution Rule

Resolution must state one of:

1. Open.
2. Mitigated.
3. Resolved.
4. Accepted Risk.
5. Converted to Change.
6. Escalated to Decision.
7. Archived.

## Relationship Rules

1. Issue may be linked to Project, Task, Decision, Change, or Event.
2. Issue may trigger Decision when authority is required.
3. Issue may trigger Change when object modification is required.
4. Issue may trigger Event when the occurrence must be observed or recorded.
5. Issue Object does not execute remediation. Runtime or owner execution handles remediation.

## Quality Rule

Issue Object is valid only when Issue ID, Category, Severity, Owner, and Resolution are defined.

