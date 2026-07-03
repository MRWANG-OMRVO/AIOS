# Product Detail Reference Contract

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0010  
Status: Active

## Purpose

Defines Product Detail reference rules.

## Contract

Product Detail content follows:

`Product Route ID -> Product Detail Mapping -> Repository Adapter -> Mapping Result -> Component`

## Source Rule

| Source | Use |
|---|---|
| Product Repository | Product scope, FAQ context, CTA |
| Product Library | Product hero, overview, grid card, related products |
| Digital Asset Library | Gallery and downloads |
| Compliance Reference | Compliance and certification section |

## Component Boundary

Product Detail components may render Mapping Result fields only. They may not import Repository Adapter, Repository Reference helpers, read JSON, or know canonical object IDs.

## Page Boundary

`product-detail.page.mjs` may parse the dynamic route ID and request mapped content. It must not read Repository files or hard-code product fields.

## Reference Rule

No Product Detail section may copy Product Repository, Product Library, Digital Asset Library, or Compliance data into component code.

## Update Strategy

Repository field or object ID changes are isolated in `config/product-detail-content.mapping.mjs`.
