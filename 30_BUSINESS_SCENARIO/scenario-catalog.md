---
id: BUSINESS-SCENARIO-CATALOG-0001
title: Scenario Catalog V1
version: V1.0
status: Draft
owner: AIOS Business Scenario
reviewer: AIOS Platform
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - BUSINESS-SCENARIO-ARCH-0001
related:
  - scenario-routing.md
tags:
  - scenario-catalog
---

# Scenario Catalog V1

## Purpose

This document defines the required Scenario Types for AIOS Business Scenario Framework V1.

## Scenario Definition

A Scenario is a structured business situation with a clear input, classification, Studio mapping, Capability allocation, expected output, dependency set, and completion condition.

## Scenario Types

| Scenario Type | Definition | Primary Output |
|---|---|---|
| New Product Development | A business request to explore, define, or prepare a new product. | Product Studio Task, Factory Requirement, BOM Change |
| Packaging Upgrade | A business request or signal requiring packaging update or review. | Packaging Studio Task, Listing Update |
| Formula Upgrade | A business request or signal requiring formula review or formula change planning. | Product Studio Task, BOM Change |
| SKU Launch | A launch scenario requiring SKU readiness, listing readiness, and operational coordination. | Product Studio Task, Operation Studio Task, Listing Update |
| Review Driven Optimization | A scenario triggered by review insight and customer feedback. | Operation Studio Task, Product Studio Task, Packaging Studio Task |
| Factory Change | A factory-side change request or manufacturing requirement update. | Factory Requirement, BOM Change |
| Compliance Update | A compliance alert requiring product, packaging, listing, or operation review. | Product Studio Task, Packaging Studio Task, Listing Update |
| Brand Asset Creation | A brand request requiring brand asset planning or creation routing. | Brand Studio Task |
| Operation Optimization | An operational signal requiring listing, process, or performance optimization. | Operation Studio Task, Listing Update |

## Catalog Rules

1. Every Scenario must map to one Scenario Type.
2. Every Scenario must have an input source.
3. Every Scenario must map to at least one Studio.
4. Every Scenario must allocate one or more Capability references before output generation.
5. Every Scenario must produce only defined output types.
6. Every Scenario must remain traceable.

## Boundary Check

The catalog defines Scenario Types only.

It does not execute business, create Studio, create Capability, or modify any existing AIOS component.
