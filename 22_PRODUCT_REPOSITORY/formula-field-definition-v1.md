# Formula Field Definition V1

## Purpose
Define official Formula Object field definitions, data type guidance, requirement level, and primary users.

## Field Definition Table

| Group | Field | Requirement | Type | Primary Users | Definition |
|---|---|---|---|---|---|
| Identity | Formula ID (Canonical) | Required | Text / ID | Repository, Product Library | Canonical Formula Object identifier. |
| Identity | Legacy Formula ID | Recommended | Text / ID | Repository, migration, traceability | Historical formula identifier. |
| Identity | Product ID | Required | Product ID reference | Repository, Product Library | Product linked to the formula. |
| Identity | SKU ID / Internal SKU | Recommended | SKU ID / text | Product Library, BOM, Release | SKU linked to the formula when applicable. |
| Identity | Formula Revision | Required | Text / ID | Release, Compliance, Product Library | Release-bound formula revision. |
| Identity | Version | Required | SemVer / text | Repository, Release | Formula metadata version. |
| Identity | Status | Required | Enum | Repository, Release | Formula operational status. |
| Composition | Ingredient Name | Required | Text | Website, Amazon, Packaging | Ingredient display or operational name. |
| Composition | INCI Name | Required when applicable | Text | Compliance, Packaging, Website | INCI or regulatory ingredient name. |
| Composition | Material ID | Required | Object ID | Repository, BOM, Compliance | Raw Material Object reference. |
| Composition | Percentage | Required | Percentage | Repository, Compliance, BOM | Formula percentage. |
| Composition | Function | Required | Text / controlled value | Website, Compliance, AI Factory | Ingredient function. |
| Composition | Phase | Recommended / required for multi-phase formulas | Text / controlled value | Manufacturing, Formula R&D | Formula phase. |
| Composition | Processing Order | Recommended | Number / sequence | Manufacturing, Product Library | Ingredient addition or processing order. |
| Manufacturing | Mixing Procedure | Recommended / required for manufactured formulas | Long text / steps | Production, AI Factory | Mixing or processing steps. |
| Manufacturing | Temperature | Recommended / required when controlled | Number + unit / range | Production, Quality | Process temperature. |
| Manufacturing | Mixing Time | Recommended / required when applicable | Time / range | Production, Quality | Mixing duration. |
| Manufacturing | Filling Method | Recommended | Text / controlled value | Production, Packaging | Filling or packing method. |
| Manufacturing | Yield | Recommended | Percentage / quantity | Production, Cost | Expected yield or recovery rate. |
| Manufacturing | Batch Size | Recommended / required for production formula | Quantity + unit | Production, Cost | Standard batch size. |
| Technical | Appearance | Required for physical products | Text | Website, Quality, Compliance | Expected product appearance. |
| Technical | Color | Recommended | Text | Quality, Website | Expected color. |
| Technical | Odor | Recommended | Text | Quality, Website | Expected odor. |
| Technical | pH | Required when applicable | Number / range | Quality, Compliance | pH target or range. |
| Technical | Moisture / Water Activity | Required when applicable | Number / range | Quality, Compliance | Moisture or water activity target. |
| Technical | Stability | Recommended / required for release | Text / evidence ID | Compliance, Release | Stability status or evidence. |
| Compliance | Ingredient Compliance | Required | Status / structured object | Compliance, Packaging, Website | Ingredient compliance status by market. |
| Compliance | Restricted Substance | Required when applicable | Structured list | Compliance | Restricted material declarations. |
| Compliance | Claims Support | Required when formula supports claims | Evidence ID list | Compliance, Listing, Website | Evidence supporting formula-related claims. |
| Compliance | COA Reference | Required when applicable | Evidence ID / Document ID | Compliance, Supplier, Release | Certificate of analysis reference. |
| Compliance | Test Report Reference | Required when applicable | Evidence ID / Document ID | Compliance, Quality, Release | Test or lab report reference. |
| Lifecycle | Lifecycle | Required | Enum | Repository, Pipeline | Draft, Review, Approved, Released, Deprecated, Archived. |
| Lifecycle | Review Status | Required | Enum / text | Product Studio, Governance | Formula review state and owner. |
| Lifecycle | Release Status | Required | Enum / text | Release, Compliance | Formula release readiness state. |

## Requirement Summary

### Required
Formula ID (Canonical), Product ID, Formula Revision, Version, Status, Ingredient Name, Material ID, Percentage, Function, Ingredient Compliance, Lifecycle.

### Required When Applicable
INCI Name, SKU ID / Internal SKU, Phase, Mixing Procedure, Temperature, Mixing Time, Batch Size, Appearance, pH, Moisture / Water Activity, Restricted Substance, Claims Support, COA Reference, Test Report Reference, Stability.

### Recommended
Legacy Formula ID, Processing Order, Filling Method, Yield, Color, Odor.

### Reserved
Manufacturing Site, Equipment ID, Process Validation ID, Tolerance Range, Density.

### Deprecated
Formula version without revision, free-text ingredient list without Material ID, supplier as formula component, unstructured manufacturing note.

## Boundary
This file defines Formula fields only and does not change Repository architecture, Formula Object hierarchy, or system modules.
