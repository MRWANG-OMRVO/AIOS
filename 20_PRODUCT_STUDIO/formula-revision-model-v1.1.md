# Formula Revision Model V1.1

## Formula Revision Model
Formula is no longer treated as a single product-level version. Product Studio V1.1 requires a Formula Revision.

## Formula Revision ID Rule
`FOR-{PRODUCT}-{REV}`

Examples:
- `FOR-PRD-OMR-FDT-0001-REV-A`
- `FOR-PRD-OMR-CNS-0001-REV-A`
- `FOR-PRD-OMR-CNS-0001-REV-B`

## Current Revision Mapping

| Legacy Formula ID | Formula Revision ID V1.1 | Canonical Product ID | Internal SKU | Status |
|---|---|---|---|---|
| FOR-Product-000001-V1 | FOR-PRD-OMR-FDT-0001-REV-A | PRD-OMR-FDT-0001 | OMR-FDT-01A-80A | Active |
| FOR-Product-000002-V2 | FOR-PRD-OMR-CNS-0001-REV-B | PRD-OMR-CNS-0001 | OMR-CNS-01A-50A | Active |

## Revision Rules
- Product must reference Formula Revision.
- Release must bind Formula Revision.
- Direct release reference to Formula Base is not allowed.
- Formula Base may exist only as a conceptual grouping, not as a release-bound formula.
- Revision changes must preserve historical revision traceability.

## Product-000002 Revision Note
The current catnip spray formula is treated as `REV-B` because its latest active structure removes the two essential oils and uses the hydrosol plus mother-liquid system.
