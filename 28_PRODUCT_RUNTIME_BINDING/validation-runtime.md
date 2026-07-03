# Validation Runtime

## Validation Runtime Model
Runtime Validation executes Product Enforcement validation definitions against Product Studio records in an Execution Context.

## Runtime Validation Set

| Runtime Validation | Enforcement Validation ID | Input Context | Output |
|---|---|---|---|
| SKU Naming Validation | VAL-001 | Product ID, Internal SKU, Marketplace SKU | Validation Result |
| Formula Validation | VAL-002 | Product ID, Formula Revision, Raw Materials, safety constraints | Validation Result |
| BOM Validation | VAL-003 | Internal SKU, Formula Revision, RM/PK components, cost status | Validation Result |
| Packaging Validation | VAL-004 | Specification, packaging input, barcode/FNSKU/UPC requirements | Validation Result |
| Listing Validation | VAL-005 | Listing input, category, title, bullets, keywords, claim boundaries | Validation Result |
| Compliance Validation | VAL-006 | Compliance record, risk flags, label status, evidence | Validation Result |
| Release Validation | VAL-007 | Product, SKU, Formula, BOM, Specification, Packaging, Listing, Compliance | Validation Result |

## Runtime Validation Output
Each runtime validation must output:
- Validation ID
- Validation Result
- Evidence Reference
- Missing Field List
- Risk Flag List
- Suggested Gate
- Timestamp

## Runtime Validation Rules
- Runtime validation calls definitions from Product Enforcement.
- Runtime validation must not modify Product Repository or Product Objects.
- Runtime validation must be deterministic for the same Execution Context.
- Runtime validation must be logged before a Gate decision is applied.
