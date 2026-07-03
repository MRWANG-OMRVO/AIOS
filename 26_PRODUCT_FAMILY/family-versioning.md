# Family Versioning

## Versioning Model
Product Family definitions use semantic versioning for family logic changes.

| Version Type | Meaning | Example |
|---|---|---|
| Major | Changes family structure, ownership rule, or primary classification logic. | V2.0.0 |
| Minor | Adds a new sub-family or expands mapping coverage. | V1.1.0 |
| Patch | Corrects names, notes, or mapping details without changing structure. | V1.0.1 |
| Deprecated | Family or sub-family is no longer used for new products. | Deprecated |
| Archive | Family record is retained for historical traceability only. | Archived |

## Current Version
| Family ID | Family Name | Version | Status |
|---|---|---|---|
| PF-FDT-001 | Freeze-dried Treat Family | V1.0.0 | Active |
| PF-BSP-001 | Behavior Spray Family | V1.0.0 | Active |

## Version Rule
- Family versions must not change Product, SKU, Formula, or BOM object versions.
- Product object versions remain governed by Product Repository and Product Objects Framework.
- A family version change must record the reason, affected products, and mapping impact.
