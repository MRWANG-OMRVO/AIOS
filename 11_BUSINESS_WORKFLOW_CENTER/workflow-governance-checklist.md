---
id: WORKFLOW-CHECK-0001
title: Workflow Governance Checklist
version: V1.0
status: Approved
owner: Business Workflow Center
reviewer: CEO Office
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - WORKFLOW-0001
tags:
  - workflow-checklist
  - governance-review
  - governance-only
---

# Workflow Governance Checklist

## Purpose

This checklist is the acceptance standard for future workflow review.

No workflow may become Approved or Active unless this checklist is passed.

## Definition Checklist

| Item | Pass Criteria | Status |
|---|---|---|
| Workflow ID | Unique stable ID exists. | Required |
| Workflow Name | Clear business name exists. | Required |
| Purpose | Business purpose is defined. | Required |
| Scope | Included and excluded scope is defined. | Required |
| Boundary | Workflow boundary is explicitly confirmed. | Required |
| Trigger | Trigger source, condition, evidence, and authorization are defined. | Required |
| Completion Criteria | Completion criteria are measurable. | Required |

## Lifecycle Checklist

| Item | Pass Criteria | Status |
|---|---|---|
| Lifecycle Status | Uses Draft, Review, Approved, Active, Deprecated, or Archived. | Required |
| Transition Rule | Current status transition is allowed. | Required |
| Active Readiness | Approved definition, owner, inputs, outputs, dependencies, and change log exist. | Required for Active |
| Archive Rule | Deprecation and archive rule exists. | Required |

## Version Checklist

| Item | Pass Criteria | Status |
|---|---|---|
| Version Format | Uses Major.Minor.Revision. | Required |
| Version Impact | Major, Minor, or Revision impact is declared. | Required |
| Change Log | Date, version, type, summary, reason, owner, reviewer, and impact are recorded. | Required |
| Compatibility | Compatibility with previous version is declared. | Required for update |

## Owner Checklist

| Item | Pass Criteria | Status |
|---|---|---|
| Single Owner | Exactly one owner is assigned. | Required |
| Owner Responsibility | Maintenance, upgrade, acceptance, and archival are assigned to owner. | Required |
| Participants | Participating departments are listed. | Required |
| Department Boundary | Participants do not become workflow co-owners. | Required |

## Input Checklist

| Item | Pass Criteria | Status |
|---|---|---|
| Input Object | Required input object is named and traceable. | Required |
| Input Repository | Authoritative input location is declared. | Required |
| Input Trigger | Input trigger is defined. | Required |
| Input Dependency | Upstream dependencies are declared. | Required |

## Output Checklist

| Item | Pass Criteria | Status |
|---|---|---|
| Output Object | Output object is named and reviewable. | Required |
| Output Repository | Authoritative output location is declared. | Required |
| Output Consumer | Downstream consumer is declared. | Required |
| Completion Status | Final status values are defined. | Required |

## Relationship Checklist

| Item | Pass Criteria | Status |
|---|---|---|
| Department Relationship | Workflow crosses or coordinates departments without owning department data. | Required |
| AIOS Platform Relationship | Workflow may call AI Capability but does not implement it. | Required |
| Business Data Ownership | Business data owner remains unchanged. | Required |
| Capability Boundary | No Capability is created or modified. | Required |

## Boundary Checklist

| Item | Pass Criteria | Status |
|---|---|---|
| AIOS Core | Not modified. | Required |
| AIOS Platform | Not modified. | Required |
| Repository | Not created or modified. | Required |
| Library | Not created or modified. | Required |
| Digital Platform | Not modified. | Required |
| Department Responsibility | Not modified. | Required |
| Layer | Not created. | Required |
| Framework | Not created. | Required |
| Engine | Not created. | Required |
| Capability | Not created. | Required |
| Automation | Not created. | Required |
| Agent | Not created. | Required |
| Concrete Workflow | Not created by this governance task. | Required |

## Acceptance Result

Workflow Governance V1 is accepted when:

1. Governance standard exists.
2. Definition standard exists.
3. Lifecycle standard exists.
4. Versioning standard exists.
5. Owner model exists.
6. Input and output standard exists.
7. Documentation standard exists.
8. Checklist exists.
9. Boundary requirements are satisfied.

