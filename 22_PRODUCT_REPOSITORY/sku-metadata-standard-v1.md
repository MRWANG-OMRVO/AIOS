# SKU Metadata Standard V1

## Purpose
SKU Metadata Standard V1 is the official field standard for SKU Object metadata.

It allows Repository, Product Library, Official Website, Amazon, and future ERP / WMS systems to reference one shared SKU metadata definition.

## Scope
This standard defines SKU Object fields only.

It does not modify Repository architecture, SKU Object hierarchy, AIOS Core, Platform, Governance, Layer, Framework, or Engine.

## Field Requirement Types
| Type | Meaning |
|---|---|
| Required | Must exist for a production-ready SKU record. |
| Recommended | Strongly recommended for operational or channel completeness. |
| Reserved | Reserved for future channels or future systems. |
| Deprecated | Should not be used for new SKU records. |

## 1. Identity

| Field | Requirement | Description |
|---|---|---|
| SKU ID (Canonical) | Required | Canonical SKU Object identifier. |
| Legacy SKU | Recommended when migrated | Historical or legacy SKU. |
| Product ID | Required | Parent product reference. |
| Product Family | Required | Product family reference. |
| Variant | Required | SKU variant, such as size, pack, flavor, formula, color, or channel-specific unit. |
| Version | Required | SKU metadata version. |
| Status | Required | Commercial or operational SKU status. |

## 2. Commercial

| Field | Requirement | Description |
|---|---|---|
| Internal SKU | Required | Internal SKU for production, BOM, inventory, supply chain, ERP, and WMS. |
| Marketplace SKU | Required when marketplace applies | Channel-specific SKU mapped to Internal SKU. |
| Display Name | Required | Customer-facing SKU display name. |
| Sales Unit | Required | Unit sold to customer, such as each, bottle, jar, bundle, case. |
| Package Size | Required | Pack size, fill size, or retail unit size. |

## 3. Technical

| Field | Requirement | Description |
|---|---|---|
| Formula Revision | Required when formula applies | Formula revision bound to the SKU. |
| BOM Revision | Required | BOM version or revision bound to the SKU. |
| Specification Revision | Required | Specification version bound to the SKU. |
| Packaging Revision | Required | Packaging input or packaging version bound to the SKU. |

## 4. Marketplace

| Field | Requirement | Description |
|---|---|---|
| Amazon SKU | Required when Amazon applies | Amazon Seller SKU. |
| Walmart SKU | Reserved | Future Walmart SKU. |
| Shopify SKU | Reserved | Future Shopify SKU. |
| TikTok SKU | Reserved | Future TikTok Shop SKU. |

## 5. Inventory

| Field | Requirement | Description |
|---|---|---|
| Unit Weight | Required for logistics | Net or gross unit weight, as defined by logistics context. |
| Unit Dimension | Required for logistics | Unit dimension used for storage, shipping, and fulfillment. |
| Case Pack | Recommended / required for wholesale or FBA shipment | Units per case or carton. |
| MOQ | Recommended / required for purchasing | Minimum order quantity for the SKU or primary components. |
| Storage Type | Required | Ambient, cool dry, refrigerated, frozen, hazmat, or other storage class. |

## 6. Compliance

| Field | Requirement | Description |
|---|---|---|
| UPC | Required unless exempt | UPC or GTIN associated with SKU. |
| FNSKU | Required for Amazon FBA | Amazon fulfillment SKU. |
| Transparency | Recommended / required where applicable | Transparency program or product visibility requirement. |
| Country of Origin | Required for marketplace and compliance | Country of origin for SKU. |

## 7. Lifecycle

| Field | Requirement | Description |
|---|---|---|
| Draft | Required state | SKU is being prepared. |
| Review | Required state | SKU is under review. |
| Approved | Required state | SKU is approved for controlled use. |
| Released | Required state | SKU is released for business use. |
| Deprecated | Required state | SKU should not be used for new operations. |
| Archived | Required state | SKU retained for historical traceability. |

## Deprecated Fields

| Field / Use | Replacement | Reason |
|---|---|---|
| Amazon SKU as Internal SKU | Internal SKU + Marketplace.Amazon SKU | Marketplace SKU must not replace internal operational SKU. |
| Channel Readiness as SKU Status | SKU Status + Channel Status | Readiness and status are separate concepts. |
| Product name as SKU identity | SKU ID + Internal SKU + Display Name | SKU identity must be stable and traceable. |
| Unstructured package description | Sales Unit + Package Size + Unit Weight + Unit Dimension | Inventory and logistics require structured fields. |

## Acceptance Coverage
This standard supports:
- Repository
- Product Library
- Official Website
- Amazon
- Future ERP
- Future WMS

## Boundary
This file establishes SKU Metadata Standard V1 only. It does not modify Repository architecture or SKU Object hierarchy.
