# Supplier Material Mapping Model V1.1

## Supplier to Material Mapping Model
Product Studio V1.1 separates Supplier from Product.

Supplier maps to Raw Material. Product BOM references Raw Material only.

## Mapping Structure

```text
Supplier
  -> Raw Material
Product BOM
  -> Raw Material
Raw Material
  -> Supplier Mapping
```

## Supplier Material Mapping

| Supplier ID | Supplier Role | Raw Material ID | Material Name | Product Usage |
|---|---|---|---|---|
| SP-001 | Freeze-dried chicken supplier | RM-009 | Freeze-dried chicken breast cubes | PRD-OMR-FDT-0001 |
| SP-002 | Hydrosol supplier | RM-001 | Diweijia Catnip Hydrosol | PRD-OMR-CNS-0001 |
| Pending | Hydrosol supplier | RM-010 | Aihao Catnip Hydrosol | PRD-OMR-CNS-0001 |
| Pending | Hydrosol supplier | RM-011 | Aihao Silvervine Gall Fruit Hydrosol | PRD-OMR-CNS-0001 |
| SP-003 | Preservative material supplier | RM-004 | 1,2-Hexanediol | PRD-OMR-CNS-0001 mother liquid |
| SP-004 | Preservative material supplier | RM-005 | Hydroxyacetophenone | PRD-OMR-CNS-0001 mother liquid |

## BOM Rule
- BOM may reference `RM-*` and `PK-*`.
- BOM must not directly bind Supplier as a product dependency.
- Supplier qualification, MOQ, lead time, and price remain Supplier Material Mapping attributes.
