---
id: MASTER-LAYER-MAP-0001
title: Layer Map V1
version: V1.0
status: Draft
owner: AIOS Platform
reviewer: AIOS Platform Governance
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - MASTER-ARCH-MAP-0001
related:
  - AIOS/25_ARCHITECTURE_FREEZE/layer-catalog.md
tags:
  - layer-map
  - layer-catalog
---

# Layer Map V1

## Purpose

This document lists the AIOS layer catalog for navigation.

## Layer Catalog

| Layer | Responsibility | Input | Output | Owner | Version | Status | Frozen Status |
|---|---|---|---|---|---|---|---|
| Platform | Governance of registry, version, release, dependency, migration, repository rules, and quality. | Architecture records, registry records, repository references. | Governance rules and registry references. | AIOS Platform | V1.0 | Draft | Not Core Frozen |
| Business Scenario Library | Structures real business situations into standard Scenario definitions. | Business Request, Review Insight, Market Signal, Compliance Alert, Internal Decision. | Scenario routing plan and expected routed outputs. | AIOS Business Scenario | V1.0 | Draft | Not Core Frozen |
| Studio | Owns domain business execution responsibility. | Scenario routing plan and Studio task. | Studio task handling and routed outputs. | Studio owners | V1.0 | Draft | Not Core Frozen |
| Capability | Defines reusable capability standards, boundaries, dependencies, lifecycle, review, routing, and quality. | Studio needs, Workflow needs, Scenario allocation. | Capability reference and capability-defined output. | AIOS Core | V1.0 | Frozen | Frozen |
| Workflow | Defines business flow, stages, inputs, outputs, decision points, review gates, and capability reference order. | Scenario route, Studio task, Capability references. | Workflow path and stage completion record. | AIOS Core | V1.0 | Frozen | Frozen |
| Interface | Defines communication protocol, input, output, status, errors, routing, versioning, and quality. | Workflow and Capability communication need. | Interface Schema and exchange contract. | AIOS Core | V1.0 | Frozen | Frozen |
| Engine | Defines execution coordination framework. | Interface-validated execution request. | Engine coordination state. | AIOS Core | V1.0 | Frozen | Frozen |
| Runtime | Defines runtime management framework for Engine execution. | Engine coordination state. | Runtime state and context. | AIOS Core | V1.0 | Frozen | Frozen |
| Agent | Defines cognitive decision framework. | Runtime context and decision context. | Agent decision reference. | AIOS Core | V1.0 | Frozen | Frozen |
| Automation | Defines continuous execution framework. | Runtime, Agent, and Engine governed triggers. | Automation state and execution record. | AIOS Core | V1.0 | Frozen | Frozen |
| Validation Framework | Defines validation and release readiness framework. | Architecture, dependency, quality, and release records. | Validation result and readiness status. | AIOS Core | V1.0 | Frozen | Frozen |
| Lifecycle Framework | Defines unified lifecycle, readiness gates, evaluation, scoring, and state machine. | Definition state and release state. | Lifecycle state and readiness score. | AIOS Core | V1.0 | Frozen | Frozen |

## Catalog Rule

This file catalogs existing architecture areas only.

It does not add a new Core Layer or alter the frozen Core Layer Catalog.
