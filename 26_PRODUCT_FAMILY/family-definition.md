# Family Definition

## Product Family Definition
A Product Family is a reusable grouping dimension for products that share product type, formula logic, BOM structure, packaging pattern, or listing strategy.

It is not a replacement for Product, SKU, Formula, BOM, or Specification objects.

## Required Family Fields

| Field | Definition |
|---|---|
| Family ID | Stable product-family identifier. |
| Family Name | Human-readable product family name. |
| Family Owner | Product R&D Department. |
| Description | Scope and meaning of the family. |
| Sub-Family | Variant branch inside the family. |
| Product References | Products assigned to the family. |
| SKU References | Internal and marketplace SKUs under the family. |
| Formula Group | Formula objects or directions grouped by family. |
| BOM Group | BOM objects or structure types grouped by family. |
| Listing Group | Listing structure or category group used by family. |
| Lifecycle | Family lifecycle state. |
| Version | Family definition version. |

## Family Definition Rules
- One Product has one primary Product Family.
- One Product Family may contain many Products.
- One Product Family may contain many Internal SKUs.
- One Internal SKU may map to one or more marketplace SKUs.
- Formula and BOM objects remain owned by Product Repository and Product Objects.
- Family records only reference object IDs and do not redefine object schemas.

## Current Family Definitions

| Family ID | Family Name | Formula Group | BOM Group | Listing Group |
|---|---|---|---|---|
| PF-FDT-001 | Freeze-dried Treat Family | Single or limited ingredient freeze-dried protein formulas | Freeze-dried content plus retail jar or pouch packaging | Pet Supplies / Cat Treats / Freeze-dried treat listing |
| PF-BSP-001 | Behavior Spray Family | Botanical hydrosol or behavior enrichment spray formulas | Liquid formula plus spray bottle and label packaging | Pet Supplies / Cat Behavior / Spray listing |
