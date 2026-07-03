---
id: BUSINESS-SCENARIO-ROUTING-0001
title: Scenario Routing V1
version: V1.0
status: Draft
owner: AIOS Business Scenario
reviewer: AIOS Platform
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - BUSINESS-SCENARIO-OUTPUT-0001
related:
  - scenario-decision-model.md
tags:
  - scenario-routing
  - studio-mapping
---

# Scenario Routing V1

## Purpose

This document defines Scenario routing rules.

## Routing Model

```text
Scenario -> Studio -> Capability -> Output
```

## Routing Rules

1. Scenario must route to Studio before Capability.
2. Scenario must route to Capability before Output.
3. Scenario must not bypass Studio.
4. Scenario must not bypass Capability.
5. Scenario must not directly execute business.
6. Scenario must not directly modify Core.
7. Scenario must not directly modify Platform.
8. Scenario must not directly modify Studio.

## Studio Mapping Table

| Scenario Type | Studio Mapping | Capability Allocation Direction | Output |
|---|---|---|---|
| New Product Development | Product Studio | Product planning and requirement capability reference | Product Studio Task, Factory Requirement, BOM Change |
| Packaging Upgrade | Packaging Studio | Packaging review and update capability reference | Packaging Studio Task, Listing Update |
| Formula Upgrade | Product Studio | Formula review and change capability reference | Product Studio Task, BOM Change |
| SKU Launch | Product Studio, Operation Studio | Launch readiness and operation capability references | Product Studio Task, Operation Studio Task, Listing Update |
| Review Driven Optimization | Operation Studio, Product Studio, Packaging Studio | Review insight and optimization capability references | Operation Studio Task, Product Studio Task, Packaging Studio Task |
| Factory Change | Product Studio | Factory requirement and BOM capability references | Factory Requirement, BOM Change |
| Compliance Update | Product Studio, Packaging Studio, Operation Studio | Compliance routing and update capability references | Product Studio Task, Packaging Studio Task, Listing Update |
| Brand Asset Creation | Brand Studio | Brand asset capability reference | Brand Studio Task |
| Operation Optimization | Operation Studio | Operation optimization capability reference | Operation Studio Task, Listing Update |

## Routing Decision Rule

Scenario routing must be based on:

1. Input type.
2. Scenario Type.
3. Affected domain.
4. Primary Studio responsibility.
5. Required output type.
6. Capability availability.
7. Interface Schema compatibility.
8. Dependency constraints.

## Forbidden Routing

Scenario routing must not:

1. Route directly to Engine instance.
2. Route directly to Runtime instance.
3. Route directly to Agent instance.
4. Route directly to Automation instance.
5. Generate business output without Studio and Capability.

## Boundary Check

Routing defines routing records only.

It does not perform business execution.
