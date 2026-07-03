---
id: NPD-CHECKLIST-0001
title: New Product Development Checklist
version: V1.0
status: Approved
owner: Business Workflow Center
reviewer: CEO Office
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - WORKFLOW-0004
tags:
  - workflow-template
  - checklist
  - new-product-development
---

# New Product Development Checklist

## Purpose

This checklist verifies that the New Product Development Workflow Template is complete and reusable.

## Template Completion Checklist

| Item | Acceptance Criteria | Status |
|---|---|---|
| Workflow Template | New Product Development template exists. | Required |
| Lifecycle | Product Lifecycle is referenced. | Required |
| Stage Count | 12 stages are defined. | Required |
| Stage Purpose | Every stage has Stage Purpose. | Required |
| Owner Department | Every stage has Owner Department. | Required |
| Owner Role | Every stage has Owner Role. | Required |
| Input | Every stage has Input. | Required |
| Output | Every stage has Output. | Required |
| Deliverables | Every stage has Deliverables. | Required |
| Gate | Every stage has Gate. | Required |
| Entry Criteria | Every stage has Entry Criteria. | Required |
| Exit Criteria | Every stage has Exit Criteria. | Required |
| Repository References | Every stage has Repository References. | Required |
| AI Support | Every stage has AI Support. | Required |
| Dependencies | Every stage has Dependencies. | Required |

## Machine Readable Checklist

| Item | Acceptance Criteria | Status |
|---|---|---|
| Input | Machine-readable Input exists for every stage. | Required |
| Output | Machine-readable Output exists for every stage. | Required |
| Trigger | Machine-readable Trigger exists for every stage. | Required |
| Required Deliverables | Machine-readable Required Deliverables exist for every stage. | Required |
| Next Stage | Machine-readable Next Stage exists for every stage. | Required |
| AI Runtime Hint | Machine-readable AI Runtime Hint exists for every stage. | Required |

## Deliverable Checklist

| Item | Acceptance Criteria | Status |
|---|---|---|
| Repository | Every deliverable requires Repository reference. | Required |
| Library | Every deliverable requires Library reference. | Required |
| Digital Asset | Digital Asset reference is required when applicable. | Required |
| Compliance Reference | Compliance Reference is required when applicable. | Required |
| No Copy | Deliverables do not copy referenced data. | Required |

## Gate Checklist

| Item | Acceptance Criteria | Status |
|---|---|---|
| Approval Gate | Every stage has Approval Gate. | Required |
| Approval Role | Every gate has Approval Role. | Required |
| Pass Rule | Every gate has Pass Rule. | Required |
| Fail Rule | Every gate has Fail Rule. | Required |
| Next Stage | Every gate has Next Stage. | Required |

## Boundary Checklist

| Boundary | Acceptance Criteria | Status |
|---|---|---|
| Real Product Binding | No real product is named or bound. | Required |
| Real Repository ID | No real Repository ID is used. | Required |
| Business Data | No business data is created. | Required |
| Repository Data | Repository data is not copied. | Required |
| Library Data | Library data is not copied. | Required |
| Digital Asset Data | Digital Asset content is not copied. | Required |
| Compliance Data | Compliance Reference content is not copied. | Required |
| Template Reuse | Template can be reused for unlimited future products. | Required |

## Future Instance Checklist

Future workflow instances must:

1. Assign product-specific identifiers outside this template.
2. Bind approved Repository references.
3. Bind approved Library references.
4. Bind Digital Asset references where applicable.
5. Bind Compliance References where applicable.
6. Preserve all 12 stages unless a governed template version changes the structure.
7. Record gate decisions and approval status.
8. Avoid copying source data into workflow records.

