---
id: WORKFLOW-0004
title: New Product Development Workflow Template V1
version: V1.0
status: Approved
owner: Business Workflow Center
reviewer: CEO Office
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - WORKFLOW-0001
  - WORKFLOW-0002
  - WORKFLOW-0003
tags:
  - workflow-template
  - new-product-development
  - product-lifecycle
  - governance-only
---

# New Product Development Workflow Template V1

## Purpose

This document establishes the standard AIOS Enterprise workflow template for all future new product development work.

The template is reusable for unlimited future products. It must not be bound to any real product, real Repository ID, business case, launch, SKU, supplier, marketplace listing, or production record.

## Workflow Object

| Field | Value |
|---|---|
| Workflow Name | New Product Development |
| Workflow Type | Standard Workflow Template |
| Lifecycle | Product Lifecycle |
| Workflow Owner | Business Workflow Center |
| Business Objective | Govern the standard cross-department path from product opportunity to post launch review. |
| Participants | Strategy Center, Product R&D, Brand Center, Packaging Design, Compliance, Supply Chain, Production, Digital Platform, E-commerce Operations, Business Intelligence, CEO Office. |
| Trigger | Approved new product opportunity or approved product development request. |
| Input | Opportunity evidence, business objective, product definition input, market signal, brand guidance, compliance constraints, supply constraints. |
| Output | Approved product launch readiness package, marketplace launch readiness, post launch review record. |
| Lifecycle Status Coverage | Planning, Active Development, Validation, Released, Growth, Optimization. |
| Related Repository | Template-level repository references only. No real Repository ID is assigned. |
| Related Library | Template-level library references only. No real Library content is copied. |
| Related Project | Future project reference placeholder only. |
| Related AI Capability | Approved AI support may be referenced by future instances. This template does not implement AI Capability. |
| KPI | Cycle time, gate pass rate, validation readiness, launch readiness, post launch review completion. |
| Status | Template Approved |

## Stage Sequence

```text
Stage 01 Opportunity Identification
-> Stage 02 Product Definition
-> Stage 03 Research & Development
-> Stage 04 Prototype
-> Stage 05 Validation
-> Stage 06 Packaging Design
-> Stage 07 Compliance
-> Stage 08 Supply Chain Preparation
-> Stage 09 Production Readiness
-> Stage 10 Digital Platform Preparation
-> Stage 11 Marketplace Launch
-> Stage 12 Post Launch Review
```

## Template Files

| File | Purpose |
|---|---|
| `new-product-workflow.md` | Workflow template summary, lifecycle relationship, sequence, and boundaries. |
| `new-product-stage-definition.md` | Full 12-stage definition with human-readable and machine-readable fields. |
| `new-product-deliverables.md` | Standard deliverable catalog and reference requirements. |
| `new-product-gates.md` | Stage gate catalog, approval roles, pass rules, fail rules, and next stage routing. |
| `new-product-reference-model.md` | Repository, Library, Digital Asset, Compliance Reference, and no-copy rules. |
| `new-product-raci.md` | Department accountability and participation model. |
| `new-product-checklist.md` | Template acceptance and future instantiation checklist. |

## Machine Readable Contract

Each Stage must define:

1. Input.
2. Output.
3. Trigger.
4. Required Deliverables.
5. Next Stage.
6. AI Runtime Hint.

AI Runtime Hint is reserved for future AI Runtime interpretation only. It does not create AI Runtime, Automation, Agent, Engine, or Capability.

## Boundary Confirmation

This workflow template:

1. Does not bind to a real product.
2. Does not reference any real Repository ID.
3. Does not create business data.
4. Does not create a concrete product project.
5. Does not copy Repository, Library, Digital Asset, or Compliance Reference data.
6. Does not modify AIOS Core.
7. Does not modify AIOS Platform.
8. Does not modify Repository, Library, Website, or Digital Platform.
9. Does not modify Lifecycle Foundation or Workflow Foundation.
10. Establishes a reusable Workflow Template only.

