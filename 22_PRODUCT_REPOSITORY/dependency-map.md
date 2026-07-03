# Dependency Map

## Purpose
Define Product Repository dependency map.

## Dependency Summary
Repository objects depend on one another through explicit Object IDs and version references.

Final dependency routing follows:

```text
Product
-> SKU
-> Formula Revision
-> BOM
-> Raw Material
-> Supplier
-> Packaging
-> Compliance
-> Media
-> Release
```

## Object Dependency Map

| Object | Depends On | Used By |
|---|---|---|
| Product | Business request, positioning, Product Family | SKU, Packaging, Compliance, Media, Release |
| SKU | Product, Variant | Formula Revision, BOM, Specification, Packaging, Compliance, Media, Release |
| Variant | Product, SKU | SKU |
| Formula Revision | Product, SKU when applicable, Raw Material, Compliance, Lab Test | BOM, Specification, Compliance, Release |
| Raw Material | Supplier reference, Compliance, Lab Test, Certification | Formula Revision, BOM |
| Supplier | Certification, qualification evidence, Material Scope | Raw Material, Packaging Material, Cost Structure |
| BOM | SKU, Formula Revision, Raw Material, Packaging Material, Specification | Cost Structure, Release |
| Specification | Product, SKU, Formula Revision, BOM, Compliance | Packaging, Compliance, Release |
| Packaging | Product, SKU, Packaging Supplier through material or service scope, Artwork reference, Compliance | Media, Release |
| Compliance | Product, SKU when applicable, Formula Revision, Raw Material, Packaging, market requirement, evidence reference | Formula Revision, Specification, Packaging, Media, Release |
| Media | Product, Related Object ID, Packaging, Compliance, Repository Path reference | Official Website, Amazon, A+, Brand Center, Packaging, Product Library, Release |
| Lab Test | Formula Revision, Raw Material, Specification | Formula Revision, Compliance |
| Certification | Supplier, Raw Material, Compliance | Supplier, Raw Material, Compliance |
| Cost Structure | BOM, Raw Material, Supplier through material reference, Packaging Material | Product, SKU, Release |
| Version | Any object change | All versioned objects |
| Release | Product, SKU, Formula Revision, BOM, Specification, Packaging, Compliance, Media, Version | Historical release traceability |

## BOM Supplier Dependency Rule
BOM must not directly depend on Supplier.

Correct dependency:
```text
BOM -> Raw Material -> Supplier
```

Packaging supplier dependency:
```text
BOM -> Packaging Material -> Supplier
```

Supplier may be used by cost and procurement models only through material, packaging material, or service scope references.

## Release Dependency
Release requires approved versions of:
- Product
- SKU
- Formula Revision
- BOM
- Specification
- Packaging
- Compliance where applicable
- Media where applicable
- Version

## Dependency Rules
- Dependencies must reference Object IDs.
- Dependencies must reference versions where release readiness is involved.
- Missing dependencies block release.
- Dependency changes trigger review and version impact analysis.
- BOM direct Supplier dependency is prohibited.
- Supplier dependency must be resolved through Raw Material, Packaging Material, or Service Scope.
- Media dependencies must use Media ID and reference pointers, not embedded files.
- Archived dependencies are read-only and cannot support new release unless explicitly historical.

## Version
V1.1 Final Alignment Patch
