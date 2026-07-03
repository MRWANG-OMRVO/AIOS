---
id: WORKFLOW-LIFE-0001
title: Workflow Lifecycle
version: V1.0
status: Approved
owner: Business Workflow Center
reviewer: CEO Office
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - WORKFLOW-0001
tags:
  - workflow-lifecycle
  - governance-only
---

# Workflow Lifecycle

## Purpose

This document defines the required lifecycle states and transition rules for all future workflows.

## Lifecycle States

All workflows must use the following lifecycle states:

```text
Draft -> Review -> Approved -> Active -> Deprecated -> Archived
```

## State Definitions

| State | Definition | Allowed Use |
|---|---|---|
| Draft | Initial workflow proposal or incomplete definition. | May be edited freely by the owner. |
| Review | Complete workflow definition under governance review. | May not be activated. |
| Approved | Governance-approved workflow not yet active. | Ready for activation when business timing is confirmed. |
| Active | Workflow is valid for business use. | May be used by participating departments. |
| Deprecated | Workflow remains visible but should no longer be used for new cases. | Replacement or retirement plan must be declared. |
| Archived | Workflow is retired and retained only for audit and history. | Must not be used for business execution. |

## Transition Rules

| From | To | Required Condition |
|---|---|---|
| Draft | Review | Mandatory definition fields are complete. |
| Review | Draft | Review finds missing definition, unclear owner, or unresolved boundary issue. |
| Review | Approved | Governance checklist is passed. |
| Approved | Active | Owner confirms readiness and effective date. |
| Active | Deprecated | Owner confirms replacement, retirement, or material incompatibility. |
| Deprecated | Archived | Audit retention, replacement reference, and final status are complete. |
| Active | Review | Material change requires review before re-approval. |

## Status Control

Only the workflow owner may request a lifecycle transition.

Business Workflow Center reviews transition requests and confirms that documentation, versioning, and boundary requirements are satisfied.

CEO Office may require additional review for high-impact cross-department workflows.

## Active Workflow Requirements

An Active workflow must have:

1. Approved definition.
2. Assigned owner.
3. Declared participants.
4. Version number.
5. Input and output standard.
6. Completion criteria.
7. Dependency review.
8. Documentation location.
9. Change log.

## Deprecated Workflow Requirements

A Deprecated workflow must have:

1. Deprecation reason.
2. Effective deprecation date.
3. Replacement workflow reference, if any.
4. Open case handling rule.
5. Archive plan.

## Archived Workflow Requirements

An Archived workflow must have:

1. Final version.
2. Final owner.
3. Archive date.
4. Archive reason.
5. Link to replacement, if any.
6. Audit record.

