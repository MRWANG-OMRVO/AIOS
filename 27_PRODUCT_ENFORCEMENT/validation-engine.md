# Validation Engine Definition

## Important Boundary
This file defines validation categories and rule logic only. It does not create an Engine, Runtime, Agent, Automation, or executable service.

## Validation Engine
The Product Enforcement validation model standardizes checks across Product Studio records.

## Standard Validation Categories

| Validation ID | Validation Name | Applies To | Required Check |
|---|---|---|---|
| VAL-001 | SKU Naming | SKU | Internal SKU follows approved pattern and marketplace SKU maps to Internal SKU. |
| VAL-002 | Formula Completeness | Formula Revision | Formula has revision ID, percentage/material structure, raw material references, and safety constraints. |
| VAL-003 | BOM Completeness | BOM | BOM contains all required raw material, packaging, label, desiccant/absorber if applicable, cost status, and material IDs. |
| VAL-004 | Packaging Ready | Packaging Input | Packaging input includes container, label requirements, barcode area, channel constraints, and FBA/retail requirements where applicable. |
| VAL-005 | Listing Ready | Listing Input | Listing input includes title, bullets, keywords, search terms, category mapping, and claim boundaries. |
| VAL-006 | Compliance Ready | Compliance Record | Compliance includes market, product type, label status, claim evidence, and risk flags. |
| VAL-007 | Release Ready | Release Package | Product, SKU, Formula, BOM, Specification, Packaging, Listing, and Compliance are all PASS. |

## Validation Result
| Result | Meaning |
|---|---|
| PASS | Requirement is satisfied. |
| WARNING | Requirement is usable with non-critical gap. |
| BLOCK | Requirement is missing or creates release risk. |
| REVIEW REQUIRED | Human review or responsible owner approval is required. |

## Validation Rules
- Validation must be deterministic from available product records.
- Validation must produce a result, decision, action, and log entry.
- Validation must not modify source data automatically.
- Validation must not call external systems.
- Validation must not bypass Product Repository, Product Objects, or Product Family references.
