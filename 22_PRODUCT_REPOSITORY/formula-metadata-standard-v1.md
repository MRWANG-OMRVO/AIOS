# Formula Metadata Standard V1

## Purpose
Formula Metadata Standard V1 is the official field standard for Formula Object metadata.

It allows Repository, Product Library, Official Website ingredient display, Amazon Ingredients, Packaging Ingredients, Compliance, and future AI Factory outputs to reference one shared formula metadata definition.

## Scope
This standard defines Formula Object fields only.

It does not modify Repository architecture, Formula Object hierarchy, AIOS Core, Platform, Governance, Layer, Framework, or Engine.

## Field Requirement Types
| Type | Meaning |
|---|---|
| Required | Must exist for a production-ready formula record. |
| Recommended | Strongly recommended for manufacturing, compliance, or digital completeness. |
| Reserved | Reserved for future formula or manufacturing extension. |
| Deprecated | Should not be used for new formula records. |

## 1. Identity

| Field | Requirement | Description |
|---|---|---|
| Formula ID (Canonical) | Required | Canonical Formula Object identifier. |
| Legacy Formula ID | Recommended when migrated | Historical or legacy formula identifier. |
| Product ID | Required | Product reference. |
| SKU ID / Internal SKU | Recommended | SKU reference when formula is SKU-specific. |
| Formula Revision | Required | Release-bound formula revision, such as `FOR-PRD-OMR-FDT-0001-REV-A`. |
| Version | Required | Formula metadata version. |
| Status | Required | Formula operational status. |

## 2. Composition

| Field | Requirement | Description |
|---|---|---|
| Ingredient Name | Required | Ingredient display or operational name. |
| INCI Name | Required when cosmetic or applicable | INCI or regulatory ingredient name. |
| Material ID | Required | Raw Material Object reference. |
| Percentage | Required | Formula percentage. Total must equal 100% unless documented otherwise. |
| Function | Required | Ingredient function in formula. |
| Phase | Recommended / required for multi-phase formulas | Formula phase such as A, B, C, oil, water, mother liquid, or finished product. |
| Processing Order | Recommended | Processing or addition sequence. |

## 3. Manufacturing

| Field | Requirement | Description |
|---|---|---|
| Mixing Procedure | Recommended / required for manufactured formulas | Mixing or process steps. |
| Temperature | Recommended / required when temperature-controlled | Processing temperature or range. |
| Mixing Time | Recommended / required when mixing applies | Mixing time or range. |
| Filling Method | Recommended | Filling, packing, or dosing method. |
| Yield | Recommended | Expected yield or recovery rate. |
| Batch Size | Recommended / required for production formula | Standard batch size. |

## 4. Technical

| Field | Requirement | Description |
|---|---|---|
| Appearance | Required for physical products | Expected appearance. |
| Color | Recommended | Expected color. |
| Odor | Recommended | Expected odor. |
| pH | Required when applicable | pH target or range for water-based formulas. |
| Moisture / Water Activity | Required when applicable | Moisture or water activity target for dry products. |
| Stability | Recommended / required for release | Stability status or evidence reference. |

## 5. Compliance

| Field | Requirement | Description |
|---|---|---|
| Ingredient Compliance | Required | Ingredient compliance status by market. |
| Restricted Substance | Required when applicable | Restricted material status or declaration. |
| Claims Support | Required when formula supports claims | Evidence that supports ingredient or performance claims. |
| COA Reference | Required when material COA applies | COA evidence reference. |
| Test Report Reference | Required when claims or safety require testing | Lab or test report reference. |

## 6. Lifecycle

| Field | Requirement | Description |
|---|---|---|
| Draft | Required state | Formula is being prepared. |
| Review | Required state | Formula is under review. |
| Approved | Required state | Formula is approved for controlled use. |
| Released | Required state | Formula is released for business use. |
| Deprecated | Required state | Formula should not be used for new releases. |
| Archived | Required state | Formula retained for historical traceability. |

## Reserved Fields

| Field | Purpose |
|---|---|
| Manufacturing Site | Future manufacturing system or factory integration. |
| Equipment ID | Future production equipment binding. |
| Process Validation ID | Future validated manufacturing process reference. |
| Tolerance Range | Future per-ingredient formula tolerance control. |
| Density | Future weight-volume conversion and filling validation. |

## Deprecated Fields

| Field / Use | Replacement | Reason |
|---|---|---|
| Formula version without revision | Formula Revision | Release must bind to revision, not a loose formula version. |
| Free-text ingredient list without Material ID | Ingredient Name + Material ID + Percentage | Ingredients must be traceable to Raw Material objects. |
| Supplier as formula component | Material ID with Supplier Material Mapping | Formula references materials, not suppliers directly. |
| Unstructured manufacturing note | Manufacturing fields | Manufacturing must be field-based for production use. |

## Acceptance Coverage
This standard supports:
- Repository
- Product Library
- Official Website
- Amazon Ingredients
- Packaging Ingredients
- Compliance
- Future AI Factory

## Boundary
This file establishes Formula Metadata Standard V1 only. It does not modify Repository architecture or Formula Object hierarchy.
