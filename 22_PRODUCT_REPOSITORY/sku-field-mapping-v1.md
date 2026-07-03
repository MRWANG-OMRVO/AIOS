# SKU Field Mapping V1

## Purpose
Map SKU Metadata Standard V1 fields to systems and output surfaces.

## System Compatibility Matrix

| Field Group | Repository | Product Library | Official Website | Amazon | Future ERP | Future WMS |
|---|---|---|---|---|---|---|
| Identity | Source | Required | Required | Required | Required | Required |
| Commercial | Source | Required | Required | Required | Required | Required |
| Technical | Source | Required | Display / hidden | Claim and variation support | Required | Required |
| Marketplace | Source | Referenced | Display / hidden | Required | Optional | Optional |
| Inventory | Source | Required | Display subset | FBA/logistics support | Required | Required |
| Compliance | Source | Required | Display / hidden | Required | Required | Required |
| Lifecycle | Source | Required | Publication control | Listing control | Release control | Release control |

## Field-to-System Mapping

| Standard Field | Repository | Product Library | Official Website | Amazon | Future ERP | Future WMS |
|---|---|---|---|---|---|---|
| SKU ID (Canonical) | Object key | Required | Hidden/admin | Hidden/admin | Item reference | Item reference |
| Legacy SKU | Migration reference | Traceability | Hidden/admin | Legacy mapping | Migration reference | Migration reference |
| Product ID | Parent reference | Required | Product grouping | Parent product mapping | Product reference | Product reference |
| Product Family | Family grouping | Required | Collection/category | Browse/category support | Product group | Storage / planning group |
| Variant | Variant definition | Required | Variant selector | Variation / offer data | Item variant | Item variant |
| Version | Version control | Required | Hidden/admin | Hidden/admin | Version reference | Version reference |
| Status | SKU status | Required | Publish/hide control | Listing status support | Active/inactive | Active/inactive |
| Internal SKU | Operational SKU | Required | Hidden/admin | Hidden/admin | Primary item code | Primary item code |
| Marketplace SKU | Channel SKU | Referenced | Hidden/admin | Seller SKU | Optional | Optional |
| Display Name | Display source | Required | SKU display title | Listing title source | Item name | Item name |
| Sales Unit | Unit source | Required | Unit display | Offer unit | Sales unit | Pick unit |
| Package Size | Pack size source | Required | PDP size display | Product details | Pack size | Pack size |
| Formula Revision | Technical source | Required | Claim support | Claim support | BOM/formula reference | Picking constraints if applicable |
| BOM Revision | BOM source | Required | Hidden/admin | Hidden/admin | BOM reference | Kit / component reference |
| Specification Revision | Spec source | Required | Specs display | Product details | Spec reference | Dimension/weight reference |
| Packaging Revision | Packaging source | Required | Packaging details | Packaging details | Packaging reference | Packaging reference |
| Amazon SKU | Channel object | Referenced | Hidden/admin | Seller SKU | Optional | Optional |
| Walmart SKU | Reserved | Reserved | Hidden/admin | Not used | Future channel item | Future channel item |
| Shopify SKU | Reserved | Reserved | Hidden/admin | Not used | Future channel item | Future channel item |
| TikTok SKU | Reserved | Reserved | Hidden/admin | Not used | Future channel item | Future channel item |
| Unit Weight | Logistics source | Required | Optional display | FBA shipment data | Weight field | Weight field |
| Unit Dimension | Logistics source | Required | Optional display | FBA shipment data | Dimension field | Dimension field |
| Case Pack | Case source | Recommended | Not usually displayed | FBA carton planning | Case pack | Case pack |
| MOQ | Purchasing source | Recommended | Not displayed | Not displayed | Purchase MOQ | Replenishment MOQ |
| Storage Type | Storage source | Required | Optional display | Compliance/logistics support | Storage class | Storage class |
| UPC | Identifier source | Conditional | Optional display | Product ID / barcode | Barcode | Barcode |
| FNSKU | Amazon FBA source | Conditional | Hidden/admin | FBA label | Optional | FBA label reference |
| Transparency | Compliance / packaging source | Recommended | Optional | Amazon program support | Optional | Optional |
| Country of Origin | Compliance source | Required | Optional display | Required where applicable | COO field | COO field |
| Lifecycle | Object state | Required | Publication eligibility | Listing eligibility | Active lifecycle | Active lifecycle |

## Marketplace Mapping Rules
- Internal SKU is the primary operational identity.
- Marketplace SKU must map to Internal SKU.
- Amazon SKU, Walmart SKU, Shopify SKU, and TikTok SKU must not replace Internal SKU.
- Reserved marketplace fields may remain empty until the channel is activated.

## Future ERP / WMS Mapping Rules
- ERP item code should map to Internal SKU unless ERP requires a separate code.
- WMS item code should map to Internal SKU unless warehouse constraints require a separate code.
- If ERP/WMS creates separate item codes, they must reference SKU ID and Internal SKU.

## Deprecated Mapping

| Deprecated Field / Use | Replacement |
|---|---|
| Amazon SKU used as Internal SKU | Internal SKU + Marketplace.Amazon SKU |
| Channel Readiness used as SKU Status | SKU Status + Channel Status |
| Product name used as SKU identity | SKU ID + Internal SKU + Display Name |
| Free-text package description | Sales Unit + Package Size + Unit Weight + Unit Dimension |

## Acceptance Statement
SKU Metadata Standard V1 can serve as a unified field standard for Repository, Product Library, Official Website, Amazon, and future ERP/WMS.

## Boundary
This mapping only aligns SKU metadata fields. It does not modify AIOS Core, Platform, Governance, Repository architecture, or SKU Object hierarchy.
