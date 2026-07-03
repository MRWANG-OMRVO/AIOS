# Homepage Field Mapping

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0005  
Status: Active

## Purpose

This document defines how AIOS Repository / Library fields are transformed into stable Homepage Mapping Result fields.

## Header

Canonical ID: `homepage.header.v1`

| Mapping Result Field | Source | Required |
|---|---|---|
| `displayName` | Brand Library `displayName` | Yes |
| `homeLabel` | Brand Library `homeLabel` | Yes |
| `navigation[]` | Brand Library `navigation[]` | Yes |

## Hero

Canonical ID: `homepage.hero.v1`

| Mapping Result Field | Source | Required |
|---|---|---|
| `content.eyebrow` | Brand Library `eyebrow` | Yes |
| `content.title` | Brand Library `title` | Yes |
| `content.description` | Brand Library `description` | Yes |
| `content.primaryAction` | Brand Library `primaryAction` | Optional |
| `content.secondaryAction` | Brand Library `secondaryAction` | Optional |
| `asset.label` | Digital Asset Library `label` | Yes |
| `asset.alt` | Digital Asset Library `alt` | Yes |

## Brand

Canonical ID: `homepage.brand.v1`

| Mapping Result Field | Source | Required |
|---|---|---|
| `eyebrow` | Brand Library `eyebrow` | Yes |
| `title` | Brand Library `title` | Yes |
| `description` | Brand Library `description` | Yes |
| `metrics[]` | Brand Library `metrics[]` | Yes |

## Featured Products

Canonical ID: `homepage.featured-products.v1`

| Mapping Result Field | Source | Required |
|---|---|---|
| `meta.eyebrow` | Product Repository `eyebrow` | Yes |
| `meta.title` | Product Repository `title` | Yes |
| `meta.action` | Product Repository `action` | Optional |
| `items[].category` | Product Library `category` | Yes |
| `items[].title` | Product Library `title` | Yes |
| `items[].description` | Product Library `description` | Yes |
| `items[].mediaLabel` | Product Library `mediaLabel` | Optional |

## Technology

Canonical ID: `homepage.technology.v1`

| Mapping Result Field | Source | Required |
|---|---|---|
| `eyebrow` | Brand Repository `eyebrow` | Yes |
| `title` | Brand Repository `title` | Yes |
| `description` | Brand Repository `description` | Yes |
| `mediaLabel` | Brand Repository `mediaLabel` | Optional |
| `features[]` | Brand Repository `features[]` | Yes |

## Compliance

Canonical ID: `homepage.compliance.v1`

| Mapping Result Field | Source | Required |
|---|---|---|
| `eyebrow` | Compliance Metadata `eyebrow` | Yes |
| `title` | Compliance Metadata `title` | Yes |
| `action` | Compliance Metadata `action` | Optional |
| `productScope.contextLabel` | Product Repository `contextLabel` | Yes |
| `items[]` | Compliance Metadata `items[]` | Yes |

## Download Preview

Canonical ID: `homepage.download-preview.v1`

| Mapping Result Field | Source | Required |
|---|---|---|
| `eyebrow` | Digital Asset Library `eyebrow` | Yes |
| `title` | Digital Asset Library `title` | Yes |
| `description` | Digital Asset Library `description` | Yes |
| `items[]` | Digital Asset Library `items[]` | Yes |

## Footer

Canonical ID: `homepage.footer.v1`

| Mapping Result Field | Source | Required |
|---|---|---|
| `displayName` | Brand Library `displayName` | Yes |
| `footerSummary` | Brand Library `footerSummary` | Yes |
| `footerLinks[]` | Brand Library `footerLinks[]` | Yes |
| `copyright` | Brand Library `copyright` | Yes |
