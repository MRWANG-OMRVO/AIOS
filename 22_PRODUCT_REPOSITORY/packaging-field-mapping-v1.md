# Packaging Field Mapping V1

## Purpose
Map Packaging Metadata Standard V1 fields to systems and output surfaces.

## System Compatibility Matrix

| Field Group | Repository | Product Library | Packaging Design | Manufacturing | Amazon FBA | Official Website | Compliance | Future ERP | Future WMS |
|---|---|---|---|---|---|---|---|---|---|
| Identity | Source | Required | Required | Required | Required | Required | Required | Required | Required |
| Packaging Structure | Source | Required | Required | Required | Required | Required | Required when applicable | Required | Required |
| Artwork | Reference source | Referenced | Required | Required for print | Barcode / label support | Display support | Required for label review | Optional | Optional |
| Production | Source | Referenced | Referenced | Required | Required for FBA handling | Optional | Optional | Required | Required |
| Marketplace | Source | Required when channel applies | Required for barcode zones | Required for label application | Required | Optional display | Required when applicable | Required when applicable | Required when applicable |
| Compliance | Source | Required | Required | Required | Required | Required where displayed | Required | Optional | Receiving guardrail |
| Lifecycle | Source | Required | Required | Required | Required | Publication eligibility | Required | Required | Required |

## Field-to-System Mapping

| Standard Field | Repository | Product Library | Packaging Design | Manufacturing | Amazon FBA | Official Website | Compliance | Future ERP | Future WMS |
|---|---|---|---|---|---|---|---|---|---|
| Packaging ID (Canonical) | Object key | Packaging reference | Packaging reference | Packaging reference | Packaging reference | Packaging reference | Packaging reference | Packaging item mapping | Packaging reference |
| Legacy Packaging ID | Migration reference | Traceability | Traceability | Optional | Optional | Optional | Traceability | Migration reference | Migration reference |
| Product ID | Product link | Product context | Product facts source | Product context | Product context | Product display context | Compliance context | Product item link | Product item link |
| SKU ID | SKU link | SKU context | SKU facts source | SKU context | FBA SKU context | SKU display context | SKU compliance context | SKU item link | SKU item link |
| Packaging Version | Version source | Required | Artwork / packaging version | Production version | FBA label version | Display version | Review version | Item version | Receiving version |
| Status | Object state | Visibility | Design eligibility | Production eligibility | FBA eligibility | Publication eligibility | Compliance eligibility | Item status | Item status |
| Packaging Type | Source | Packaging display | Format direction | Production method | Package handling | Packaging display | Material / label context | Item type | Item type |
| Inner Packaging | Source | Reference | Structure detail | Assembly detail | Optional | Optional display | Food/contact context | Component | Component |
| Outer Packaging | Source | Reference | Structure detail | Carton / shipper | FBA handling | Optional display | Optional | Component | Carton / receiving |
| Material | Source | Reference | Design constraint | Material spec | Optional | Product packaging display | Material compliance | Material item | Material item |
| Dimensions | Source | Specification | Design constraint | Production spec | Required | Optional display | Optional | Dimension field | Dimension field |
| Net Weight | Source | Product detail | Label content | Label check | Required when applicable | Display detail | Label compliance | Item content | Optional |
| Gross Weight | Source | Logistics detail | Optional | Packing spec | Required | Optional | Optional | Shipping weight | Receiving weight |
| Label Version | Artwork reference | Label reference | Primary label reference | Print reference | FNSKU / barcode support | Optional display | Label review reference | Optional | Optional |
| Box Version | Artwork reference | Box reference | Box artwork reference | Print reference | Optional | Optional display | Optional | Optional | Optional |
| Insert Version | Artwork reference | Insert reference | Insert artwork reference | Print reference | Optional | Optional display | Optional | Optional | Optional |
| Artwork File | Asset reference only | Reference | Asset reference | Print input reference | Barcode placement reference | Image / display source if approved | Review evidence reference | Optional | Optional |
| Print Specification | Source | Reference | Print requirements | Print / QC requirements | Barcode and label zone | Optional | Label compliance context | Optional | Optional |
| Packaging Supplier | Supplier reference | Reference | Optional | Required | Optional | Not displayed | Optional | Vendor mapping | Vendor receiving reference |
| MOQ | Source | Reference | Optional | Purchase planning | Optional | Not displayed | Optional | Purchase MOQ | Optional |
| Lead Time | Source | Reference | Optional | Production planning | Optional | Not displayed | Optional | Vendor lead time | Receiving planning |
| Production Process | Source | Reference | Constraint | Required when applicable | Optional | Not displayed | Optional | Routing reference | Optional |
| Packing Specification | Source | Required | Constraint | Required | FBA pack / prep support | Optional | Optional | Pack spec | Case pack / receiving |
| UPC | Identifier source | Marketplace reference | Barcode zone | Label application | Required unless exempt | Optional | Barcode compliance | Barcode | Barcode |
| FNSKU | Identifier source | Amazon reference | FBA label zone | FBA label application | Required | Not displayed | FBA label compliance | Optional | FBA receiving |
| Amazon Transparency | Channel source | Amazon context | Label / code placement | Label application | Required when applicable | Optional | Required when applicable | Optional | Optional |
| Country Label | Label source | Reference | Label wording | Label application | Required when applicable | Optional display | Required when applicable | COO label | COO label |
| Retail Readiness | Readiness state | Release gate | Handoff state | Pack readiness | FBA readiness | Website display readiness | Compliance readiness | Item readiness | Receiving readiness |
| Label Compliance | Compliance source | Required | Guardrail | Release guardrail | Required | Required when displayed | Primary review field | Optional | Optional |
| Packaging Compliance | Compliance source | Required | Guardrail | Release guardrail | Required | Required when displayed | Primary review field | Optional | Receiving guardrail |
| Recycling Mark | Compliance source | Reference | Label / package mark | Print requirement | Optional | Optional display | Required when applicable | Optional | Optional |
| Safety Warning | Compliance source | Reference | Label text | Print requirement | Required when applicable | Required when displayed | Required when applicable | Optional | Optional |
| Regulatory Notes | Compliance note | Reference | Design guardrail | Production guardrail | FBA guardrail | Display guardrail | Review notes | Optional | Optional |
| Lifecycle | Object state | Visibility | Work state | Production eligibility | FBA eligibility | Publication eligibility | Review eligibility | Item lifecycle | Item lifecycle |

