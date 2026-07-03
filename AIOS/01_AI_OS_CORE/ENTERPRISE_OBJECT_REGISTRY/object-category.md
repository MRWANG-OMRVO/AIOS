---
id: OBJ-REGISTRY-0001-CATEGORY
title: Object Category
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - OBJ-REGISTRY-0001
related: []
tags:
  - object-category
---

# Object Category

## Purpose

This document defines approved Enterprise Object categories.

## Approved Categories

| Category | Scope |
|---|---|
| Product | Product definitions, product records, product family, and product lifecycle references. |
| Brand | Brand identity, brand language, brand rules, and brand assets. |
| Digital Asset | Images, documents, creative assets, and digital production outputs. |
| Compliance | Compliance records, SDS, COA, claims, rules, and regulatory evidence. |
| Workflow | Workflow templates, workflow definitions, stages, and workflow state references. |
| Lifecycle | Lifecycle state, lifecycle rule, readiness, freeze, and validation state references. |
| Capability | Capability registry, atomic capability, composite capability, and runtime binding references. |
| Project | Project, milestone, sprint, release, and management objects. |
| Website | Website pages, site sections, web content, and web publishing objects. |
| Supplier | Supplier, factory, sourcing, inventory, and production related objects. |
| Future Reserved | Reserved category for future AIOS object classes. |

## Category Rules

1. Each Enterprise Object must have one primary category.
2. Category must not define Repository structure.
3. Category must not grant Runtime access by itself.
4. Category must map to an Owner Department.
5. Future Reserved must not be used for production object discovery.

## Initial Category Registry

| Object Category | Canonical ID | Owner Department |
|---|---|---|
| Product | PRODUCT | Product Studio |
| Brand | BRAND | Brand Studio |
| Digital Asset | DIGITAL-ASSET | Brand Studio |
| Compliance | COMPLIANCE | Compliance Function |
| Workflow | WORKFLOW | AIOS Core |
| Lifecycle | LIFECYCLE | AIOS Core |
| Capability | CAPABILITY | AIOS Core |
| Project | PROJECT | Management Center |
| Website | WEBSITE | Website Function |
| Supplier | SUPPLIER | Supply Chain Function |
| Future Reserved | FUTURE-RESERVED | AIOS Core |

## Status

Draft

## Owner

AIOS Core

## Notes

Object Category defines classification only. It does not create object data.
