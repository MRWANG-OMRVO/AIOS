# Product Metadata Standard V1

## Purpose
Product Metadata Standard V1 is the official field standard for Product Object metadata.

It allows Product Repository, Official Website, Amazon, Packaging, Product Library, and future AI Factory outputs to reference one shared product metadata definition.

## Scope
This standard defines Product Object fields only.

It does not modify Repository architecture, Product Object hierarchy, AIOS Core, Platform, Governance, Layer, Framework, or Engine.

## Field Requirement Types
| Type | Meaning |
|---|---|
| Required | Must exist for a production-ready product record. |
| Recommended | Strongly recommended for digital and commercial completeness. |
| Reserved | Reserved for future channels or future system use. |
| Deprecated | Should not be used for new records. |

## 1. Identity

| Field | Requirement | Description |
|---|---|---|
| Product ID | Required | Canonical product identifier, such as `PRD-OMR-FDT-0001`. |
| Legacy Product ID | Recommended when migrated | Historical identifier, such as `Product-000001`. |
| Product Family | Required | Product family reference and name. |
| Product Series | Required | Product line or series used for portfolio, site navigation, and product grouping. |
| Product Version | Required | Product-level version. |
| Product Status | Required | Commercial product state, separate from lifecycle. |

## 2. Commercial

| Field | Requirement | Description |
|---|---|---|
| Internal Name | Required | Internal operational name used by Product Studio and AI Factory. |
| Display Name | Required | Default customer-facing display name used across channels. |
| Marketing Name | Required | Commercial name used in website, listing, packaging, and brand materials. |
| SEO Name | Recommended | Search-optimized product name for website and marketplaces. |
| Short Description | Required | Short description for product cards, catalog views, and marketplace snippets. |
| Long Description | Recommended | Full product description for PDP and brand content. |
| Tagline | Recommended | Short brand-facing line for hero, packaging, and creative prompts. |

## 3. Technical

| Field | Requirement | Description |
|---|---|---|
| Formula Reference | Required when formula applies | Formula or Formula Revision reference. |
| BOM Reference | Required | BOM reference. |
| Specification Reference | Required | Specification reference. |
| Packaging Reference | Required | Packaging Input or Packaging final reference. |
| Compliance Reference | Required | Compliance record or compliance binding reference. |

## 4. Digital Assets

| Field | Requirement | Description |
|---|---|---|
| Hero Image | Required for website / marketplace | Primary product image reference. |
| Gallery Images | Recommended | Product image gallery references. |
| Product Video | Recommended | Product, use-case, or brand video reference. |
| Downloads | Recommended | Public or internal downloadable document references. |
| COA | Required when material or compliance requires it | Certificate of analysis reference. |
| SDS | Required when applicable | Safety data sheet reference. |
| FAQ | Recommended | Structured FAQ for website, marketplace, support, and AI Factory. |

## 5. Marketplace

| Field | Requirement | Description |
|---|---|---|
| Amazon | Required when Amazon applies | Amazon channel metadata, including Seller SKU, ASIN, FNSKU, UPC/GTIN, listing status. |
| Official Website | Required when website applies | Website slug, PDP fields, collection, SEO fields, and publication status. |
| Walmart | Reserved | Reserved future Walmart channel metadata. |
| Shopify | Reserved | Reserved future Shopify channel metadata. |
| TikTok Shop | Reserved | Reserved future TikTok Shop metadata. |

## 6. Packaging

| Field | Requirement | Description |
|---|---|---|
| Retail Name | Required | Retail-facing product name used on shelf or ecommerce. |
| Label Name | Required | Name printed on product label. |
| Box Name | Recommended when box exists | Name printed on box, carton, or retail outer packaging. |
| UPC | Required unless exempt | UPC or GTIN used for packaging and marketplace identity. |
| FNSKU | Required for Amazon FBA | Amazon FBA fulfillment label identity. |
| Transparency | Recommended | Transparency window or visible product area requirement. |

## 7. Compliance

| Field | Requirement | Description |
|---|---|---|
| Claims | Required | Structured claim list and claim boundary. |
| Certifications | Recommended / required when applicable | Certification references. |
| Warnings | Required when applicable | Product, market, and label warnings. |
| Storage Condition | Required | Storage statement used by spec, label, listing, and website. |
| Shelf Life | Required for physical products | Shelf-life value or evidence-bound placeholder. |

## 8. Lifecycle

| Field | Requirement | Description |
|---|---|---|
| Draft | Required state | Initial working state. |
| Review | Required state | Review state before approval. |
| Approved | Required state | Approved for controlled use. |
| Released | Required state | Released product state. |
| Deprecated | Required state | No longer active for new release. |
| Archived | Required state | Historical archive state. |

## Deprecated Fields

| Field | Replacement | Reason |
|---|---|---|
| Amazon SKU as primary product identity | Marketplace.Amazon.Seller SKU mapped to Internal SKU | Marketplace identity must not replace Product ID or Internal SKU. |
| Channel Readiness as lifecycle status | Product Status + Channel Status | Readiness is not the same as lifecycle. |
| Unstructured image path | Hero Image / Gallery Images asset references | Digital assets must be structured. |
| Unstructured COA note | COA field with Evidence ID | COA must be traceable and bindable. |

## Acceptance Coverage
This standard supports:
- Repository
- Official Website
- Amazon
- Packaging
- Product Library
- AI Factory future use

## Boundary
This file establishes Product Metadata Standard V1 only. It does not modify Repository architecture or Product Object hierarchy.
