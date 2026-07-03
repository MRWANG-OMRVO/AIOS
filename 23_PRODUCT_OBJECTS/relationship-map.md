# Relationship Map

## Purpose
Define Product Objects Framework V1 relationship map and reference rules.

## Object Relationship Graph
```text
Product
↓
SKU
↓
Formula
↓
Raw Material
↓
Supplier
↓
BOM
↓
Specification
↓
Packaging Input
↓
Listing Input
↓
Compliance
↓
Release
```

## Relationship Types
- One-to-One
- One-to-Many
- Many-to-One
- Many-to-Many

## Relationship Table

| Source Object | Target Object | Relationship Type | Reference Rule |
|---|---|---|---|
| Product Object | SKU Object | One-to-Many | Product ID is referenced by each SKU. |
| Product Object | Formula Object | One-to-Many | Product may have multiple Formula versions or variants. |
| SKU Object | Formula Object | Many-to-One or One-to-One | SKU may share Formula or use dedicated Formula. |
| Formula Object | Raw Material Object | Many-to-Many | Formula references Materials by Material ID. |
| Raw Material Object | Supplier Object | Many-to-Many | Material and Supplier reference each other through approved mapping. |
| SKU Object | BOM Object | One-to-Many | SKU may have multiple BOM versions. |
| BOM Object | Raw Material Object | Many-to-Many | BOM references Materials by Material ID. |
| BOM Object | Supplier Object | Many-to-Many | BOM references supplier mapping where available. |
| BOM Object | Specification Object | Many-to-One or One-to-One | BOM references Specification version it supports. |
| Specification Object | Packaging Input Object | One-to-Many | Specification may generate multiple Packaging Inputs. |
| Specification Object | Listing Input Object | One-to-Many | Specification may generate multiple Listing Inputs. |
| Compliance Object | Product Object | Many-to-Many | Compliance may apply to multiple Products. |
| Compliance Object | Formula Object | Many-to-Many | Compliance may apply to multiple Formulas. |
| Compliance Object | Raw Material Object | Many-to-Many | Compliance may apply to multiple Materials. |
| Compliance Object | Specification Object | Many-to-Many | Compliance may constrain multiple Specifications. |
| Release Object | Product Object | Many-to-One | Release references one Product. |
| Release Object | SKU Object | Many-to-Many | Release may include multiple SKUs; SKU may be released multiple times. |

## Reference Rules
- All references must use Object ID.
- Release references must use approved versions.
- Deprecated objects may be referenced for history.
- Archived objects are read-only.
- Missing object references block release.
- Relationship changes require version review.

## Version
V1.0 Draft
