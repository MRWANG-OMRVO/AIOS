# Products Field Mapping

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0009  
Status: Active

## Purpose

Defines how Product Repository and Product Library fields become stable Product Center Mapping Result fields.

## Canonical Product Object

| Canonical Object | Source | Purpose |
|---|---|---|
| `products.hero.v1` | Product Repository | Product Center hero heading and action |
| `products.categories.v1` | Product Library | Category navigation derived from mapped product cards |
| `products.featured-products.v1` | Product Repository + Product Library | Featured product block |
| `products.grid.v1` | Product Library | Product Grid card data |
| `products.filters.v1` | Product Repository | Reserved filter placeholder |
| `products.comparison.v1` | Product Repository | Reserved comparison placeholder |
| `products.faq-preview.v1` | Product Repository | Product FAQ preview context |
| `products.cta.v1` | Product Repository | Product CTA |

## Field Mapping

| Mapping Result Field | Source | Required |
|---|---|---|
| `hero.eyebrow` | Product Repository `eyebrow` | Yes |
| `hero.title` | Product Repository `title` | Yes |
| `categories.items[]` | Product Library `category` | Yes |
| `featuredProducts.meta` | Product Repository meta fields | Yes |
| `featuredProducts.items[]` | Product Library product card fields | Yes |
| `productGrid.items[]` | Product Library product card fields | Yes |
| `faq.items[]` | Product Repository context field | Yes |
| `cta.action` | Product Repository action field | Optional |

## Update Strategy

If Product Repository or Product Library fields change, update `config/products-content.mapping.mjs`. Components must not change unless the page structure changes.
