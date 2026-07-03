# Deliverable Separation Model V1.1

## Deliverable Separation Model
Product Studio V1.1 separates Product Layer data from Deliverable Layer outputs.

## Product Layer
| Object | Role |
|---|---|
| Product | Canonical PRD identity and product definition |
| SKU | Internal SKU and marketplace SKU mapping |
| Formula Revision | Release-bound formula revision |
| BOM | Material and packaging component structure |
| Specification | Physical, safety, and quality specification |

## Deliverable Layer
| Deliverable | Role |
|---|---|
| Packaging Input | Packaging handoff data |
| Listing Input | Marketplace listing handoff data |
| Compliance | Compliance review and risk record |
| Release Package | Release checklist, readiness, and version tag |

## Separation Rules
- Product should not contain Packaging, Listing, Compliance, or Release as embedded structures.
- Product may reference Deliverables by ID.
- Deliverables may reference Product, Internal SKU, Formula Revision, BOM, and Specification.
- Deliverables remain outputs and do not redefine Product Layer objects.

## Current Deliverable Mapping

| Canonical Product ID | Packaging | Listing | Compliance | Release |
|---|---|---|---|---|
| PRD-OMR-FDT-0001 | PKG-IN-Product-000001-V1 | LST-IN-Product-000001-V1 | COMP-Product-000001-V1 | REL-Product-000001-V1 / GL-Product-000001-V1.0.0-20260701 |
| PRD-OMR-CNS-0001 | PKG-IN-Product-000002-V2 | LST-IN-Product-000002-V2 | COMP-Product-000002-V2 | REL-Product-000002-V2 |
