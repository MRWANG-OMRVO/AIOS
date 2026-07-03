---
id: CAP-CDL-0001
title: Capability Development Lifecycle
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-06-30
updated: 2026-06-30
depends_on:
  - ARCH-META-STD-001
  - ARCH-LIFE-STD-001
  - CAP-BASE-0001
related:
  - 02_INFRASTRUCTURE/metadata-standard.md
  - 02_INFRASTRUCTURE/lifecycle-standard.md
  - 03_CAPABILITY/BASE/capability-template.md
tags:
  - capability
  - lifecycle
  - development
---

# Capability Development Lifecycle

## Document Metadata

| Field | Value |
|---|---|
| Document ID | CAP-CDL-0001 |
| Version | V1.0 |
| Status | Draft |
| Owner | AIOS Core |
| Scope | Development lifecycle for all AIOS Capabilities |
| Related Task | AIOS-TASK-0006 |

## Purpose

This specification defines the Capability Development Lifecycle, also called CDL.

CDL is the unified development process for all AIOS capabilities, including Growth, Brand, Product, Supply, Knowledge, and future capability domains.

This document does not create any concrete capability and does not modify the Capability Template.

## Scope

This lifecycle applies to every AIOS Capability from early idea to production use and continuous improvement.

It defines:

1. Lifecycle stages
2. Required inputs
3. Expected outputs
4. Exit criteria
5. Responsible roles
6. Stage transition rules

This standard is compatible with the Metadata Standard and Lifecycle Standard.

## Lifecycle Overview

Capability Development Lifecycle stages:

```text
Idea
  ↓
Definition
  ↓
Knowledge Collection
  ↓
Workflow Design
  ↓
Decision Rules
  ↓
Metrics Definition
  ↓
Automation Readiness
  ↓
Validation
  ↓
Production
  ↓
Continuous Improvement
```

A Capability must complete the previous stage before entering the next stage.

## Lifecycle Compatibility

CDL stages map to the repository Lifecycle Standard as follows:

| CDL Stage | Compatible Lifecycle Status |
|---|---|
| Idea | Draft |
| Definition | Draft |
| Knowledge Collection | Draft / Review |
| Workflow Design | Review |
| Decision Rules | Review |
| Metrics Definition | Review |
| Automation Readiness | Review / Approved |
| Validation | Approved / Running |
| Production | Running |
| Continuous Improvement | Running / Completed |

The Lifecycle Standard remains the repository-level status authority. CDL defines the capability-specific development flow.

## Stage Transition Rules

General transition rules:

1. A Capability must complete the current stage before entering the next stage.
2. Each stage must produce its Expected Outputs.
3. Each stage must meet its Exit Criteria.
4. If Exit Criteria are not met, the Capability must remain in the current stage or return to a previous stage.
5. A Capability cannot enter Production without completing Validation.
6. A Capability cannot enter Automation Readiness unless Workflow, Decision Rules, and Metrics are defined.
7. Continuous Improvement must not rewrite historical Production records.

## 1. Idea

### Purpose

Capture a potential capability need before formal definition.

### Required Inputs

1. Problem statement
2. Opportunity signal
3. User or organizational need
4. Initial owner or proposer

### Expected Outputs

1. Capability idea note
2. Initial scope hypothesis
3. Initial value hypothesis

### Exit Criteria

1. The capability idea is clearly named.
2. The problem or opportunity is understandable.
3. A responsible role is identified.
4. The idea is accepted for Definition or rejected.

### Responsible Role

Capability proposer or AIOS Core.

## 2. Definition

### Purpose

Define what the capability is, what it covers, and what it excludes.

### Required Inputs

1. Approved idea note
2. Capability Template
3. Metadata Standard
4. Naming Standard

### Expected Outputs

1. Capability purpose
2. Capability scope
3. Initial metadata
4. Initial owner
5. Exclusion boundaries

### Exit Criteria

1. Purpose is written.
2. Scope is written.
3. Owner is assigned.
4. Capability ID is assigned.
5. The capability does not duplicate an existing capability.

### Responsible Role

AIOS Core with the proposed capability owner.

## 3. Knowledge Collection

### Purpose

Collect the knowledge required for the capability to operate.

### Required Inputs

1. Capability definition
2. Knowledge Object Definition
3. Existing knowledge records
4. Related decision records
5. Relevant internal or external sources

### Expected Outputs

1. Knowledge dependency list
2. Source list
3. Confidence assessment
4. Knowledge gaps

### Exit Criteria

1. Required knowledge dependencies are listed.
2. Source quality is identified.
3. Confidence level is assigned where possible.
4. Critical knowledge gaps are visible.

