# Media Field Definition V1

## Purpose
Define official Media Object field definitions, data type guidance, requirement level, and primary users.

## Field Definition Table

| Group | Field | Requirement | Type | Primary Users | Definition |
|---|---|---|---|---|---|
| Identity | Media ID (Canonical) | Required | Text / ID | Repository, Product Library, Brand Center | Canonical Media Object identifier. |
| Identity | Product ID | Required when product-related | Object ID | Product Library, Website, Amazon | Product reference. |
| Identity | Related Object ID | Recommended / required when object-specific | Object ID / list | Packaging, Compliance, Listing, Product Library | Related object reference. |
| Identity | Media Version | Required | Version | Repository, Brand Center, AI Factory | Independent media version. |
| Identity | Status | Required | Enum | Repository, Brand Center, Website | Media status. |
| Asset Information | Asset Type | Required | Enum | Repository, Website, Amazon, Packaging | Asset type or media class. |
| Asset Information | File Name | Recommended / required when file reference exists | Text | Brand Center, Packaging, Website | External file name reference. |
| Asset Information | Display Name | Required | Text | Product Library, Brand Center, Website | Human-readable media name. |
| Asset Information | Language | Recommended / required when text appears | Locale | Website, Amazon, Packaging | Language or locale. |
| Asset Information | Resolution | Required for visual media | Text / numeric dimensions | Website, Amazon, A+, Packaging | Pixel or print resolution. |
| Asset Information | Format | Required | Enum | Website, Amazon, Packaging, Brand Center | File format or source-reference type. |
| Asset Information | File Size | Recommended | Number + unit | Brand Center, future storage systems | File size from storage location. |
| Usage | Hero Image | Required when hero asset | Boolean / usage tag | Website, Amazon, AI Factory | Hero image usage. |
| Usage | Gallery Image | Recommended / required when gallery asset | Boolean / usage tag | Website, Amazon, Product Library | Gallery image usage. |
| Usage | A+ Image | Recommended / required for Amazon A+ | Boolean / usage tag | Amazon, Brand Center | Amazon A+ asset usage. |
| Usage | Packaging Artwork | Required when packaging-related | Boolean / usage tag | Packaging, Brand Center | Packaging artwork usage. |
| Usage | Website Asset | Required when website-facing | Boolean / usage tag | Official Website, Brand Center | Website asset usage. |
| Usage | Marketing Asset | Recommended | Boolean / usage tag | Brand Center, Marketing | Campaign or marketing usage. |
| Ownership | Creator | Required | Text / owner ID | Brand Center, Product Library | Creator, studio, supplier, or generation source. |
| Ownership | Source | Required | Enum / text | Brand Center, Compliance | Asset source. |
| Ownership | Copyright Status | Required | Enum | Brand Center, Legal, Website | Rights and copyright status. |
| Ownership | License | Required when licensed or external | Text / document ID | Brand Center, Legal | License or permission reference. |
| Ownership | Approval Status | Required | Enum | Brand Center, Website, Amazon | Review and approval state. |
| Reference | Repository Path | Reference only | Path / URI / storage pointer | Repository, Brand Center | Storage pointer, not file storage. |
| Reference | Product Reference | Required when product-related | Object ID | Product Library, Website | Product reference. |
| Reference | Packaging Reference | Required when packaging-related | Object ID / version | Packaging, Brand Center | Packaging or artwork reference. |
| Reference | Compliance Reference | Required when claim, label, or marketplace compliance applies | Object ID / evidence ID | Compliance, Website, Amazon | Compliance approval reference. |
| Marketplace | Amazon Ready | Required when Amazon applies | Status / checklist | Amazon, Product Library | Amazon media readiness status. |
| Marketplace | Official Website Ready | Required when website applies | Status / checklist | Official Website, Brand Center | Website media readiness status. |
| Marketplace | Walmart Ready | Reserved | Status / checklist | Future Walmart | Reserved Walmart media readiness. |
| Marketplace | Shopify Ready | Reserved | Status / checklist | Future Shopify | Reserved Shopify media readiness. |
| Marketplace | TikTok Ready | Reserved | Status / checklist | Future TikTok | Reserved TikTok media readiness. |
| Lifecycle | Lifecycle | Required | Enum | Repository, Brand Center | Draft, Review, Approved, Released, Deprecated, Archived. |
| Lifecycle | Review Status | Required | Enum / text | Brand Center, Product Library | Media review status and owner. |
| Lifecycle | Release Date | Recommended when released | Date | Product Library, Website | Media release date. |
| Lifecycle | Deprecation Date | Recommended when deprecated | Date | Repository, Brand Center | Date media version was deprecated. |

## Requirement Summary

### Required
Media ID (Canonical), Media Version, Status, Asset Type, Display Name, Format, Creator, Source, Copyright Status, Approval Status, Lifecycle, Review Status.

### Required When Applicable
Product ID, Related Object ID, File Name, Language, Resolution, Hero Image, Gallery Image, A+ Image, Packaging Artwork, Website Asset, License, Product Reference, Packaging Reference, Compliance Reference, Amazon Ready, Official Website Ready.

### Recommended
File Size, Marketing Asset, Release Date, Deprecation Date.

### Reserved
CDN URL, Object Storage Key, DAM Asset ID, AI Generation Job ID, Prompt Reference ID, Rights Expiration Date, Walmart Ready, Shopify Ready, TikTok Ready.

### Deprecated
Raw file stored inside Media metadata, free-text image path, unversioned media file, product-specific duplicate media without reuse rule, unknown rights status, channel readiness as free text.

## Boundary
This file defines Media fields only and does not change Repository architecture, Media Object hierarchy, or system modules.
