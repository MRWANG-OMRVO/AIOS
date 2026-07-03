# Product-000001 Supplier Structured Registry V1

## Registry Control
| Field | Value |
|---|---|
| Registry ID | SUP-REG-PRD-OMR-FDT-0001-V1 |
| Product ID | Product-000001 |
| Canonical Product ID | PRD-OMR-FDT-0001 |
| Internal SKU | OMR-FDT-01A-80A |
| BOM Reference | BOM-Product-000001-V1 |
| Registry Status | Structured; supplier evidence still required |

## Supplier Registry

| Component ID | Component | Supplier ID | Supplier Role | COA Status | MOQ Field | Lead Time Field | Quote Version | Purchase Status |
|---|---|---|---|---|---|---|---|---|
| RM-009 | Freeze-dried chicken cubes | SP-001 | Primary candidate material supplier | Required; not attached | MOQ-RM-009-SP-001: pending numeric value | LeadTime-RM-009-SP-001: pending days | QTE-RM-009-SP-001-V0: pending | Blocked for purchase until quote and COA attached |
| PK-006 | 80g PET jar | Pending | Packaging supplier | Material safety statement required | MOQ-PK-006: pending | LeadTime-PK-006: pending | QTE-PK-006-V0: pending | Blocked for purchase until supplier assigned |
| PK-007 | 100cc oxygen absorber | Pending | Packaging/accessory supplier | Product spec and shelf-life support required | MOQ-PK-007: pending | LeadTime-PK-007: pending | QTE-PK-007-V0: pending | Blocked for purchase until supplier assigned |
| PK-008 | 1g desiccant | Pending | Packaging/accessory supplier | Safety and food-contact suitability required | MOQ-PK-008: pending | LeadTime-PK-008: pending | QTE-PK-008-V0: pending | Blocked for purchase until supplier assigned |
| PK-009 | 80g freeze-dried label | Pending | Print supplier | Material and ink/finish confirmation required | MOQ-PK-009: pending | LeadTime-PK-009: pending | QTE-PK-009-V0: pending | Blocked for print purchase until supplier assigned |

## Required Supplier Fields

| Field | Requirement |
|---|---|
| Supplier ID | Must be stable and unique. |
| Material ID | Supplier maps to material; product BOM references material only. |
| COA Status | Required for raw material and controlled components. |
| MOQ | Must be structured as numeric value plus unit. |
| Lead Time | Must be structured as days from purchase order confirmation to delivery. |
| Quote Version | Must use versioned quote ID and effective date. |
| Payment Terms | Required before purchase release. |
| Qualification Status | Candidate, Under Review, Approved, Blocked, Deprecated. |

## Supplier Closure Rule
- Supplier registry is structurally closed.
- Purchase execution remains blocked until COA, MOQ, lead time, quote version, payment terms, and qualification status are completed.
- BOM may reference RM/PK components, but may not treat pending supplier fields as approved purchasing data.

## Boundary
This file creates structured supplier registry fields only. It does not modify the Supplier master, BOM schema, Product Repository, or Product Objects.
