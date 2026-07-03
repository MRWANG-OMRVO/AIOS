# Family Mapping

## Family Mapping Table

| Product ID | Product Name | Product Family ID | Product Family | Sub-Family | Internal SKU | Marketplace SKU | Formula Reference | BOM Reference | Listing Reference | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| Product-000001 | OMRVO Freeze-dried Chicken Treat | PF-FDT-001 | Freeze-dried Treat Family | Chicken | OMR-FDT-01A-80A | OMR-FDT-01A-80A-AMZ-US-20260701 | FOR-Product-000001-V1 | BOM-Product-000001-V1 | LST-IN-Product-000001-V1 | Active |
| Product-000002 | OMRVO Catnip & Silvervine Spray | PF-BSP-001 | Behavior Spray Family | Catnip Spray | NP-01-50 | NP-01-50 | FOR-Product-000002-V2 | BOM-Product-000002-V2 | LST-IN-Product-000002-V2 | Active |

## Product to Family to SKU Relationship

```mermaid
flowchart LR
  P1["Product-000001<br/>OMRVO Freeze-dried Chicken Treat"] --> F1["PF-FDT-001<br/>Freeze-dried Treat Family"]
  F1 --> I1["Internal SKU<br/>OMR-FDT-01A-80A"]
  I1 --> M1["Marketplace SKU<br/>OMR-FDT-01A-80A-AMZ-US-20260701"]

  P2["Product-000002<br/>OMRVO Catnip & Silvervine Spray"] --> F2["PF-BSP-001<br/>Behavior Spray Family"]
  F2 --> I2["Internal SKU<br/>NP-01-50"]
  I2 --> M2["Marketplace SKU<br/>NP-01-50"]
```

## Mapping Notes
- Product-000001 uses the Go Live internal SKU and generated Amazon Seller SKU.
- Product-000002 currently uses existing SKU `NP-01-50` as both internal and marketplace SKU reference until a Go Live SKU package is created.
- Marketplace identifiers such as ASIN, FNSKU, UPC, or channel-specific IDs remain in product-level marketplace SKU records.

## Mapping Rule
Family mapping must be maintained by reference only:

Product -> Product Family -> Internal SKU -> Marketplace SKU
