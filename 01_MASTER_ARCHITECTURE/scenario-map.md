---
id: MASTER-SCENARIO-MAP-0001
title: Scenario Map V1
version: V1.0
status: Draft
owner: AIOS Platform
reviewer: AIOS Platform Governance
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - MASTER-ARCH-MAP-0001
related:
  - 30_BUSINESS_SCENARIO/scenario-catalog.md
  - 30_BUSINESS_SCENARIO/scenario-routing.md
tags:
  - scenario-map
  - scenario-catalog
---

# Scenario Map V1

## Purpose

This document lists the Business Scenario catalog and navigation relationships.

## Business Scenario Catalog

| Scenario | Primary Studio | Typical Output |
|---|---|---|
| New Product Development | Product Studio | Product Studio Task, Factory Requirement, BOM Change |
| Packaging Upgrade | Packaging Studio | Packaging Studio Task, Listing Update |
| Formula Upgrade | Product Studio | Product Studio Task, BOM Change |
| Review Driven Optimization | Operation Studio, Product Studio, Packaging Studio | Operation Studio Task, Product Studio Task, Packaging Studio Task |
| Factory Change | Product Studio, Factory Studio planned | Factory Requirement, BOM Change |
| Compliance Update | Product Studio, Packaging Studio, Operation Studio | Product Studio Task, Packaging Studio Task, Listing Update |
| Brand Asset Development | Brand Studio | Brand Studio Task |
| Brand Asset Creation | Brand Studio | Brand Studio Task |
| SKU Launch | Product Studio, Operation Studio | Product Studio Task, Operation Studio Task, Listing Update |
| Operation Optimization | Operation Studio | Operation Studio Task, Listing Update |

## Scenario Relationship

```text
Business Input
-> Scenario Detection
-> Scenario Classification
-> Studio Mapping
-> Capability Allocation
-> Routed Output
```

## Scenario Boundary

Scenario definitions organize and route business logic.

They do not directly execute business and do not modify Core, Platform, Studio, Capability, Workflow, Engine, Runtime, Agent, or Automation.
