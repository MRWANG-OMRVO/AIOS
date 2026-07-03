# Product Detail Field Mapping

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0010  
Status: Active

## Purpose

Defines how Product Detail maps Product Repository, Product Library, Digital Asset Library, and Compliance references into a stable Product Detail Mapping Result.

## Canonical Product Object

| Canonical Object | Source | Purpose |
|---|---|---|
| `product-detail.hero.v1` | Product Library | Product hero display |
| `product-detail.gallery.v1` | Product Library + Digital Asset Library | Product gallery |
| `product-detail.overview.v1` | Product Library | Product overview |
| `product-detail.specifications.v1` | Product Library | Specification display from available mapped fields |
| `product-detail.ingredients-materials.v1` | Product Library | Ingredients / materials adaptive placeholder |
| `product-detail.features-benefits.v1` | Product Library | Features and benefits |
| `product-detail.compliance.v1` | Compliance Reference | Compliance and certifications |
| `product-detail.downloads.v1` | Digital Asset Library | Download assets |
| `product-detail.related-products.v1` | Product Library | Related product cards |
| `product-detail.faq.v1` | Product Repository | FAQ context |
| `product-detail.cta.v1` | Product Repository | CTA |

## Canonical Product Version

Product Detail V1 uses `canonicalProductVersion: v1` in `config/product-detail-content.mapping.mjs`.

## Field Mapping

| Mapping Result Field | Source | Required |
|---|---|---|
| `hero.title` | Product Library `title` | Yes |
| `hero.description` | Product Library `description` | Yes |
| `gallery.items[]` | Digital Asset Library + Product Library media label | Yes |
| `overview.description` | Product Library `description` | Yes |
| `specifications.items[]` | Product Library `title`, `category` | Yes |
| `ingredients.referenceLabel` | Product Library `title` | Yes |
| `features.items[]` | Product Library `description` | Yes |
| `compliance.items[]` | Compliance Reference `items[]` | Yes |
| `downloads.items[]` | Digital Asset Library `items[]` | Yes |
| `relatedProducts.items[]` | Product Library related product card fields | Yes |

## Update Strategy

If official Product Repository / Library fields expand, update `config/product-detail-content.mapping.mjs`. Product Detail components should continue consuming Mapping Result only.
