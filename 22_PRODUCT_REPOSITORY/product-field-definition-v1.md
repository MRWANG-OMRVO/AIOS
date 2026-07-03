# Product Field Definition V1

## Purpose
Define official Product Object field definitions, data type guidance, requirement level, and primary users.

## Field Definition Table

| Group | Field | Requirement | Type | Primary Users | Definition |
|---|---|---|---|---|---|
| Identity | Product ID | Required | Text / ID | Repository, Product Library, AI Factory | Canonical product identifier. |
| Identity | Legacy Product ID | Recommended | Text / ID | Repository, migration, traceability | Historical product identifier. |
| Identity | Product Family | Required | Reference | Repository, Website, Packaging | Product family reference and display name. |
| Identity | Product Series | Required | Text / controlled value | Website, Brand Center, Product Portfolio | Product range or series. |
| Identity | Product Version | Required | SemVer / text | Repository, Release | Product metadata version. |
| Identity | Product Status | Required | Enum | Website, Marketplace, Release | Commercial status such as Active, Paused, Discontinued. |
| Commercial | Internal Name | Required | Text | Product Studio, AI Factory | Internal working name. |
| Commercial | Display Name | Required | Text | Website, Marketplace, Packaging | Default customer-facing name. |
| Commercial | Marketing Name | Required | Text | Website, Amazon, Packaging | Commercial name used for sales surfaces. |
| Commercial | SEO Name | Recommended | Text | Website, Marketplace | Search-optimized name. |
| Commercial | Short Description | Required | Text | Website, Amazon, Shopify | Short product summary. |
| Commercial | Long Description | Recommended | Long text | Website, Brand Center | Full PDP or product story description. |
| Commercial | Tagline | Recommended | Text | Website, Packaging, Brand Center | Short product message. |
| Technical | Formula Reference | Required when applicable | Object ID | Repository, Product Library | Formula or Formula Revision reference. |
| Technical | BOM Reference | Required | Object ID | Repository, Supply Chain, Cost | BOM object reference. |
| Technical | Specification Reference | Required | Object ID | Repository, Packaging, Compliance | Specification reference. |
| Technical | Packaging Reference | Required | Object ID | Packaging, Website, Marketplace | Packaging input or packaging final reference. |
| Technical | Compliance Reference | Required | Object ID | Compliance, Listing, Website | Compliance record or binding reference. |
| Digital Assets | Hero Image | Required for digital channels | Asset ID | Website, Amazon, AI Factory | Primary product image. |
| Digital Assets | Gallery Images | Recommended | Asset ID list | Website, Amazon, Shopify | Product gallery images. |
| Digital Assets | Product Video | Recommended | Asset ID list | Website, Marketplace, AI Factory | Product video references. |
| Digital Assets | Downloads | Recommended | Document ID list | Website, Compliance | Downloadable files. |
| Digital Assets | COA | Required when applicable | Evidence ID / Document ID | Compliance, Supplier, Website downloads | Certificate of analysis reference. |
| Digital Assets | SDS | Required when applicable | Evidence ID / Document ID | Compliance, Website downloads | Safety data sheet reference. |
| Digital Assets | FAQ | Recommended | Structured Q&A | Website, Amazon, AI Factory | FAQ content. |
| Marketplace | Amazon | Required when Amazon applies | Structured object | Amazon, Operations | Amazon channel metadata. |
| Marketplace | Official Website | Required when website applies | Structured object | Website, Brand Center | Website channel metadata. |
| Marketplace | Walmart | Reserved | Structured object | Walmart future | Reserved Walmart metadata. |
| Marketplace | Shopify | Reserved | Structured object | Shopify future | Reserved Shopify metadata. |
| Marketplace | TikTok Shop | Reserved | Structured object | TikTok future | Reserved TikTok Shop metadata. |
| Packaging | Retail Name | Required | Text | Packaging, Website | Retail-facing product name. |
| Packaging | Label Name | Required | Text | Packaging | Label product name. |
| Packaging | Box Name | Recommended when box exists | Text | Packaging | Box or carton display name. |
| Packaging | UPC | Required unless exempt | Text / identifier | Packaging, Amazon, Walmart | UPC or GTIN identifier. |
| Packaging | FNSKU | Required for Amazon FBA | Text / identifier | Amazon FBA, Packaging | Amazon FBA label identifier. |
| Packaging | Transparency | Recommended | Boolean / text | Packaging, Website | Product visibility or transparency requirement. |
| Compliance | Claims | Required | Structured list | Compliance, Listing, Website | Approved and pending claims. |
| Compliance | Certifications | Recommended / required when applicable | Document ID list | Compliance, Website | Certification references. |
| Compliance | Warnings | Required when applicable | Structured list | Label, Website, Marketplace | Warnings and restrictions. |
| Compliance | Storage Condition | Required | Text | Spec, Packaging, Listing | Product storage statement. |
| Compliance | Shelf Life | Required for physical products | Text / evidence-bound value | Spec, Compliance, Listing | Shelf-life value or evidence-bound placeholder. |
| Lifecycle | Lifecycle | Required | Enum | Repository, Pipeline | Draft, Review, Approved, Released, Deprecated, Archived. |
| Lifecycle | Review Status | Required | Enum / text | Product Studio, Governance | Review state and owner. |
| Lifecycle | Release Status | Required | Enum / text | Release, Marketplace | Release readiness state. |

## Requirement Summary

### Required
Product ID, Product Family, Product Series, Product Version, Product Status, Internal Name, Display Name, Marketing Name, Short Description, Formula Reference when applicable, BOM Reference, Specification Reference, Packaging Reference, Compliance Reference, Claims, Storage Condition, Shelf Life, Lifecycle.

### Recommended
Legacy Product ID, SEO Name, Long Description, Tagline, Gallery Images, Product Video, Downloads, FAQ, Box Name when box exists, Transparency, Certifications when applicable.

### Reserved
Walmart, Shopify, TikTok Shop.

### Deprecated
Amazon SKU as product identity, Channel Readiness as lifecycle status, unstructured image path, unstructured COA note.

## Boundary
This file defines fields only and does not change repository architecture, object hierarchy, or system modules.
