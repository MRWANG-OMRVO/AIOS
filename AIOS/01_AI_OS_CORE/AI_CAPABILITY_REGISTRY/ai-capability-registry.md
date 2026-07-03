---
id: CAP-REGISTRY-0001
title: AI Capability Registry
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - 15_WORKFLOW_LAYER
  - 16_INTERFACE_LAYER
  - 20_ENGINE_LAYER
  - 21_RUNTIME_LAYER
related:
  - CAP-REGISTRY-0001-DEFINITION
  - CAP-REGISTRY-0001-CONTRACT
tags:
  - ai-capability
  - registry
  - platform
---

# AI Capability Registry V1

## Purpose

This document establishes the enterprise AI Capability Registry for AIOS Platform.

The registry is the unified capability directory used by Workflow, Stage, Runtime, Generator, and Repository integration.

## Core Rule

Workflow must not directly call Repository.

Workflow must call AI Capability.

AI Capability then connects to Runtime, Generator, and Repository through approved contracts.

## Reference Chain

```text
Workflow
  -> Stage
  -> Capability
  -> Runtime
  -> Generator
  -> Repository
```

## Capability Registry

| Capability ID | Capability Name | Category | Owner Department | Runtime | Generator | Version | Status |
|---|---|---|---|---|---|---|---|
| CAP-PROD-0001 | Formula Generator | Product | Product Studio | Runtime Required | Formula Generator | V1.0 | Draft |
| CAP-PROD-0002 | Specification Generator | Product | Product Studio | Runtime Required | Specification Generator | V1.0 | Draft |
| CAP-PACK-0001 | Packaging Generator | Packaging | Packaging Studio | Runtime Required | Packaging Generator | V1.0 | Draft |
| CAP-PACK-0002 | Label Generator | Packaging | Packaging Studio | Runtime Required | Label Generator | V1.0 | Draft |
| CAP-COMP-0001 | SDS Generator | Compliance | Compliance Function | Runtime Required | SDS Generator | V1.0 | Draft |
| CAP-COMP-0002 | COA Analyzer | Compliance | Compliance Function | Runtime Required | COA Analyzer | V1.0 | Draft |
| CAP-COMP-0003 | Compliance Checker | Compliance | Compliance Function | Runtime Required | Compliance Checker | V1.0 | Draft |
| CAP-MKT-0001 | Product Image Generator | Marketing | Marketing Studio | Runtime Required | Product Image Generator | V1.0 | Draft |
| CAP-WEB-0001 | Website Generator | Website | Website Function | Runtime Required | Website Generator | V1.0 | Draft |
| CAP-BRAND-0001 | Brand Story Generator | Brand | Brand Studio | Runtime Required | Brand Story Generator | V1.0 | Draft |
| CAP-MKTPLC-0001 | Amazon Listing Generator | Marketplace | Operation Studio | Runtime Required | Amazon Listing Generator | V1.0 | Draft |
| CAP-MKTPLC-0002 | Keyword Generator | Marketplace | Operation Studio | Runtime Required | Keyword Generator | V1.0 | Draft |
| CAP-MKTPLC-0003 | A+ Generator | Marketplace | Operation Studio | Runtime Required | A+ Generator | V1.0 | Draft |
| CAP-MKT-0002 | Advertising Generator | Marketing | Marketing Studio | Runtime Required | Advertising Generator | V1.0 | Draft |
| CAP-ANALYTICS-0001 | Review Analyzer | Analytics | Operation Studio | Runtime Required | Review Analyzer | V1.0 | Draft |
| CAP-ANALYTICS-0002 | VOC Analyzer | Analytics | Product Studio | Runtime Required | VOC Analyzer | V1.0 | Draft |
| CAP-ANALYTICS-0003 | Sales Analyzer | Analytics | Operation Studio | Runtime Required | Sales Analyzer | V1.0 | Draft |
| CAP-ANALYTICS-0004 | Forecast Generator | Analytics | Operation Studio | Runtime Required | Forecast Generator | V1.0 | Draft |
| CAP-SUPPLY-0001 | Supplier Analyzer | Supply Chain | Supply Chain Function | Runtime Required | Supplier Analyzer | V1.0 | Draft |
| CAP-SUPPLY-0002 | Inventory Planner | Supply Chain | Supply Chain Function | Runtime Required | Inventory Planner | V1.0 | Draft |
| CAP-SUPPLY-0003 | Production Planner | Supply Chain | Supply Chain Function | Runtime Required | Production Planner | V1.0 | Draft |
| CAP-ENT-0001 | Document Generator | Enterprise | AIOS Core | Runtime Required | Document Generator | V1.0 | Draft |

## Registry Rules

1. Each Capability must have a unique Capability ID.
2. Each Capability must belong to one primary Category.
3. Each Capability must declare Input Contract and Output Contract.
4. Each Capability must declare supported Workflow and Stage.
5. Each Capability must declare Repository Access requirements.
6. Each Capability must declare Runtime and Generator mapping.
7. Workflow must reference Capability ID, not Repository path.
8. Runtime is the approved execution access point for Capability.

## Status

Draft

## Owner

AIOS Core

## Notes

This registry defines capabilities only. It does not create AI Agent, Workflow, business data, Runtime implementation, Generator implementation, or Repository data.
