# Coding Convention

## Purpose

Define future coding rules for Official Website development.

This document defines conventions only. It does not write business code or implement the website.

## Naming Convention

| Item | Naming Rule | Example |
|---|---|---|
| Component Naming | Use PascalCase for component names. | `ProductCard`, `HeroBanner`, `FAQAccordion`. |
| Page Naming | Use clear page names based on Page Catalog. | `ProductDetailPage`, `BlogDetailPage`. |
| Asset Naming | Use lowercase kebab-case with source or purpose context. | `product-main-image`, `brand-logo-dark`. |
| File Naming | Use kebab-case for files unless framework conventions require otherwise. | `product-card`, `blog-detail-page`. |
| Repository Reference Naming | Use source-prefixed reference names. | `productRepositoryRef`, `brandLibraryRef`, `digitalAssetRef`. |
| Utility Naming | Use verb or purpose-based names. | `formatProductReference`, `buildSeoMetadata`. |

## Component Convention

Components must:

1. Be reusable where possible.
2. Match Component Catalog responsibility.
3. Accept referenced content as input.
4. Render display output only.
5. Avoid business data ownership.
6. Avoid direct database access.
7. Avoid hidden side effects.
8. Follow Design System V1 rules.

## Component Split Rule

Split a component when:

1. It has a distinct responsibility from the Component Catalog.
2. It is reused across multiple templates.
3. It mixes product, brand, support, media, or navigation concerns.
4. It becomes difficult to test or document.

Do not split components only to create decorative fragments without architectural purpose.

## Page Convention

Pages must:

1. Follow Page Template Catalog.
2. Use approved components.
3. Use Repository / Library references.
4. Follow Routing Architecture.
5. Support SEO rules where applicable.
6. Follow accessibility rules.
7. Avoid copied product, brand, asset, or support data.

## Repository Reference Convention

Repository and Library references must:

1. Identify source type.
2. Preserve source ownership.
3. Avoid copying source records into website code.
4. Keep product, brand, asset, support, compliance, legal, and article truth outside website implementation.

Approved reference source names:

1. `Product Repository`.
2. `Brand Repository`.
3. `Digital Asset Repository`.
4. `Product Library`.
5. `Brand Library`.
6. `Digital Asset Library`.

## Asset Convention

Assets must:

1. Reference Digital Asset Repository or Digital Asset Library when they are official media, documents, downloads, certificates, or brand assets.
2. Use lowercase kebab-case names when implementation-local naming is required.
3. Include source or purpose context in the name.
4. Preserve source version traceability.
5. Avoid copied media resources outside approved Digital Asset references.

Implementation-local placeholders may be used only for development and must not be treated as official assets.

## Duplicate Code Rule

Do not duplicate component logic across pages.

Do not duplicate SEO metadata rules across page implementations when shared utilities can express the same rule.

Do not duplicate Repository or Library data as hardcoded page content.

## SEO Convention

SEO implementation must follow SEO Rendering Strategy.

Each indexable page should define:

1. Page title.
2. Description.
3. Canonical route concept.
4. Heading structure.
5. Internal links.
6. Image alt text where images appear.
7. Source reference traceability.

## Version Convention

Implementation changes should reference:

1. Development Specification version.
2. Template version.
3. Component version.
4. Design System version.
5. Source Repository or Library reference version when applicable.

Version notes must distinguish:

1. Architecture version.
2. Component version.
3. Template version.
4. Design System version.
5. Source reference version.
6. Implementation release version, when a future implementation task approves releases.

## Boundary

Coding Convention does not select a programming language, framework, build tool, package manager, deployment method, or automation process.

It does not add Layer, Framework, Engine, Workflow, Capability, Automation, or Agent.
