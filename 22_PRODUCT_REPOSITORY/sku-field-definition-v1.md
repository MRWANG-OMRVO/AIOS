# SKU Field Definition V1

## Purpose
Define official SKU Object field definitions, data type guidance, requirement level, and primary users.

## Field Definition Table

| Group | Field | Requirement | Type | Primary Users | Definition |
|---|---|---|---|---|---|
| Identity | SKU ID (Canonical) | Required | Text / ID | Repository, Product Library, ERP, WMS | Canonical SKU Object identifier. |
| Identity | Legacy SKU | Recommended | Text / ID | Repository, migration, operations | Historical SKU retained for traceability. |
| Identity | Product ID | Required | Product ID reference | Repository, Product Library | Parent product reference. |
| Identity | Product Family | Required | Reference | Repository, Website, Portfolio | Product family reference. |
| Identity | Variant | Required | Text / structured value | Website, Marketplace, ERP, WMS | SKU variation, such as 80g jar or 50ml bottle. |
| Identity | Version | Required | SemVer / text | Repository, Release | SKU metadata version. |
| Identity | Status | Required | Enum | Repository, Marketplace, ERP, WMS | SKU commercial or operational status. |
| Commercial | Internal SKU | Required | Text / ID | Product Studio, BOM, Inventory, ERP, WMS | Internal operational SKU. |
| Commercial | Marketplace SKU | Required when channel applies | Text / structured object | Marketplace, Operations | Marketplace-specific SKU mapped to Internal SKU. |
| Commercial | Display Name | Required | Text | Website, Marketplace, Product Library | Customer-facing SKU display name. |
| Commercial | Sales Unit | Required | Enum / text | Website, ERP, WMS, Amazon | Unit sold to customer. |
| Commercial | Package Size | Required | Text / structured value | Website, Amazon, Packaging | Retail pack or fill size. |
| Technical | Formula Revision | Required when formula applies | Object ID | Repository, Product Library | SKU-bound formula revision. |
| Technical | BOM Revision | Required | Object ID | Repository, Supply Chain, Cost | SKU-bound BOM revision. |
| Technical | Specification Revision | Required | Object ID | Repository, Compliance, Packaging | SKU-bound specification revision. |
| Technical | Packaging Revision | Required | Object ID | Packaging, Marketplace | SKU-bound packaging version. |
| Marketplace | Amazon SKU | Required when Amazon applies | Text / ID | Amazon, Operations | Amazon Seller SKU. |
| Marketplace | Walmart SKU | Reserved | Text / ID | Future Walmart | Reserved Walmart SKU. |
| Marketplace | Shopify SKU | Reserved | Text / ID | Future Shopify | Reserved Shopify SKU. |
| Marketplace | TikTok SKU | Reserved | Text / ID | Future TikTok Shop | Reserved TikTok SKU. |
| Inventory | Unit Weight | Required for logistics | Number + unit | WMS, ERP, Amazon FBA | Unit net or gross weight depending on context. |
| Inventory | Unit Dimension | Required for logistics | L x W x H + unit | WMS, ERP, Amazon FBA | Unit dimensions for storage and shipping. |
| Inventory | Case Pack | Recommended / required when cartonized | Integer | WMS, ERP, FBA, Wholesale | Units per case or carton. |
| Inventory | MOQ | Recommended / required for purchasing | Number + unit | Supply Chain, ERP | Minimum order quantity. |
| Inventory | Storage Type | Required | Enum | WMS, Compliance, Operations | Storage condition class. |
| Compliance | UPC | Required unless exempt | Text / identifier | Amazon, Walmart, Packaging | UPC or GTIN. |
| Compliance | FNSKU | Required for Amazon FBA | Text / identifier | Amazon FBA, Packaging, WMS | Amazon fulfillment identifier. |
| Compliance | Transparency | Recommended / required where applicable | Boolean / text | Amazon, Packaging | Transparency program or product visibility requirement. |
| Compliance | Country of Origin | Required | Text / country | Marketplace, Compliance, Customs | SKU country of origin. |
| Lifecycle | Lifecycle | Required | Enum | Repository, Pipeline | Draft, Review, Approved, Released, Deprecated, Archived. |
| Lifecycle | Review Status | Required | Enum / text | Product Studio, Governance | SKU review state and owner. |
| Lifecycle | Release Status | Required | Enum / text | Release, Marketplace, ERP, WMS | SKU release readiness state. |

## Requirement Summary

### Required
SKU ID (Canonical), Product ID, Product Family, Variant, Version, Status, Internal SKU, Display Name, Sales Unit, Package Size, BOM Revision, Specification Revision, Packaging Revision, Storage Type, Country of Origin, Lifecycle.

### Required When Applicable
Marketplace SKU, Formula Revision, Amazon SKU, Unit Weight, Unit Dimension, UPC, FNSKU.

### Recommended
Legacy SKU, Case Pack, MOQ, Transparency.

### Reserved
Walmart SKU, Shopify SKU, TikTok SKU, ERP item code, WMS item code.

### Deprecated
Amazon SKU as Internal SKU, Channel Readiness as SKU Status, product name as SKU identity, unstructured package description.

## Boundary
This file defines SKU fields only and does not change Repository architecture, SKU Object hierarchy, or system modules.
