# Family Mapping V1.1

## Purpose
This file records Product Studio V1.1 canonical Product ID mapping while preserving V1.0 Product Library traceability.

## Product Family Mapping V1.1

| Canonical Product ID | Legacy Product ID | Product Name | Product Family ID | Product Family | Sub-Family | Internal SKU | Marketplace SKU | Formula Revision | Legacy Formula | BOM Reference | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PRD-OMR-FDT-0001 | Product-000001 | OMRVO Freeze-dried Chicken Treat | PF-FDT-001 | Freeze-dried Treat Family | Chicken | OMR-FDT-01A-80A | OMR-FDT-01A-80A-AMZ-US-20260701 | FOR-PRD-OMR-FDT-0001-REV-A | FOR-Product-000001-V1 | BOM-Product-000001-V1 | Active |
| PRD-OMR-CNS-0001 | Product-000002 | OMRVO Catnip & Silvervine Spray | PF-BSP-001 | Behavior Spray Family | Catnip Spray | OMR-CNS-01A-50A | NP-01-50 | FOR-PRD-OMR-CNS-0001-REV-B | FOR-Product-000002-V2 | BOM-Product-000002-V2 | Active |

## Product to Family to SKU Diagram

```mermaid
flowchart LR
  P1["PRD-OMR-FDT-0001<br/>Legacy: Product-000001"] --> F1["PF-FDT-001<br/>Freeze-dried Treat Family"]
  F1 --> I1["Internal SKU<br/>OMR-FDT-01A-80A"]
  I1 --> M1["Amazon SKU<br/>OMR-FDT-01A-80A-AMZ-US-20260701"]

  P2["PRD-OMR-CNS-0001<br/>Legacy: Product-000002"] --> F2["PF-BSP-001<br/>Behavior Spray Family"]
  F2 --> I2["Internal SKU<br/>OMR-CNS-01A-50A"]
  I2 --> M2["Amazon SKU<br/>NP-01-50"]
```

## V1.1 Mapping Rules
- Product must map to one primary Product Family.
- Internal SKU is the production, BOM, warehouse, supply-chain, and AIOS identity.
- Marketplace SKU must map to Internal SKU.
- Formula Revision must be release-bound.
- BOM references materials and packaging components, not suppliers directly.
- Deliverables are separate from Product Layer and are referenced as outputs.

## Boundary
This file updates product-family mapping only. It does not change Product, SKU, Formula, BOM, Repository, Objects, Product Studio logic, Layer, Workflow, Capability, Engine, Runtime, Agent, or Automation.
