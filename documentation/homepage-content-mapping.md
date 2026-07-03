# Homepage Content Mapping

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0005  
Status: Active

## Purpose

Homepage Content Mapping defines the canonical relationship between homepage sections and AIOS Repository / Library objects.

The homepage remains Reference Only. It does not maintain brand data, product data, compliance data, media assets, or download assets.

## Mapping Rule

- Component consumes Mapping Result only.
- Page assembles mapped section results only.
- Repository Adapter resolves Repository Reference and applies field mapping.
- Repository / Library field changes must be handled in `config/homepage-content.mapping.mjs`.
- Components must not read Repository, Library, Markdown, JSON, or filesystem data directly.

## Section Mapping

| Section | Canonical ID | Repository Object | Library Object | Status |
|---|---|---|---|---|
| Header | `homepage.header.v1` | Brand Repository reference allowed | Brand Library `brand.homepage.identity` | Active |
| Hero | `homepage.hero.v1` | None | Brand Library `brand.homepage.hero`; Digital Asset Library `asset.homepage.hero.visual` | Active |
| Brand | `homepage.brand.v1` | None | Brand Library `brand.homepage.introduction` | Active |
| Featured Products | `homepage.featured-products.v1` | Product Repository `product.homepage.featured.meta` | Product Library product card references | Active |
| Technology | `homepage.technology.v1` | Brand Repository `brand.homepage.technology` | None | Active |
| Compliance | `homepage.compliance.v1` | Product Repository `product.homepage.compliance.scope`; Compliance Metadata `compliance.homepage.summary` | None | Active |
| Download Preview | `homepage.download-preview.v1` | None | Digital Asset Library `asset.homepage.downloads` | Active |
| Footer | `homepage.footer.v1` | Brand Repository reference allowed | Brand Library `brand.homepage.identity` | Active |
| Announcement Bar | Reserved | None | None | Reserved |
| Newsletter | Reserved | None | None | Reserved |
| Blog Preview | Reserved | None | None | Reserved |
| FAQ Preview | Reserved | None | None | Reserved |

## Update Strategy

1. Repository object changes are reflected by updating the Mapping file.
2. Component props remain stable unless homepage UI requirements change.
3. Production Repository / Library adapters can replace source objects without changing components.
4. Reserved sections remain excluded from canonical mapping until activated by a future implementation task.

## Reference Rule

All mapped content must use Repository Reference objects. No homepage section may copy official business data into page code or component code.
