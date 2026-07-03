# Media Metadata Standard V1

## Purpose
Media Metadata Standard V1 is the official field standard for Media Object metadata.

It allows Repository, Official Website, Amazon, A+, Brand Center, Packaging, Product Library, and future AI Factory systems to reference one shared media metadata definition.

## Scope
This standard defines Media Object fields only.

It does not modify Repository architecture, Media Object hierarchy, AIOS Core, Platform, Governance, Layer, Framework, or Engine.

Media metadata manages asset identity, usage, ownership, approval, references, marketplace readiness, and lifecycle status. Media Object stores metadata and reference relationships only. It does not directly store image, video, artwork, document, or source files.

## Field Requirement Types
| Type | Meaning |
|---|---|
| Required | Must exist for an approved media record. |
| Recommended | Strongly recommended for channel readiness, rights control, or reuse. |
| Reserved | Reserved for future CDN, object storage, DAM, marketplace, or AI Factory use. |
| Deprecated | Should not be used for new media records. |

## 1. Identity

| Field | Requirement | Description |
|---|---|---|
| Media ID (Canonical) | Required | Canonical Media Object identifier. |
| Product ID | Required when media is product-related | Product reference. |
| Related Object ID | Recommended / required when media is tied to another object | Related SKU, Packaging, Compliance, Formula, Listing, or Brand object reference. |
| Media Version | Required | Independent media version. |
| Status | Required | Media record status. |

## 2. Asset Information

| Field | Requirement | Description |
|---|---|---|
| Asset Type | Required | Image, video, artwork, document, render, source reference, or other controlled asset type. |
| File Name | Recommended / required when file reference exists | File name or external file name reference. |
| Display Name | Required | Human-readable media name. |
| Language | Recommended / required when text appears | Language or locale of the media. |
| Resolution | Required for visual media | Pixel resolution, video resolution, or print resolution where applicable. |
| Format | Required | File format such as JPG, PNG, WEBP, MP4, PDF, AI, PSD, or source-reference type. |
| File Size | Recommended | File size when available from the storage location. |

## 3. Usage

| Field | Requirement | Description |
|---|---|---|
| Hero Image | Required when media is a hero image | Main product or campaign hero image usage flag. |
| Gallery Image | Recommended / required for gallery assets | Product gallery usage flag. |
| A+ Image | Recommended / required for Amazon A+ assets | Amazon A+ content usage flag. |
| Packaging Artwork | Required when media supports packaging or print | Packaging artwork usage flag or reference. |
| Website Asset | Required when media is website-facing | Official Website usage flag. |
| Marketing Asset | Recommended | General brand, ad, social, or campaign usage flag. |

## 4. Ownership

| Field | Requirement | Description |
|---|---|---|
| Creator | Required | Creator, designer, studio, supplier, AI generation source, or responsible owner. |
| Source | Required | Internal, supplier, agency, generated, licensed, marketplace, or other source. |
| Copyright Status | Required | Copyright or rights status. |
| License | Required when licensed or externally sourced | License reference, license terms, or usage permission reference. |
| Approval Status | Required | Review and approval state for use. |

## 5. Reference

| Field | Requirement | Description |
|---|---|---|
| Repository Path | Reference only | Repository path, asset path, URI, or storage pointer; not a stored file. |
| Product Reference | Required when product-related | Product metadata reference. |
| Packaging Reference | Required when packaging-related | Packaging object, packaging version, or artwork reference. |
| Compliance Reference | Required when claim, label, or marketplace compliance applies | Compliance object or evidence approval reference. |

Media Object only stores reference relationships and metadata. It must not directly store media files.

## 6. Marketplace

| Field | Requirement | Description |
|---|---|---|
| Amazon Ready | Required when Amazon applies | Amazon image, video, A+, or content readiness status. |
| Official Website Ready | Required when website applies | Website image, video, document, or content readiness status. |
| Walmart Ready | Reserved | Reserved for Walmart media readiness. |
| Shopify Ready | Reserved | Reserved for Shopify media readiness. |
| TikTok Ready | Reserved | Reserved for TikTok media readiness. |

## 7. Lifecycle

| Field | Requirement | Description |
|---|---|---|
| Draft | Required state | Media record is being prepared. |
| Review | Required state | Media record is under review. |
| Approved | Required state | Media record is approved for controlled use. |
| Released | Required state | Media record is released for approved channels. |
| Deprecated | Required state | Media version is no longer used for new release. |
| Archived | Required state | Media record retained for traceability. |

## Version and Relationship Rules
- Media Version is managed independently from Product Version, SKU Version, Packaging Version, Compliance Version, and Listing Version.
- One Product may reference multiple Media records.
- One Media record may be referenced by multiple Products when rights, claims, language, and usage scope permit it.
- One Media record may reference multiple usage surfaces, such as Website, Amazon, A+, Brand Center, Packaging, or Product Library.
- Media must reference Product ID or Related Object ID when used in product, packaging, listing, compliance, or brand outputs.

## File Decoupling Rule
- Media Object stores metadata and references only.
- Media Object must not store image, video, artwork, document, source, or binary files directly.
- Repository Path is a pointer or reference, not file storage.
- CDN URL, Object Storage Key, DAM Asset ID, and AI Generation Job ID are reserved for future expansion.

## Reserved Fields

| Field | Purpose |
|---|---|
| CDN URL | Future CDN delivery reference. |
| Object Storage Key | Future object storage reference. |
| DAM Asset ID | Future digital asset management reference. |
| AI Generation Job ID | Future AI Factory media generation reference. |
| Prompt Reference ID | Future AI prompt or generation context reference. |
| Rights Expiration Date | Future rights renewal and usage control. |
| Walmart Ready | Future Walmart media readiness. |
| Shopify Ready | Future Shopify media readiness. |
| TikTok Ready | Future TikTok media readiness. |

## Deprecated Fields

| Field / Use | Replacement | Reason |
|---|---|---|
| Raw file stored inside Media metadata | Repository Path / Storage Reference | Media files must be separately stored and referenced. |
| Free-text image path | Media ID + Repository Path | Digital assets require stable IDs and traceable references. |
| Unversioned media file | Media Version | Media updates must be traceable. |
| Product-specific duplicate media without reuse rule | Media ID with multi-product reference rule | Reusable media should not be duplicated unnecessarily. |
| Unknown rights status | Copyright Status + License | Channel publication requires rights control. |
| Channel readiness as free text | Amazon Ready / Official Website Ready / reserved channel readiness fields | Channel use needs controlled readiness states. |

## Acceptance Coverage
This standard supports:
- Repository
- Official Website
- Amazon
- A+
- Brand Center
- Packaging
- Product Library
- Future AI Factory

## Boundary
This file establishes Media Metadata Standard V1 only. It does not modify Repository architecture or Media Object hierarchy.