## Product and SKU Relationship Rules
- Product -> Packaging is one-to-many. One Product may reference multiple Packaging Versions.
- SKU -> Packaging is one-to-many. One SKU may reference multiple packaging schemes for different countries, channels, marketplaces, or production routes.
- Packaging Version must be independently controlled and must not be assumed to match Product Version, SKU Version, Formula Revision, or BOM Revision.
- Packaging must reference Product ID and SKU ID before release.

## Artwork Separation Rule
Artwork and Packaging are separate management concerns.

Packaging may reference:
- Label Version
- Box Version
- Insert Version
- Artwork File reference
- Dieline Asset ID
- Print Specification

Packaging must not store raw design files, execute design work, generate images, or replace Packaging Design review.

## Amazon FBA Mapping Rule
Amazon FBA may use Packaging metadata only when:
- SKU ID is valid.
- Packaging Version is approved or released.
- Dimensions and Gross Weight are structured.
- UPC is provided or exemption is recorded.
- FNSKU is provided when FBA applies.
- Retail Readiness is approved.
- Label Compliance and Packaging Compliance are approved.

## Future ERP / WMS Mapping Rules
- ERP Packaging Code is reserved and may map to Packaging ID when ERP is enabled.
- WMS Packaging Code is reserved and may map to Packaging ID when WMS requires receiving, case pack, or packaging inventory records.
- If ERP/WMS creates separate item or packaging codes, they must reference Packaging ID.

## Deprecated Mapping

| Deprecated Field / Use | Replacement |
|---|---|
| Packaging name used as Packaging ID | Packaging ID + Packaging Type |
| Artwork file stored inside Packaging metadata | Artwork File reference / Asset ID |
| Single packaging record for all countries or channels | Packaging Version by SKU / channel / country |
| Free-text dimensions | Dimensions numeric value + unit |
| Free-text MOQ | MOQ numeric value + unit |
| Unversioned label or box artwork | Label Version / Box Version / Insert Version |

## Acceptance Statement
Packaging Metadata Standard V1 can serve as a unified field standard for Repository, Packaging Design, Manufacturing, Amazon FBA, Official Website, Compliance, Product Library, and future ERP/WMS.

## Boundary
This mapping only aligns Packaging metadata fields. It does not modify AIOS Core, Platform, Governance, Repository architecture, or Packaging Object hierarchy.
