---
id: BUSINESS-SCENARIO-TASK-0001
title: AIOS Business Scenario Framework V1
version: V1.0
status: Draft
owner: AIOS Business Scenario
reviewer: AIOS Platform
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - AIOS Core V1.0 Frozen Architecture
  - AIOS Platform Framework V1
related:
  - scenario-architecture.md
  - scenario-catalog.md
  - scenario-routing.md
tags:
  - business-scenario
  - business-execution-logic-layer
  - no-direct-execution
---

# AIOS Business Scenario Framework V1

## Purpose

AIOS Business Scenario Framework V1 defines the Business Scenario Layer for AIOS.

This layer structures real business situations into standard Scenarios and connects AIOS Core, Platform, Studio, Capability, and Interface definitions into traceable business execution chains.

## Layer Definition

The Business Scenario Layer is not a technical architecture layer and is not a design layer.

It is the Business Execution Logic Layer.

It defines how business triggers become Scenario records, how Scenarios are classified, how Studios are mapped, how Capabilities are allocated, and how expected outputs are defined.

## Direct Execution Boundary

The Business Scenario Layer does not directly execute real business.

It defines Scenario logic, routing logic, dependency logic, and output expectations. Actual execution must be routed through Studio and Capability structures.

## Business Scenario Framework Summary

### 1. Scenario Definition

A Scenario is a standard representation of a real business situation that requires coordinated AIOS handling.

Each Scenario defines input, classification, Studio mapping, Capability allocation, dependency requirements, output expectations, quality checks, and completion criteria.

### 2. Scenario Catalog

Required Scenario Types:

1. New Product Development.
2. Packaging Upgrade.
3. Formula Upgrade.
4. SKU Launch.
5. Review Driven Optimization.
6. Factory Change.
7. Compliance Update.
8. Brand Asset Creation.
9. Operation Optimization.

### 3. Scenario Routing Model

Routing model:

```text
Scenario -> Studio -> Capability -> Output
```

Scenario must not bypass Studio or Capability.

### 4. Scenario Workflow Model

Workflow model:

```text
Business Trigger -> Scenario Detection -> Scenario Classification -> Studio Mapping -> Capability Allocation -> Execution Plan -> Output Generation -> Completion
```

This workflow defines business routing logic only. It does not directly execute business work.

### 5. Studio Mapping Table

| Scenario Type | Primary Studio | Typical Capability Area | Expected Output |
|---|---|---|---|
| New Product Development | Product Studio | Product planning and requirement handling | Product Studio Task, Factory Requirement, BOM Change |
| Packaging Upgrade | Packaging Studio | Packaging review and packaging update handling | Packaging Studio Task, Listing Update |
| Formula Upgrade | Product Studio | Formula review and product change handling | Product Studio Task, BOM Change, Factory Requirement |
| SKU Launch | Product Studio | SKU readiness and launch coordination | Product Studio Task, Operation Studio Task, Listing Update |
| Review Driven Optimization | Operation Studio | Review insight and optimization handling | Operation Studio Task, Product Studio Task, Packaging Studio Task |
| Factory Change | Product Studio | Factory requirement and change handling | Factory Requirement, BOM Change |
| Compliance Update | Product Studio | Compliance review and update routing | Product Studio Task, Packaging Studio Task, Listing Update |
| Brand Asset Creation | Brand Studio | Brand asset request and review handling | Brand Studio Task |
| Operation Optimization | Operation Studio | Operational issue handling and listing optimization | Operation Studio Task, Listing Update |

### 6. Dependency Map

Allowed dependencies:

1. AIOS Core, read-only.
2. Platform Registry.
3. Studio Definition.
4. Capability Definition.
5. Interface Schema.

Forbidden dependencies:

1. Engine instance.
2. Runtime instance.
3. Agent instance.
4. Automation instance, not enabled.

### 7. Quality Standard

Scenario Quality Standard requires:

1. Traceable.
2. Deterministic.
3. Modular.
4. Studio Compliant.
5. No Direct Execution.

### 8. Boundary Confirmation

This framework:

1. Did not create Engine.
2. Did not create Runtime.
3. Did not create Agent.
4. Did not create Automation.
5. Did not execute any real business.
6. Did not modify AIOS Core.
7. Did not modify Platform.
8. Did not modify any Studio.

中文边界确认：

1. 未创建 Engine。
2. 未创建 Runtime。
3. 未创建 Agent。
4. 未创建 Automation。
5. 未执行任何真实业务。
6. 未修改 AIOS Core。
7. 未修改 Platform。
8. 未修改任何 Studio。

## Framework Files

| File | Purpose |
|---|---|
| `scenario-architecture.md` | Scenario Layer position, boundary, and architecture. |
| `scenario-catalog.md` | Required Scenario Types and catalog rules. |
| `scenario-workflow.md` | Standard Scenario workflow model. |
| `scenario-input-model.md` | Scenario input model and accepted triggers. |
| `scenario-output-model.md` | Scenario output model and output boundaries. |
| `scenario-routing.md` | Scenario to Studio to Capability to Output routing rules. |
| `scenario-decision-model.md` | Scenario classification and decision model. |
| `scenario-dependency-map.md` | Allowed and forbidden dependencies. |
| `scenario-quality-standard.md` | Scenario quality standard and boundary checklist. |

## Status

Draft
