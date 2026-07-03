---
id: CAP-BASE-0001
title: Capability Template
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-06-30
updated: 2026-06-30
depends_on:
  - ARCH-META-STD-001
related:
  - 02_INFRASTRUCTURE/metadata-standard.md
  - 02_INFRASTRUCTURE/naming-standard.md
  - 02_INFRASTRUCTURE/lifecycle-standard.md
tags:
  - capability
  - template
  - domain-model
---

# Capability Template

## Document Metadata

| Field | Value |
|---|---|
| Document ID | CAP-BASE-0001 |
| Version | V1.0 |
| Status | Draft |
| Owner | AIOS Core |
| Scope | Base template for all future AIOS Capabilities |
| Related Task | AIOS-TASK-0004 |

## Purpose

This specification defines the base domain model template for all future AIOS Capabilities.

All future capabilities, including Growth, Brand, Product, Supply, Knowledge, and other capability domains, must be created based on this template.

This file does not define a concrete capability.

## Scope

This template applies to every future AIOS Capability document.

It defines the required sections, optional sections, and baseline structure that a capability must follow before it can be reviewed, approved, executed, measured, remembered, or automated.

This template does not modify existing Infrastructure standards and does not create a new concrete capability.

## Template Usage Rules

Future capability documents must:

1. Use the Metadata Standard YAML header.
2. Use `CAP-` IDs from the Naming Standard.
3. Use lifecycle states from the Lifecycle Standard.
4. Preserve all Mandatory sections.
5. Include Optional sections when relevant.
6. Avoid execution-specific details until the capability is approved.

## Section Requirement Matrix

| Section | Requirement | Reason |
|---|---|---|
| Purpose | Mandatory | Defines why the capability exists. |
| Scope | Mandatory | Defines what the capability covers and excludes. |
| Inputs | Mandatory | Defines what the capability consumes. |
| Outputs | Mandatory | Defines what the capability produces. |
| Knowledge Dependencies | Mandatory | Defines required knowledge sources. |
| Workflow | Mandatory | Defines the capability operating flow. |
| Decision Rules | Mandatory | Defines how the capability supports decisions. |
| Metrics | Mandatory | Defines how the capability is evaluated. |
| Memory | Mandatory | Defines what the capability must preserve. |
| Automation | Optional | Required only when automation is planned or allowed. |
| History | Mandatory | Preserves version and change history. |
| Related Capability | Optional | Required only when the capability connects to other capabilities. |

## 1. Purpose

Defines the purpose of the capability.

Minimum content:

1. Why this capability exists.
2. What organizational capability it supports.
3. What problem it is designed to solve.

Requirement: Mandatory.

## 2. Scope

Defines the boundaries of the capability.

Minimum content:

1. What the capability covers.
2. What the capability does not cover.
3. Which roles, systems, or assets may use it.

Requirement: Mandatory.

## 3. Inputs

Defines the information, data, signals, documents, or decisions required by the capability.

Minimum content:

1. Input name.
2. Input source.
3. Input type.
4. Required or optional status.
5. Refresh or update expectation.

Requirement: Mandatory.

Recommended format:

| Input | Source | Type | Required | Notes |
|---|---|---|---|---|
| TBD | TBD | TBD | Yes / No | TBD |

## 4. Outputs

Defines the expected outputs of the capability.

Minimum content:

1. Output name.
2. Output format.
3. Output owner or receiver.
4. Output status.
5. Whether the output creates a decision, knowledge record, memory record, workflow, or automation candidate.

Requirement: Mandatory.

Recommended format:

| Output | Format | Receiver | Status | Asset Type |
|---|---|---|---|---|
| TBD | TBD | TBD | Draft | TBD |

## 5. Knowledge Dependencies

Defines the knowledge assets required for the capability to operate correctly.

Minimum content:

1. Required knowledge documents.
2. Required decision history.
3. Required standards.
4. Required external or internal references.

Requirement: Mandatory.

Recommended format:

| Dependency | Type | Required | Source |
|---|---|---|---|
| TBD | Knowledge / Standard / Decision / Data | Yes / No | TBD |

## 6. Workflow

Defines the operating flow of the capability.

Minimum content:

1. Trigger.
2. Steps.
3. Review point.
4. Decision point.
5. Output destination.

Requirement: Mandatory.

Recommended format:

```text
Trigger
  ↓
Input Collection
  ↓
Analysis
  ↓
Review
  ↓
Output
  ↓
Memory Update
```

## 7. Decision Rules

Defines how the capability supports or influences decisions.

Minimum content:

1. What decisions this capability can support.
2. What decisions this capability cannot make.
3. What requires CEO, DEC, or owner approval.
4. What must be logged in the Decision System.

Requirement: Mandatory.

## 8. Metrics

Defines how the capability is measured.

Minimum content:

1. Quality metrics.
2. Speed or cycle metrics.
3. Decision usefulness metrics.
4. Learning or memory contribution metrics.

Requirement: Mandatory.

Recommended format:

| Metric | Definition | Target | Review Frequency |
|---|---|---|---|
| TBD | TBD | TBD | TBD |

## 9. Memory

Defines what this capability must preserve as organizational memory.

Minimum content:

1. Decisions to remember.
2. Patterns to remember.
3. Failed cases to remember.
4. Successful strategies to remember.
5. Updates that should flow into Knowledge or Memory systems.

Requirement: Mandatory.

## 10. Automation

Defines whether and how this capability may become automated.

Minimum content:

1. Automation candidates.
2. Automation restrictions.
3. Approval requirements.
4. Required safeguards.
5. Feedback loop requirements.

Requirement: Optional.

This section becomes Mandatory if the capability is proposed for automation.

## 11. History

Records version history and major changes for the capability.

Minimum content:

1. Version.
2. Date.
3. Change type.
4. Summary.
5. Owner.

Requirement: Mandatory.

Recommended format:

| Version | Date | Change Type | Summary | Owner |
|---|---|---|---|---|
| V1.0 | YYYY-MM-DD | Initial Release | Created capability document. | AIOS Core |

## 12. Related Capability

Defines relationships to other capabilities.

Minimum content:

1. Related capability ID.
2. Relationship type.
3. Dependency direction.
4. Notes.

Requirement: Optional.

Recommended format:

| Capability | Relationship | Direction | Notes |
|---|---|---|---|
| TBD | Related / Depends On / Enables / Conflicts With | Inbound / Outbound / Bidirectional | TBD |

## Compatibility Rules

This template is compatible with:

1. Metadata Standard
2. Naming Standard
3. Lifecycle Standard
4. AIOS V0.1 Repository

Future capability documents must not conflict with these standards.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0004.

This file is a base template only. It does not create or expand any concrete capability.

