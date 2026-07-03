---
id: CAP-REGISTRY-0001-RUNTIME
title: Capability Runtime Map
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - CAP-REGISTRY-0001
related:
  - 21_RUNTIME_LAYER
tags:
  - capability-runtime-map
  - runtime
---

# Capability Runtime Map

## Purpose

This document maps AI Capabilities to Runtime, Generator, and Repository access boundaries.

## Runtime Map

| Capability ID | Capability Name | Runtime | Generator | Repository Access |
|---|---|---|---|---|
| CAP-PROD-0001 | Formula Generator | AIOS Runtime | Formula Generator | Product Repository, controlled |
| CAP-PROD-0002 | Specification Generator | AIOS Runtime | Specification Generator | Product Repository, controlled |
| CAP-PACK-0001 | Packaging Generator | AIOS Runtime | Packaging Generator | Packaging Repository, controlled |
| CAP-PACK-0002 | Label Generator | AIOS Runtime | Label Generator | Packaging Repository, controlled |
| CAP-COMP-0001 | SDS Generator | AIOS Runtime | SDS Generator | Compliance Repository, controlled |
| CAP-COMP-0002 | COA Analyzer | AIOS Runtime | COA Analyzer | Compliance Repository, read-controlled |
| CAP-COMP-0003 | Compliance Checker | AIOS Runtime | Compliance Checker | Compliance Repository, controlled |
| CAP-MKT-0001 | Product Image Generator | AIOS Runtime | Product Image Generator | Digital Asset Repository, controlled |
| CAP-WEB-0001 | Website Generator | AIOS Runtime | Website Generator | Website Repository, controlled |
| CAP-BRAND-0001 | Brand Story Generator | AIOS Runtime | Brand Story Generator | Brand Repository, controlled |
| CAP-MKTPLC-0001 | Amazon Listing Generator | AIOS Runtime | Amazon Listing Generator | Marketplace Repository, controlled |
| CAP-MKTPLC-0002 | Keyword Generator | AIOS Runtime | Keyword Generator | Marketplace Repository, controlled |
| CAP-MKTPLC-0003 | A+ Generator | AIOS Runtime | A+ Generator | Marketplace Repository, controlled |
| CAP-MKT-0002 | Advertising Generator | AIOS Runtime | Advertising Generator | Marketing Repository, controlled |
| CAP-ANALYTICS-0001 | Review Analyzer | AIOS Runtime | Review Analyzer | Review Repository, read-controlled |
| CAP-ANALYTICS-0002 | VOC Analyzer | AIOS Runtime | VOC Analyzer | Customer Voice Repository, read-controlled |
| CAP-ANALYTICS-0003 | Sales Analyzer | AIOS Runtime | Sales Analyzer | Sales Repository, read-controlled |
| CAP-ANALYTICS-0004 | Forecast Generator | AIOS Runtime | Forecast Generator | Analytics Repository, controlled |
| CAP-SUPPLY-0001 | Supplier Analyzer | AIOS Runtime | Supplier Analyzer | Supplier Repository, read-controlled |
| CAP-SUPPLY-0002 | Inventory Planner | AIOS Runtime | Inventory Planner | Inventory Repository, controlled |
| CAP-SUPPLY-0003 | Production Planner | AIOS Runtime | Production Planner | Production Repository, controlled |
| CAP-ENT-0001 | Document Generator | AIOS Runtime | Document Generator | Enterprise Document Repository, controlled |

## Runtime Access Rules

1. Workflow must not access Repository directly.
2. Capability must access Runtime through declared Runtime mapping.
3. Runtime may coordinate Generator according to Capability contract.
4. Generator may access Repository only through approved Repository Access mode.
5. Repository Access must be read-controlled or controlled.
6. Runtime Map must be versioned.

## Repository Access Modes

| Mode | Definition |
|---|---|
| read-controlled | Generator may read approved repository references only. |
| controlled | Generator may read or produce approved repository-bound output through Runtime governance. |
| prohibited | No repository access allowed. |

## Status

Draft

## Owner

AIOS Core

## Notes

Runtime Map defines access mapping only. It does not implement Runtime, Generator, or Repository access.
