---
id: MASTER-STUDIO-MAP-0001
title: Studio Map V1
version: V1.0
status: Draft
owner: AIOS Platform
reviewer: AIOS Platform Governance
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - MASTER-ARCH-MAP-0001
related:
  - 20_PRODUCT_STUDIO/README.md
  - 04_PACKAGING_DESIGN/23_PACKAGING_STUDIO/README.md
  - 21_OPERATION_STUDIO/README.md
  - 22_BRAND_STUDIO/README.md
tags:
  - studio-map
  - studio-catalog
---

# Studio Map V1

## Purpose

This document lists the Studio catalog and relationships for navigation.

## Studio Catalog

| Studio | Department Name | Responsibility | Version | Status |
|---|---|---|---|---|
| Product Studio | 产品研发部门 | Product planning, requirement review, research direction, proposal review, and product capability routing. | V1.0 | Current |
| Packaging Studio | 包装设计部门 | Packaging brief, label information, compliance review, visual direction, print precheck, packaging case handling. | V1.0 | Current |
| Operation Studio | 运营部门 | Operation request intake, review intelligence routing, listing and operation optimization coordination. | V1.0 | Current |
| Brand Studio | 品牌部门 | Brand positioning, brand asset direction, brand review, and brand-related Scenario routing. | V1.0 | Current |
| Factory Studio | 工厂部门 | Factory requirements, production constraints, manufacturing change routing. | V1.0 | Planned |
| Knowledge Studio | 知识库部门 | Knowledge object governance, knowledge reference, and knowledge reuse support. | V1.0 | Planned |
| Finance Studio | 财务部门 | Cost, budget, margin, and financial review routing. | V1.0 | Planned |

## Studio Relationship

```text
Business Scenario
-> Studio Mapping
-> Studio Ownership
-> Capability Allocation
-> Routed Output
```

## Studio Boundary

This map does not create any Studio and does not modify any Studio repository.

Planned Studios are catalog positions only.
