---
id: MASTER-WORKFLOW-MAP-0001
title: Workflow Map V1
version: V1.0
status: Draft
owner: AIOS Platform
reviewer: AIOS Platform Governance
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - MASTER-ARCH-MAP-0001
related:
  - AIOS/15_WORKFLOW_LAYER/README.md
  - AIOS/04_WORKFLOW/PRODUCT_EVOLUTION/product-evolution-workflow.md
tags:
  - workflow-map
  - workflow-catalog
---

# Workflow Map V1

## Purpose

This document lists standard Workflow references for navigation.

## Workflow Catalog

| Workflow | Repository Reference | Owner | Version | Status | Responsibility |
|---|---|---|---|---|---|
| Workflow Layer Standard | `AIOS/15_WORKFLOW_LAYER/` | AIOS Core | V1.0 | Frozen | Core workflow architecture, lifecycle, routing, review, dependency, quality, and versioning. |
| Product Evolution Workflow | `AIOS/04_WORKFLOW/PRODUCT_EVOLUTION/product-evolution-workflow.md` | AIOS Core | V1.0 | Current | Product evolution workflow reference. |
| Product Studio Workflow | `20_PRODUCT_STUDIO/studio-workflow.md` | Product Studio | V1.0 | Current | Product Studio work routing and review flow. |
| Packaging Studio Workflow | `04_PACKAGING_DESIGN/23_PACKAGING_STUDIO/studio-workflow.md` | Packaging Studio | V1.0 | Current | Packaging Studio work routing and review flow. |
| Operation Studio Workflow | `21_OPERATION_STUDIO/studio-workflow.md` | Operation Studio | V1.0 | Current | Operation Studio work routing and review flow. |
| Brand Studio Workflow | `22_BRAND_STUDIO/studio-workflow.md` | Brand Studio | V1.0 | Current | Brand Studio work routing and review flow. |
| Packaging Capability Workflow Map | `20_PRODUCT_STUDIO/25_CAPABILITY_PACKAGING_V1/workflow-map.md` | Product Studio | V1.0 | Current | Packaging capability workflow reference. |
| Scenario Workflow | `30_BUSINESS_SCENARIO/scenario-workflow.md` | AIOS Business Scenario | V1.0 | Draft | Scenario detection, classification, Studio mapping, Capability allocation, plan, output, and completion model. |

## Workflow Relationship

```text
Scenario
-> Studio Workflow
-> Capability Workflow Reference
-> Interface Schema
-> Output
```

## Workflow Boundary

This map lists Workflow references only.

It does not create a new Workflow and does not modify existing Workflow files.
