# Product ID Mapping V1.1

## Product ID Rule
Canonical Product ID format:

`PRD-OMR-{FAMILY}-{0001}`

| Segment | Meaning |
|---|---|
| PRD | Product |
| OMR | OMRVO brand |
| FAMILY | Product family code |
| 0001 | Family-level product sequence |

## Family Codes
| Code | Family |
|---|---|
| FDT | Freeze-dried Treat |
| CNS | Catnip Spray |

## Product ID Mapping Table

| Legacy Product ID | Canonical Product ID V1.1 | Product Name | Product Family | Family Code | Status |
|---|---|---|---|---|---|
| Product-000001 | PRD-OMR-FDT-0001 | OMRVO Freeze-dried Chicken Treat | Freeze-dried Treat Family | FDT | Active canonical mapping |
| Product-000002 | PRD-OMR-CNS-0001 | OMRVO Catnip & Silvervine Spray | Behavior Spray Family / Catnip Spray branch | CNS | Active canonical mapping |

## Compatibility Rule
- Legacy Product IDs must remain valid for historical traceability.
- New documents, releases, SKU logic, and formula revisions should reference the canonical Product ID.
- Existing Product Library folders are not renamed in this patch to avoid breaking references.
