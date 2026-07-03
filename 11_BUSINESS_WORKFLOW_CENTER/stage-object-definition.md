---
id: WORKFLOW-STAGE-0001
title: Stage Object Definition
version: V1.0
status: Approved
owner: Business Workflow Center
reviewer: CEO Office
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - WORKFLOW-0002
tags:
  - stage-object
  - object-definition
  - governance-only
---

# Stage Object Definition

## Purpose

This document defines the Stage Object used inside a Workflow Object.

Stage Object represents one ordered step in a workflow.

## Stage Object Required Fields

| Field | Definition | Requirement |
|---|---|---|
| Stage ID | Unique identifier within the workflow. | Required |
| Stage Name | Human-readable stage name. | Required |
| Stage Order | Sequence number or ordering rule inside the workflow. | Required |
| Owner Department | Department accountable for the stage activity. | Required |
| Owner Role | Role accountable for stage completion or coordination. | Required |
| Entry Criteria | Conditions required before the stage can begin. | Required |
| Exit Criteria | Conditions required before the stage can close. | Required |
| Input | Input references required by the stage. | Required |
| Output | Output references produced by the stage. | Required |
| Deliverables | Deliverable Objects required or produced by the stage. | Required |
| Gate | Gate Object used to review, approve, reject, or route the stage. | Required when applicable |
| AI Support | Approved AI Capability support reference. | Required when applicable |
| Dependencies | Upstream or downstream dependency references. | Required when applicable |
| Status | Current stage status. | Required |

## Stage Order Rule

Stage Order must make the sequence clear.

Branching is allowed only when the Gate Object declares the routing rule and Next Stage.

## Owner Department Rule

Owner Department owns the stage activity, not the workflow.

Department responsibilities remain unchanged.

## Entry Criteria Rule

Entry Criteria must define the conditions, input availability, dependency readiness, and authorization required before the stage starts.

## Exit Criteria Rule

Exit Criteria must define the deliverables, review result, gate outcome, and status required before the stage can close.

## Deliverable Rule

Each Stage must declare its Deliverables.

Each Deliverable must reference Repository and must not copy Repository data.

## AI Support Rule

AI Support is a reference to approved AI Capability support.

Stage Object must not implement AI Capability, prompt logic, model logic, automation, or agent behavior.

## Stage Status Rule

Allowed stage status values:

1. Not Started.
2. Ready.
3. In Progress.
4. Waiting for Input.
5. Waiting for Deliverable.
6. Waiting for Gate.
7. Blocked.
8. Passed.
9. Failed.
10. Skipped.
11. Completed.

## Stage Boundary

Stage Object does not create a department process by itself.

It only defines the stage position, ownership, entry, exit, deliverable, gate, dependency, and status inside a workflow.

