# Global Website Layout Reference

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0006  
Status: Active

## Purpose

Global Website Layout defines the shared layout wrapper for all official website pages.

This task does not change page structure, business logic, AIOS architecture, Repository, Library, Website Architecture, Design System, or Development Specification.

## Layout Contract

All pages follow this structure:

`SEO Meta Container -> Theme Container -> Global Header -> Page Container -> Content Container -> Page Content -> Global Footer`

## Files

| File | Responsibility |
|---|---|
| `layouts/global-layout.mjs` | Renders the complete HTML document and global page shell |
| `layouts/global-header.mjs` | Renders shared header from global layout data |
| `layouts/global-footer.mjs` | Renders shared footer from global layout data |
| `layouts/layout-provider.mjs` | Resolves global layout references and passes layout data to Global Layout |
| `layouts/theme-provider.mjs` | Centralizes theme container attributes |
| `layouts/meta-provider.mjs` | Centralizes SEO meta container output |
| `layouts/base-layout.mjs` | Compatibility entry that delegates to Global Layout |

## Boundary

Pages may render page-specific content only. Header, Footer, Theme, and Meta are managed by Global Layout.

Components do not read Repository / Library data directly. Global Header and Global Footer receive already resolved layout data from `layout-provider.mjs`.

## Reuse Rule

Future pages such as About, Products, Downloads, Help Center, Blog, and Contact must render their page content through the same Global Layout entry.

## Update Strategy

- Header or Footer data source changes are handled in `layout-provider.mjs`.
- Theme changes are handled in `theme-provider.mjs`.
- Meta changes are handled in `meta-provider.mjs`.
- Page content changes remain inside page files and page components.
