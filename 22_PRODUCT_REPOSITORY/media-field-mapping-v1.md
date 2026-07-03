# Media Field Mapping V1

## Purpose
Map Media Metadata Standard V1 fields to systems and output surfaces.

## System Compatibility Matrix

| Field Group | Repository | Official Website | Amazon | A+ | Brand Center | Packaging | Product Library | Future AI Factory |
|---|---|---|---|---|---|---|---|---|
| Identity | Source | Required | Required | Required | Required | Required | Required | Required |
| Asset Information | Source | Required | Required | Required | Required | Required | Required | Required |
| Usage | Source | Required | Required | Required | Required | Required when packaging applies | Required | Required |
| Ownership | Source | Required | Required | Required | Required | Required | Required | Required |
| Reference | Source | Required | Required | Required | Required | Required | Required | Required |
| Marketplace | Source | Website readiness | Amazon readiness | A+ readiness | Channel context | Optional | Required when channel applies | Optional |
| Lifecycle | Source | Publication eligibility | Listing eligibility | A+ eligibility | Asset lifecycle | Print / artwork eligibility | Visibility | Generation / reuse eligibility |

## Field-to-System Mapping

| Standard Field | Repository | Official Website | Amazon | A+ | Brand Center | Packaging | Product Library | Future AI Factory |
|---|---|---|---|---|---|---|---|---|
| Media ID (Canonical) | Object key | Asset reference | Asset reference | Asset reference | Asset reference | Artwork reference | Media reference | Asset context |
| Product ID | Product link | PDP asset context | Listing asset context | A+ module context | Product asset context | Product artwork context | Product media context | Prompt context |
| Related Object ID | Object link | Optional context | Optional context | Module context | Cross-object reference | Packaging / label reference | Object reference | Generation context |
| Media Version | Version source | Publication version | Listing version | A+ content version | Asset version | Artwork version | Media version | Generation version |
| Status | Object state | Publication eligibility | Listing eligibility | A+ eligibility | Asset status | Print eligibility | Visibility | Reuse eligibility |
| Asset Type | Source | Image / video / doc type | Image / video type | A+ image type | Asset class | Artwork / print asset type | Asset class | Generation type |
| File Name | Reference | Optional | Optional | Optional | File reference | File reference | Optional | Optional |
| Display Name | Display source | Admin / alt context | Admin context | Module admin context | Asset display | Artwork display | Media display | Prompt label |
| Language | Locale source | Locale | Marketplace locale | A+ locale | Locale | Label / artwork locale | Locale | Localization context |
| Resolution | Source | Web quality gate | Image requirement | A+ requirement | Asset QA | Print / artwork requirement | Reference | Output quality target |
| Format | Source | Web format | Marketplace format | A+ format | Asset format | Print / artwork format | Reference | Output format target |
| File Size | Storage reference | Performance context | Upload context | Upload context | Asset management | Print vendor context | Optional | Optional |
| Hero Image | Usage source | Hero slot | Main image candidate | Optional | Hero asset type | Not print source unless approved | Hero reference | Visual prompt source |
| Gallery Image | Usage source | Gallery slot | Image carousel | Optional | Gallery asset type | Not print source unless approved | Gallery reference | Visual prompt source |
| A+ Image | Usage source | Optional | A+ content support | Primary usage | A+ asset type | Not print source unless approved | A+ reference | Layout prompt source |
| Packaging Artwork | Usage source | Optional display | Optional | Optional | Artwork asset type | Primary artwork reference | Packaging reference | Packaging prompt source |
| Website Asset | Usage source | Primary usage | Optional | Optional | Website asset type | Optional | Website reference | Website prompt source |
| Marketing Asset | Usage source | Campaign support | Ad / campaign support | Optional | Campaign asset type | Optional | Marketing reference | Campaign prompt source |
| Creator | Source | Credit / internal | Rights context | Rights context | Ownership source | Artwork owner | Reference | Generation source |
| Source | Source | Rights guardrail | Rights guardrail | Rights guardrail | Asset source | Artwork source | Reference | Generation source |
| Copyright Status | Rights source | Publication guardrail | Listing guardrail | A+ guardrail | Rights control | Print / usage guardrail | Visibility guardrail | Reuse guardrail |
| License | License source | Publication guardrail | Listing guardrail | A+ guardrail | License record | Print / usage guardrail | Reference | Reuse guardrail |
| Approval Status | Approval source | Publication gate | Listing gate | A+ gate | Asset approval | Print / artwork gate | Visibility gate | Reuse gate |
| Repository Path | Reference pointer | Asset retrieval reference | Upload reference | Upload reference | Asset location reference | Artwork location reference | Reference | Source context |
| Product Reference | Product pointer | PDP context | Listing context | A+ context | Product asset grouping | Product artwork context | Product context | Product prompt context |
| Packaging Reference | Packaging pointer | Packaging display support | Optional | Optional | Artwork grouping | Primary packaging reference | Packaging context | Packaging generation context |
| Compliance Reference | Compliance pointer | Claim / rights guardrail | Claim / image guardrail | A+ claim guardrail | Rights / claim reference | Label / claim guardrail | Compliance context | Guardrail context |
| Amazon Ready | Channel state | Optional | Primary readiness | A+ support | Channel readiness | Optional | Amazon visibility | Optional |
| Official Website Ready | Channel state | Primary readiness | Optional | Optional | Channel readiness | Optional | Website visibility | Optional |
| Walmart Ready | Reserved | Reserved | Not used | Not used | Reserved | Reserved | Reserved | Reserved |
| Shopify Ready | Reserved | Reserved | Not used | Not used | Reserved | Reserved | Reserved | Reserved |
| TikTok Ready | Reserved | Reserved | Not used | Not used | Reserved | Reserved | Reserved | Reserved |
| Lifecycle | Object state | Publication eligibility | Listing eligibility | A+ eligibility | Asset lifecycle | Print eligibility | Visibility | Reuse eligibility |