### Responsible Role

Capability owner with AIOS Core review.

## 4. Workflow Design

### Purpose

Design how the capability operates from input to output.

### Required Inputs

1. Capability definition
2. Knowledge dependencies
3. Expected outputs
4. User or organizational use case

### Expected Outputs

1. Trigger definition
2. Workflow steps
3. Review points
4. Output destination
5. Memory update point

### Exit Criteria

1. Workflow has clear trigger.
2. Workflow has ordered steps.
3. Workflow identifies review and decision points.
4. Workflow identifies output destination.
5. Workflow identifies what should be remembered.

### Responsible Role

Capability owner with AIOS Core.

## 5. Decision Rules

### Purpose

Define how the capability supports decisions and what it cannot decide.

### Required Inputs

1. Workflow design
2. Governance rules
3. Decision System requirements
4. Approval boundaries

### Expected Outputs

1. Supported decision types
2. Prohibited decision types
3. Approval requirements
4. Decision logging requirements
5. Escalation rules

### Exit Criteria

1. Decision boundaries are clear.
2. Approval requirements are defined.
3. Decision logging requirements are defined.
4. The capability cannot bypass CEO, DEC, or approved governance boundaries.

### Responsible Role

AIOS Core with relevant executive owner.

## 6. Metrics Definition

### Purpose

Define how the capability will be measured.

### Required Inputs

1. Capability purpose
2. Workflow design
3. Decision rules
4. Expected outputs

### Expected Outputs

1. Quality metrics
2. Speed or cycle metrics
3. Decision usefulness metrics
4. Learning or memory metrics
5. Review frequency

### Exit Criteria

1. Metrics are defined.
2. Metrics are reviewable.
3. Metrics align with capability purpose.
4. Metrics do not encourage bypassing governance.

### Responsible Role

Capability owner with AIOS Core review.

## 7. Automation Readiness

### Purpose

Assess whether the capability is ready for automation or should remain manual or assisted.

### Required Inputs

1. Workflow design
2. Decision rules
3. Metrics
4. Risk assessment
5. Approval boundaries

### Expected Outputs

1. Automation readiness status
2. Automation candidates
3. Automation restrictions
4. Required safeguards
5. Human approval points

### Exit Criteria

1. Automation status is declared.
2. Risks are identified.
3. Human approval points are defined.
4. No automation can execute without required approval.
5. Feedback loop is defined.

### Responsible Role

AIOS Core with capability owner.

## 8. Validation

### Purpose

Validate that the capability works as intended before Production.

### Required Inputs

1. Complete capability document
2. Workflow
3. Decision rules
4. Metrics
5. Test case or simulated cycle

### Expected Outputs

1. Validation record
2. Test result
3. Issues found
4. Required changes
5. Go / No-Go recommendation

### Exit Criteria

1. Validation has been performed.
2. Critical issues are resolved or documented.
3. Metrics can be measured.
4. Capability owner accepts the result.
5. AIOS Core approves Production readiness.

### Responsible Role

Capability owner with AIOS Core review.

## 9. Production

### Purpose

Operate the capability in approved use.

### Required Inputs

1. Approved capability document
2. Validation record
3. Production approval
4. Responsible owner
5. Monitoring method

### Expected Outputs

1. Active capability operation
2. Output records
3. Decision records where applicable
4. Memory updates
5. Performance data

### Exit Criteria

1. Capability is actively used under approved scope.
2. Outputs are recorded.
3. Decisions are logged where required.
4. Memory updates are captured.
5. Performance can be reviewed.

### Responsible Role

Capability owner.

## 10. Continuous Improvement

### Purpose

Improve the capability based on usage, feedback, metrics, and memory.

### Required Inputs

1. Production usage records
2. Metrics
3. Feedback
4. Decision outcomes
5. Memory records

### Expected Outputs

1. Improvement backlog
2. Version update proposal
3. Updated metrics or rules when needed
4. Archived obsolete practices
5. New knowledge or memory records

### Exit Criteria

1. Improvements are reviewed.
2. Version changes follow Metadata and Lifecycle standards.
3. Historical records remain traceable.
4. Obsolete items are archived when needed.

### Responsible Role

Capability owner with AIOS Core oversight.

## Modification Rules

1. CDL changes require review by AIOS Core.
2. Changes to stage order require a major version update.
3. Changes to stage details require a minor version update.
4. Typo or formatting fixes may use a patch version.
5. Existing capability history must not be rewritten by CDL updates.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0006.

This document defines a lifecycle standard only. It does not create a concrete Capability and does not modify the Capability Template.

