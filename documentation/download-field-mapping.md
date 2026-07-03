# Download Field Mapping

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0013  
Status: Active

## Purpose

Defines how Digital Asset & Download Center maps Digital Asset Library, Brand Repository, Product Repository, and Compliance Repository references into stable Mapping Results.

## Canonical Asset Object

| Canonical Object | Source | Purpose |
|---|---|---|
| `download.hero.v1` | Digital Asset Library | Download hero |
| `download.product-documents.v1` | Digital Asset Library + Product Repository | Product document list |
| `download.compliance-documents.v1` | Digital Asset Library + Compliance Repository | Compliance document list |
| `download.brand-assets.v1` | Digital Asset Library + Brand Repository | Brand asset list |
| `download.marketing-materials.v1` | Digital Asset Library + Product Repository | Marketing material list |
| `download.media-resources.v1` | Digital Asset Library | Media resources |
| `download.version-history.v1` | Digital Asset Library | Version history placeholder mapping |
| `download.faq.v1` | Product Repository | FAQ context |
| `download.cta.v1` | Digital Asset Library | CTA |

## Canonical Document Object

Document objects require `type`, `title`, and `href` from Digital Asset Library items. Version metadata is represented as a mapping placeholder until official version fields exist.

## Required Fields

| Mapping Result | Required Source Field |
|---|---|
| Hero | `downloads.title`, `downloads.description`, `media.label` |
| Product Documents | `downloads.items`, `productScope.contextLabel` |
| Compliance Documents | `downloads.items`, `compliance.items` |
| Brand Assets | `downloads.items`, `brand.title` |
| Marketing Materials | `downloads.items`, `productScope.contextLabel` |
| Media Resources | `downloads.items`, `media.label` |
| Version History | `downloads.items` |
| FAQ | `productScope.contextLabel` |
| CTA | `downloads.title` |

## Version Strategy

Version History must reference Digital Asset Library version fields when available. Until then, it displays mapped placeholder version rows from existing asset items.

## Update Strategy

If official asset, document, or version fields expand, update `config/download-content.mapping.mjs`. Components continue consuming Mapping Result only.
