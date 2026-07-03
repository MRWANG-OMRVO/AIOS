# Packaging Metadata Standard V1

## Purpose
Packaging Metadata Standard V1 is the official field standard for Packaging Object metadata.

It allows Repository, Product Library, Packaging Design, Manufacturing, Amazon FBA, Compliance, Official Website, and future ERP / WMS systems to reference one shared packaging metadata definition.

## Scope
This standard defines Packaging Object fields only.

It does not modify Repository architecture, Packaging Object hierarchy, AIOS Core, Platform, Governance, Layer, Framework, or Engine.

Packaging metadata manages package structure, packaging version, print and marketplace identifiers, and compliance readiness. Artwork is referenced as a separate object or file reference; this standard does not store design files or execute visual design.

## Field Requirement Types
| Type | Meaning |
|---|---|
| Required | Must exist for an approved packaging record. |
| Recommended | Strongly recommended for manufacturing, channel readiness, or traceability. |
| Reserved | Reserved for future ERP, WMS, packaging vendor, or artwork system use. |
| Deprecated | Should not be used for new packaging records. |

## 1. Identity

| Field | Requirement | Description |
|---|---|---|
| Packaging ID (Canonical) | Required | Canonical Packaging Object identifier. |
| Legacy Packaging ID | Recommended when migrated | Historical packaging identifier. |
| Product ID | Required | Product reference bound to the packaging record. |
| SKU ID | Required | SKU reference bound to the packaging record. |
| Packaging Version | Required | Independent packaging version. |
| Status | Required | Packaging record status. |

## 2. Packaging Structure

| Field | Requirement | Description |
|---|---|---|
| Packaging Type | Required | Packaging format, such as jar, bottle, pouch, box, label, insert, or kit. |
| Inner Packaging | Required when applicable | Direct product-contact or inner packaging component. |
| Outer Packaging | Required when applicable | Carton, sleeve, shipper, or other outer packaging component. |
| Material | Required | Packaging material and material grade where known. |
| Dimensions | Required | Packaging dimensions with unit. |
| Net Weight | Required when product weight applies | Product net content or net weight shown on packaging. |
| Gross Weight | Recommended / required for FBA and logistics | Total packaged unit weight. |

## 3. Artwork

| Field | Requirement | Description |
|---|---|---|
| Label Version | Required when label applies | Referenced label version. |
| Box Version | Recommended / required when box applies | Referenced box artwork version. |
| Insert Version | Recommended / required when insert applies | Referenced insert artwork version. |
| Artwork File | Reference only | Artwork file reference or asset ID; design file is not stored inside Packaging metadata. |
| Print Specification | Required before print release | Print method, color, finish, dieline, barcode zone, and production notes. |

## 4. Production

| Field | Requirement | Description |
|---|---|---|
| Packaging Supplier | Required before production release | Supplier reference for packaging material or assembly. |
| MOQ | Required before purchase release | Minimum order quantity with unit. |
| Lead Time | Required before purchase release | Days from confirmed order to packaging delivery. |
| Production Process | Recommended / required when process affects quality | Manufacturing or assembly process for packaging. |
| Packing Specification | Required before release | Unit packing, case pack, master carton, pallet, and handling specification. |

## 5. Marketplace

| Field | Requirement | Description |
|---|---|---|
| UPC | Required unless exempt | UPC or GTIN printed or assigned to packaging. |
| FNSKU | Required for Amazon FBA | Amazon FBA fulfillment label identifier. |
| Amazon Transparency | Recommended / required where applicable | Amazon Transparency program status or code handling. |
| Country Label | Required when origin labeling applies | Country-of-origin label wording and placement. |
| Retail Readiness | Required for channel release | Packaging readiness for retail, ecommerce, or FBA handling. |

## 6. Compliance

| Field | Requirement | Description |
|---|---|---|
| Label Compliance | Required before release | Label compliance status and review reference. |
| Packaging Compliance | Required before release | Packaging material, claims, and channel compliance status. |
| Recycling Mark | Recommended / required where applicable | Recycling mark, resin code, or disposal symbol. |
| Safety Warning | Required when applicable | Safety warning, caution statement, or storage warning. |
| Regulatory Notes | Recommended | Notes from regulatory review that affect packaging or label release. |

## 7. Lifecycle

| Field | Requirement | Description |
|---|---|---|
| Draft | Required state | Packaging record is being prepared. |
| Review | Required state | Packaging record is under review. |
| Approved | Required state | Packaging record is approved for controlled use. |
| Released | Required state | Packaging record is released for production or channel use. |
| Deprecated | Required state | Packaging version is no longer used for new production. |
| Archived | Required state | Packaging record retained for traceability. |

## Version and Relationship Rules
- One Product may have multiple Packaging Versions.
- One SKU may have multiple packaging options by country, channel, marketplace, or production route.
- Packaging Version is managed independently from Product Version, SKU Version, Formula Revision, and BOM Revision.
- Artwork and Packaging are managed separately.
- Packaging metadata may reference Artwork File, Label Version, Box Version, or Insert Version, but it must not store source design files.
- Packaging must reference Product ID and SKU ID before release.

## Reserved Fields

| Field | Purpose |
|---|---|
| ERP Packaging Code | Future ERP packaging item identity. |
| WMS Packaging Code | Future WMS packaging or receiving identity. |
| Dieline Asset ID | Future artwork / print asset management reference. |
| Printer Profile ID | Future print production color or vendor profile. |
| Packaging QC Template ID | Future packaging inspection template reference. |
| Channel Packaging Rule ID | Future channel-specific packaging rule reference. |

## Deprecated Fields

| Field / Use | Replacement | Reason |
|---|---|---|
| Packaging name as Packaging ID | Packaging ID + Packaging Type | Packaging identity must be stable and unique. |
| Artwork file stored inside Packaging metadata | Artwork File reference / Asset ID | Artwork must remain separately managed and versioned. |
| Single packaging record for all channels | Packaging Version by SKU / channel / country | Channel and country packaging may differ. |
| Free-text dimensions | Dimensions with numeric value + unit | Manufacturing and FBA require structured dimensions. |
| Free-text MOQ | MOQ numeric value + unit | Procurement and production planning require structured MOQ. |
| Unversioned label or box artwork | Label Version / Box Version / Insert Version | Print and compliance review require version traceability. |

## Acceptance Coverage
This standard supports:
- Repository
- Packaging Design
- Manufacturing
- Amazon FBA
- Official Website
- Compliance
- Product Library
- Future ERP/WMS

## Boundary
This file establishes Packaging Metadata Standard V1 only. It does not modify Repository architecture or Packaging Object hierarchy.
