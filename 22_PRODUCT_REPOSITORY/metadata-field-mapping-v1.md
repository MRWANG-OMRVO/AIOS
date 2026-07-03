# Metadata Field Mapping V1

## Purpose
Map Product Metadata Standard V1 fields to systems and output surfaces.

## System Compatibility Matrix

| Field Group | Repository | Official Website | Amazon | Packaging | Product Library | AI Factory Future |
|---|---|---|---|---|---|---|
| Identity | Source | Required | Required | Required | Required | Required |
| Commercial | Source | Required | Required | Required subset | Required | Required |
| Technical | Source | Display / hidden | Required for claims and specs | Required | Required | Required |
| Digital Assets | Source | Required | Required | Artwork and docs | Referenced | Required |
| Marketplace | Source | Website subset | Amazon subset | UPC/FNSKU subset | Referenced | Optional |
| Packaging | Source | Display subset | FNSKU/UPC subset | Required | Required | Optional |
| Compliance | Source | Required | Required | Required | Required | Required |
| Lifecycle | Source | Publication control | Listing control | Release control | Required | Required |

## Field-to-Surface Mapping

| Standard Field | Repository | Official Website | Amazon | Packaging | Product Library | AI Factory Future |
|---|---|---|---|---|---|---|
| Product ID | Object key | Hidden / admin | Hidden / admin | Internal reference | Required | Prompt context |
| Product Family | Catalog grouping | Collection / category | Browse node support | Optional | Required | Prompt context |
| Product Series | Portfolio grouping | Navigation / collection | Variation planning | Optional | Required | Prompt context |
| Product Version | Version control | Hidden | Hidden | Artwork/version control | Required | Context version |
| Product Status | Commercial state | Publish / hide | Publish / pause | Release control | Required | Eligibility |
| Internal Name | Internal source | Hidden | Hidden | Internal print brief | Required | Prompt context |
| Display Name | Standard name | PDP title | Listing title source | Retail display | Required | Prompt output |
| Marketing Name | Sales name | PDP / hero | Listing title / bullets | Label / box source | Required | Creative prompt |
| SEO Name | SEO source | SEO title / slug basis | Keyword source | Not used | Recommended | SEO prompt |
| Short Description | Summary | Product card / PDP top | Bullet source | Optional | Required | Copy prompt |
| Long Description | Full description | PDP body | A+ / description source | Optional | Recommended | Long copy prompt |
| Tagline | Brand line | Hero | A+ / creative | Label / box optional | Recommended | Creative prompt |
| Formula Reference | Technical source | Claim support | Claim support | Not printed unless required | Required | Technical context |
| BOM Reference | Technical source | Not displayed | Not displayed | Packaging dependency | Required | Operational context |
| Specification Reference | Technical source | Specs table | Product details | Net content / dimensions | Required | Spec context |
| Packaging Reference | Handoff source | Packaging details | Packaging details | Primary source | Required | Visual prompt context |
| Compliance Reference | Rule source | Claims / warnings | Claims / restrictions | Label compliance | Required | Claim guardrail |
| Hero Image | Asset source | Hero image | Main image | Not print source | Reference | Visual prompt source |
| Gallery Images | Asset source | Gallery | Image carousel | Not print source | Reference | Visual prompt source |
| Product Video | Asset source | Video block | Video slot | Not print source | Reference | Video prompt source |
| Downloads | Document source | Downloads | Optional docs | Optional | Reference | Document context |
| COA | Evidence source | Download if public | Compliance support | Not usually printed | Evidence | Evidence guardrail |
| SDS | Evidence source | Download if public | Compliance support | Not usually printed | Evidence | Evidence guardrail |
| FAQ | Content source | FAQ block | Q&A source | Not used | Recommended | Support prompt |
| Amazon | Channel object | Not used | Primary channel metadata | FNSKU / barcode source | Reference | Channel context |
| Official Website | Channel object | Primary website metadata | Not used | Optional QR/URL | Reference | Channel context |
| Walmart | Reserved | Reserved | Not used | UPC support | Reserved | Future context |
| Shopify | Reserved | Website commerce future | Not used | Optional | Reserved | Future context |
| TikTok Shop | Reserved | Not used | Not used | Optional | Reserved | Future context |
| Retail Name | Packaging source | Product display | Product display | Label / box | Required | Creative prompt |
| Label Name | Packaging source | Not usually used | Not usually used | Label primary name | Required | Packaging prompt |
| Box Name | Packaging source | Optional | Optional | Box/carton name | Recommended | Packaging prompt |
| UPC | Identifier source | Optional | Required unless exempt | Barcode | Conditional | Identifier context |
| FNSKU | Identifier source | Optional | Required for FBA | FNSKU label | Conditional | Identifier context |
| Transparency | Packaging source | Product detail | Image guidance | Packaging structure | Recommended | Visual prompt |
| Claims | Compliance source | PDP claims | Listing claims | Label claims | Required | Claim guardrail |
| Certifications | Evidence source | Badges / downloads | Compliance support | Optional marks | Recommended | Evidence context |
| Warnings | Compliance source | PDP / FAQ | Listing / compliance | Label warning | Conditional | Guardrail |
| Storage Condition | Spec source | PDP specs | Product details | Label statement | Required | Guardrail |
| Shelf Life | Evidence source | PDP specs | Product details | Label if needed | Required | Guardrail |
| Lifecycle | Object state | Publication eligibility | Listing eligibility | Release eligibility | Required | Eligibility |

## Reserved Channel Mapping

| Reserved Channel | Required Future Fields |
|---|---|
| Walmart | Walmart SKU, item ID, GTIN, category, content package, channel status |
| Shopify | Shopify handle, product type, collection, media set, SEO fields, channel status |
| TikTok Shop | TikTok SKU, category, content package, compliance flags, channel status |

## Deprecated Mapping

| Deprecated Field / Use | Replacement |
|---|---|
| Amazon SKU used as Product ID | Product ID + Internal SKU + Marketplace.Amazon.Seller SKU |
| Channel Readiness used as lifecycle | Lifecycle + Product Status + Channel Status |
| Free-text image reference | Hero Image / Gallery Images asset IDs |
| Free-text COA note | COA evidence/document ID |

## Acceptance Statement
Product Metadata Standard V1 can serve as a unified field standard for Repository, Official Website, Amazon, Packaging, Product Library, and future AI Factory use.

## Boundary
This mapping only aligns metadata fields. It does not modify AIOS Core, Platform, Governance, Repository architecture, or Product Object hierarchy.
