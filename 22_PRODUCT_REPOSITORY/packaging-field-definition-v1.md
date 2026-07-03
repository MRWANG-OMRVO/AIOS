# Packaging Field Definition V1

## Purpose
Define official Packaging Object field definitions, data type guidance, requirement level, and primary users.

## Field Definition Table

| Group | Field | Requirement | Type | Primary Users | Definition |
|---|---|---|---|---|---|
| Identity | Packaging ID (Canonical) | Required | Text / ID | Repository, Product Library, Packaging Design | Canonical Packaging Object identifier. |
| Identity | Legacy Packaging ID | Recommended | Text / ID | Repository, migration, traceability | Historical packaging identifier. |
| Identity | Product ID | Required | Object ID | Repository, Product Library, Website | Product reference. |
| Identity | SKU ID | Required | Object ID | Repository, Amazon FBA, WMS | SKU reference. |
| Identity | Packaging Version | Required | Version | Repository, Packaging Design, Manufacturing | Independent packaging version. |
| Identity | Status | Required | Enum | Repository, Packaging Design, Manufacturing | Packaging status. |
| Packaging Structure | Packaging Type | Required | Enum / controlled text | Packaging Design, Manufacturing, Website | Packaging format. |
| Packaging Structure | Inner Packaging | Required when applicable | Structured list | Manufacturing, Compliance | Direct or inner packaging component. |
| Packaging Structure | Outer Packaging | Required when applicable | Structured list | Manufacturing, FBA, WMS | Outer package, carton, or shipper. |
| Packaging Structure | Material | Required | Structured list | Manufacturing, Compliance, Cost Model | Packaging material and grade. |
| Packaging Structure | Dimensions | Required | Number + unit | Manufacturing, Amazon FBA, WMS | Packaging dimensions. |
| Packaging Structure | Net Weight | Required when applicable | Number + unit | Packaging, Website, Marketplace | Net content shown on packaging. |
| Packaging Structure | Gross Weight | Recommended / required for FBA and logistics | Number + unit | Amazon FBA, WMS, Logistics | Total packaged unit weight. |
| Artwork | Label Version | Required when label applies | Version / object reference | Packaging Design, Compliance | Label artwork version reference. |
| Artwork | Box Version | Recommended / required when box applies | Version / object reference | Packaging Design, Manufacturing | Box artwork version reference. |
| Artwork | Insert Version | Recommended / required when insert applies | Version / object reference | Packaging Design, Manufacturing | Insert artwork version reference. |
| Artwork | Artwork File | Reference only | Asset ID / file reference | Packaging Design, Print Vendor | Artwork file reference only. |
| Artwork | Print Specification | Required before print release | Structured text / spec reference | Print Vendor, Manufacturing, Compliance | Print production and layout specification. |
| Production | Packaging Supplier | Required before production release | Supplier ID | Procurement, Manufacturing | Packaging supplier reference. |
| Production | MOQ | Required before purchase release | Number + unit | Procurement, Manufacturing | Minimum order quantity. |
| Production | Lead Time | Required before purchase release | Days | Procurement, Planning | Packaging supplier lead time. |
| Production | Production Process | Recommended / required when applicable | Structured text | Manufacturing, Quality | Packaging production or assembly process. |
| Production | Packing Specification | Required before release | Structured text / spec reference | Manufacturing, WMS, FBA | Unit, case, carton, and handling specification. |
| Marketplace | UPC | Required unless exempt | Identifier | Amazon FBA, Retail, Packaging | UPC or GTIN. |
| Marketplace | FNSKU | Required for Amazon FBA | Identifier | Amazon FBA, WMS, Packaging | Amazon fulfillment identifier. |
| Marketplace | Amazon Transparency | Recommended / required where applicable | Boolean / text | Amazon FBA, Compliance | Amazon Transparency status or code handling. |
| Marketplace | Country Label | Required when origin labeling applies | Text / controlled value | Compliance, Marketplace | Country-of-origin label wording. |
| Marketplace | Retail Readiness | Required for channel release | Enum / checklist | Amazon FBA, Retail, Website | Retail or FBA readiness status. |
| Compliance | Label Compliance | Required before release | Status / review reference | Compliance, Packaging Design | Label compliance review state. |
| Compliance | Packaging Compliance | Required before release | Status / review reference | Compliance, Manufacturing | Packaging compliance review state. |
| Compliance | Recycling Mark | Recommended / required where applicable | Text / symbol reference | Compliance, Packaging Design | Recycling or disposal mark. |
| Compliance | Safety Warning | Required when applicable | Structured text | Compliance, Packaging Design | Warning, caution, or storage warning. |
| Compliance | Regulatory Notes | Recommended | Text / review note | Compliance, Product R&D | Packaging regulatory notes. |
| Lifecycle | Lifecycle | Required | Enum | Repository, Packaging Design | Draft, Review, Approved, Released, Deprecated, Archived. |
| Lifecycle | Review Status | Required | Enum / text | Packaging Design, Compliance | Packaging review status and owner. |
| Lifecycle | Release Date | Recommended when released | Date | Product Library, Manufacturing | Packaging release date. |
| Lifecycle | Deprecation Date | Recommended when deprecated | Date | Repository, Manufacturing | Date packaging version was deprecated. |

## Requirement Summary

### Required
Packaging ID (Canonical), Product ID, SKU ID, Packaging Version, Status, Packaging Type, Material, Dimensions, Packing Specification, Retail Readiness, Label Compliance, Packaging Compliance, Lifecycle, Review Status.

### Required When Applicable
Inner Packaging, Outer Packaging, Net Weight, Gross Weight, Label Version, Box Version, Insert Version, Print Specification, Packaging Supplier, MOQ, Lead Time, Production Process, UPC, FNSKU, Amazon Transparency, Country Label, Recycling Mark, Safety Warning.

### Recommended
Legacy Packaging ID, Regulatory Notes, Release Date, Deprecation Date.

### Reserved
ERP Packaging Code, WMS Packaging Code, Dieline Asset ID, Printer Profile ID, Packaging QC Template ID, Channel Packaging Rule ID.

### Deprecated
Packaging name as Packaging ID, artwork file stored inside Packaging metadata, single packaging record for all channels, free-text dimensions, free-text MOQ, unversioned label or box artwork.

## Boundary
This file defines Packaging fields only and does not change Repository architecture, Packaging Object hierarchy, or system modules.
