# Product-000001 Compliance Binding Model V1

## Binding Control
| Field | Value |
|---|---|
| Compliance Binding ID | COMP-BIND-PRD-OMR-FDT-0001-V1 |
| Product ID | Product-000001 |
| Canonical Product ID | PRD-OMR-FDT-0001 |
| Internal SKU | OMR-FDT-01A-80A |
| Compliance Reference | COMP-Product-000001-V1 |
| Listing Reference | LST-IN-Product-000001-V1 |
| Status | Structured binding created; evidence required before final release |

## Compliance to Listing Binding

| Listing Element | Claim / Field | Compliance Rule | Evidence Required | Current Gate |
|---|---|---|---|---|
| Title | Freeze-Dried Cat Treats | Product form must match formula and processing method. | Formula and production standard sheet | PASS |
| Title / Bullets | Chicken Breast Cubes | Ingredient must match formula. | Formula `FOR-Product-000001-V1`; RM-009 | PASS |
| Bullets | Single Ingredient | Formula must contain only one ingredient. | Formula structure | PASS |
| Bullets / Keywords | High Protein | Numeric or comparative protein claim requires lab report. | Lab report required | REVIEW REQUIRED |
| Bullets / Keywords | Natural | Natural claim requires ingredient and label review before publication. | Label compliance review required | REVIEW REQUIRED |
| Listing / Label | Net Weight 2.8 oz / 80g | Net weight must match specification. | SPEC-Product-000001-V1 | PASS |
| Label | Ingredient statement | Ingredient statement must match formula. | Formula and label proof | REVIEW REQUIRED until label proof attached |
| Label | Feeding guidance | Required for pet treat use. | Label proof | REVIEW REQUIRED |
| Label | Storage condition | Must match production standard. | Production Standard Sheet | PASS |
| Safety | Moisture / water activity | Must be supported before shelf-life or freshness claim. | Test report required | REVIEW REQUIRED |
| Safety | Shelf life | Must be supported by stability or supplier documentation. | Shelf-life evidence required | REVIEW REQUIRED |
| Supplier Evidence | COA | COA must bind RM-009 supplier lot to product release. | COA-RM-009-SP-001 pending | BLOCK for final release |

## Evidence Binding Registry

| Evidence ID | Evidence Type | Binds To | Status |
|---|---|---|---|
| COA-RM-009-SP-001-V0 | COA | RM-009 / SP-001 / BOM-Product-000001-V1 | Pending attachment |
| LAB-MOISTURE-PRD-OMR-FDT-0001-V0 | Moisture / water activity report | SPEC-Product-000001-V1 / Compliance | Pending attachment |
| LAB-PROTEIN-PRD-OMR-FDT-0001-V0 | Protein test report | Listing high protein claim | Pending attachment |
| STABILITY-PRD-OMR-FDT-0001-V0 | Shelf-life support | Specification / Compliance / Listing | Pending attachment |
| LABEL-REVIEW-PRD-OMR-FDT-0001-V0 | Label compliance review | Packaging / Listing / Compliance | Pending attachment |

## Compliance Binding Rule
- Listing may use structure, ingredient, and generic product form claims that are already supported by Product Studio records.
- Numeric nutrition, shelf-life, and safety claims remain blocked until evidence is attached.
- COA and Test Report must bind to Product, Material, Supplier, BOM, Specification, and Release before final release.

## Boundary
This file structures compliance binding only. It does not perform legal approval, label design, marketplace publication, or system architecture changes.