## Product and Media Relationship Rules
- Product -> Media is one-to-many. One Product may reference multiple Media records.
- Media -> Product may be many-to-many. One Media record may be referenced by multiple Products when approval, copyright, license, language, and usage scope allow it.
- Media may reference Product ID and Related Object ID together when the asset is tied to a specific product and a specific SKU, Packaging, Compliance, Listing, or Brand object.
- Media Version is independently controlled and must not be assumed to match Product Version, Packaging Version, Compliance Version, or Listing Version.

## Repository Decoupling Rule
Media and Repository are decoupled at the file-storage level.

Repository stores:
- Media ID
- Metadata
- Usage flags
- Ownership fields
- Approval state
- Reference pointers

Repository does not store:
- Raw images
- Raw videos
- Artwork source files
- Design source files
- Binary documents
- Generated media files

## Future Extension Reservation
The following fields are reserved for future technical integration and must not be treated as active systems in V1:
- CDN URL
- Object Storage Key
- DAM Asset ID
- AI Generation Job ID
- Prompt Reference ID
- Rights Expiration Date

These reserved fields support future CDN delivery, object storage, digital asset management, and AI material generation without changing Media Metadata Standard V1.

## Channel Readiness Rule
Media may be used by a channel only when:
- Media ID is valid.
- Media Version is controlled.
- Approval Status is approved for the channel.
- Copyright Status and License allow the channel use.
- Required Product Reference or Related Object ID exists.
- Compliance Reference exists when the asset includes claims, labels, warnings, or regulated content.
- Channel readiness field is approved or explicitly reserved.

## Deprecated Mapping

| Deprecated Field / Use | Replacement |
|---|---|
| Raw file stored inside Media metadata | Repository Path / Storage Reference |
| Free-text image path | Media ID + Repository Path |
| Unversioned media file | Media Version |
| Product-specific duplicate media without reuse rule | Media ID with multi-product reference rule |
| Unknown rights status | Copyright Status + License |
| Channel readiness as free text | Amazon Ready / Official Website Ready / reserved channel readiness fields |

## Acceptance Statement
Media Metadata Standard V1 can serve as a unified field standard for Repository, Official Website, Amazon, A+, Brand Center, Packaging, Product Library, and future AI Factory.

## Boundary
This mapping only aligns Media metadata fields. It does not modify AIOS Core, Platform, Governance, Repository architecture, or Media Object hierarchy.
