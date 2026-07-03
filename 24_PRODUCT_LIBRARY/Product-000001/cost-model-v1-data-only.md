# Product-000001 Cost Model V1 Data Only

## Important Boundary
This file is the requested Cost Calculation Engine V1 output in data-only form.

It is not an Engine, Runtime System, Automation, or executable cost service.

## Cost Model Control
| Field | Value |
|---|---|
| Cost Model ID | COST-MODEL-PRD-OMR-FDT-0001-V1 |
| Product ID | Product-000001 |
| Canonical Product ID | PRD-OMR-FDT-0001 |
| Internal SKU | OMR-FDT-01A-80A |
| BOM Reference | BOM-Product-000001-V1 |
| Cost Object | COST-Product-000001-V1 |
| Model Status | Computable model created; final cost blocked until actual price records exist |

## Cost Input Table

| Cost Layer | Object ID | Quantity Per Unit | Unit | Price Source Required | Price Version | Cost Status |
|---|---|---:|---|---|---|---|
| Raw Material | RM-009 | 80 | g | Actual purchase batch price or approved quote | PRICE-RM-009-V0 pending | Pending price |
| Packaging | PK-006 | 1 | pc | Actual purchase batch price or approved quote | PRICE-PK-006-V0 pending | Pending price |
| Packaging | PK-007 | 1 | pc | Actual purchase batch price or approved quote | PRICE-PK-007-V0 pending | Pending price |
| Packaging | PK-008 | 1 | pc | Actual purchase batch price or approved quote | PRICE-PK-008-V0 pending | Pending price |
| Label | PK-009 | 1 | sheet | Actual purchase batch price or approved quote | PRICE-PK-009-V0 pending | Pending price |
| Production | Labor / handling | 1 | unit | Production batch record | PROD-COST-V0 pending | Pending price |
| Loss | Actual loss | Actual | batch | Actual loss record only | LOSS-V0 pending | Pending actual data |
| FX | Currency conversion | If foreign currency applies | rate | Exchange rate at purchase cost lock | FX-V0 pending | Conditional |
| Logistics | Inbound / FBA allocation | 1 | allocation | Shipment allocation record | LOG-V0 pending | Pending if release includes shipment |

## Calculation Formula

Single Unit Material Cost =
sum(Component Quantity x Component Unit Price)

Single Unit Packaging Cost =
sum(Packaging Quantity x Packaging Unit Price)

Single Unit Production Cost =
labor / handling cost allocated per finished unit

Single Unit Loss Cost =
actual loss quantity x actual batch cost / accepted finished units

Single Unit Complete Cost =
Single Unit Material Cost
+ Single Unit Packaging Cost
+ Single Unit Production Cost
+ Single Unit Loss Cost
+ allocated inbound / FBA / logistics cost if applicable

## Computability Gate

| Gate | Rule |
|---|---|
| PASS | All required price versions and batch cost records exist. |
| REVIEW REQUIRED | Approved quote exists but actual purchase batch cost is not locked. |
| BLOCK | Required price is missing or marked pending. |

## Current Cost Calculation Status
Current status: BLOCK for final cost.

Reason:
- Required actual purchase prices or approved quote versions are not attached for RM-009, PK-006, PK-007, PK-008, and PK-009.
- Existing master data rules prohibit fabricating prices or using zero cost.
- The model is now computable once actual price inputs are provided.

## Boundary
This file closes the cost model and field structure only. It does not create an Engine or modify cost history, inventory cost, Product Repository, Product Objects, or AIOS structure.
