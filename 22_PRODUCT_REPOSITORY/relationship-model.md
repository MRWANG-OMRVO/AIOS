# Relationship Model

## Purpose
Define Product Repository object relationships.

## Object Relationship Graph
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

## Relationship Types
- One-to-One
- One-to-Many
- Many-to-One
- Many-to-Many

## Relationship Rules

| Source Object | Target Object | Relationship Type | Rule |
|---|---|---|---|
| Product | SKU | One-to-Many | One Product may have many SKUs. Each SKU references one Product. |
| Product | Variant | One-to-Many | One Product may define many Variants. |
| SKU | Variant | Many-to-Many | One SKU may use multiple Variants. One Variant may apply to multiple SKUs. |
| SKU | Formula Revision | Many-to-One or One-to-One | Multiple SKUs may share one Formula Revision, or a SKU may have a dedicated Formula Revision. |
| Formula Revision | Raw Material | Many-to-Many | One Formula Revision uses many Raw Materials. One Raw Material may be used by many Formula Revisions. |
| Raw Material | Supplier | Many-to-Many | One Raw Material may have many Suppliers. One Supplier may provide many Raw Materials. |
| SKU | BOM | One-to-Many | One SKU may have multiple BOM versions. |
| BOM | Raw Material | Many-to-Many | One BOM may use many Raw Materials. One Raw Material may appear in many BOMs. |
| BOM | Specification | Many-to-One or One-to-One | BOM references the Specification version it supports. |
| Packaging | Supplier | Many-to-One or Many-to-Many | Packaging may reference one or more Suppliers through packaging material or packaging service scope. |
| Packaging | Compliance | Many-to-Many | Packaging may require one or more Compliance records. Compliance may apply to many Packaging versions. |
| Packaging | Media | One-to-Many | Packaging may reference Media records for artwork, label, dieline, and approved display assets. |
| Compliance | Product | Many-to-Many | Compliance records may apply to multiple Products. |
| Compliance | SKU | Many-to-Many | Compliance records may apply to one or more SKUs when SKU-specific rules apply. |
| Compliance | Formula Revision | Many-to-Many | Compliance records may apply to multiple Formula Revisions. |
| Compliance | Raw Material | Many-to-Many | Compliance records may apply to multiple Raw Materials. |
| Compliance | Media | Many-to-Many | Compliance controls Media use when assets include claims, labels, warnings, or regulated content. |
| Product | Media | Many-to-Many | One Product may reference many Media records. One Media record may be shared by many Products when approved. |
| Lab Test | Formula Revision | Many-to-One or Many-to-Many | Lab Tests may validate one or more Formula Revisions. |
| Certification | Supplier | Many-to-One or Many-to-Many | Certifications may apply to one or more Suppliers. |
| Cost Structure | BOM | Many-to-One | Multiple Cost Structure versions may reference one BOM version. |
| Version | Any Object | Many-to-One | Each object may have many Version records. |
| Release | Product | Many-to-One | Multiple Release records may exist for one Product over time. |
| Release | SKU | Many-to-Many | One Release may include multiple SKUs; one SKU may appear in multiple releases over time. |
| Release | Media | Many-to-Many | Release may reference approved Media records needed for official channels. |

## Supplier Relationship Rule
BOM must not directly depend on Supplier.

Supplier dependency must be routed through:
```text
BOM -> Raw Material -> Supplier
```

For packaging components, Supplier dependency must be routed through:
```text
Packaging -> Packaging Material / Service Scope -> Supplier
```

## Release Dependency Relationship
Release requires approved references to:
- Product
- SKU
- Formula Revision
- BOM
- Raw Material
- Supplier through material reference
- Packaging
- Compliance where applicable
- Media where applicable
- Version

## Relationship Integrity Rules
- Object relationships must use Object IDs.
- Relationship changes must trigger version review.
- Canonical IDs must not be replaced by marketplace IDs.
- Supplier references must route through Raw Material, Packaging Material, or Service Scope.
- Media references must remain metadata and reference based; media files must not be embedded in Repository records.
- Deprecated objects may be referenced for history but must not be used for new release unless explicitly approved.
- Archived objects are read-only.

## Version
V1.1 Final Alignment Patch
