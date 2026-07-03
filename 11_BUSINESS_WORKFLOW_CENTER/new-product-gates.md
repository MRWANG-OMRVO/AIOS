---
id: NPD-GATES-0001
title: New Product Development Gates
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
  - gates
  - new-product-development
---

# New Product Development Gates

## Purpose

This document defines the approval gates for each stage of the New Product Development Workflow Template.

## Gate Catalog

| Stage | Approval Gate | Approval Role | Pass Rule | Fail Rule | Next Stage |
|---|---|---|---|---|---|
| Stage 01 | Opportunity Approval Gate | Strategy Lead or CEO Office delegate. | Opportunity brief is complete, aligned with business objective, and has enough evidence for definition. | Return for more evidence or reject opportunity. | Stage 02 Product Definition. |
| Stage 02 | Product Definition Gate | Product R&D Lead. | Product definition, requirements, and initial risks are clear enough for R&D. | Return to Product Definition or return to Opportunity Identification. | Stage 03 Research & Development. |
| Stage 03 | R&D Feasibility Gate | Product R&D Lead with required technical reviewer. | Feasible technical path is selected and documented. | Return for technical research, block workflow, or reject approach. | Stage 04 Prototype. |
| Stage 04 | Prototype Gate | Product R&D Lead. | Prototype plan and review record satisfy target requirements for validation. | Return for prototype revision or block workflow. | Stage 05 Validation. |
| Stage 05 | Validation Gate | Validation Owner with Product R&D Lead. | Validation report passes requirements or approved exceptions are recorded. | Return to Prototype, return to R&D, or block workflow. | Stage 06 Packaging Design. |
| Stage 06 | Packaging Approval Gate | Packaging Design Lead with Brand review. | Packaging brief, design package, and review record are complete and ready for compliance. | Return for design revision or brand alignment. | Stage 07 Compliance. |
| Stage 07 | Compliance Gate | Compliance Reviewer. | Required compliance references, claims review, and approval record are complete. | Return to Packaging Design, Product Definition, or block workflow for compliance issue. | Stage 08 Supply Chain Preparation. |
| Stage 08 | Supply Chain Gate | Supply Chain Owner. | Supplier readiness, costing, and supply risk are acceptable for production readiness. | Return for sourcing revision, cost review, or block workflow. | Stage 09 Production Readiness. |
| Stage 09 | Production Readiness Gate | Production Readiness Owner. | Production readiness checklist, quality control plan, and release readiness are approved. | Return to Supply Chain Preparation, Validation, or block workflow. | Stage 10 Digital Platform Preparation. |
| Stage 10 | Digital Readiness Gate | Digital Platform Owner. | Content brief, page readiness, and asset references are complete and compliance-safe. | Return for content, asset, claim, or page readiness revision. | Stage 11 Marketplace Launch. |
| Stage 11 | Launch Gate | E-commerce Operations Launch Owner. | Listing package, launch plan, supply readiness, and channel readiness are approved. | Hold launch, return to Digital Preparation, or return to Supply Chain Preparation. | Stage 12 Post Launch Review. |
| Stage 12 | Post Launch Review Gate | Business Intelligence Lead with CEO Office review when required. | Review report, improvement backlog, and lifecycle recommendation are complete. | Return for more launch evidence or create follow-up action. | Terminal Review Completion. |

## Gate Object Fields

Every gate must define:

1. Gate ID.
2. Gate Name.
3. Gate Type.
4. Required Deliverables.
5. Approval Role.
6. Approval Rule.
7. Pass Criteria.
8. Fail Action.
9. Next Stage.

## Gate Boundary

Gate definitions are approval and routing controls only.

They do not execute automation, create business data, copy source records, or bind the template to a real product.

