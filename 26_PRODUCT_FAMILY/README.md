# Product Family Layer V1

## Purpose
Product Family Layer V1 adds a product-family management dimension above existing Product, SKU, Formula, and BOM objects.

It is used to group products, organize future variants, and keep Product -> Product Family -> Internal SKU -> Marketplace SKU relationships traceable.

## Scope
- Product classification
- Product extension planning
- SKU ownership grouping
- Formula grouping
- BOM grouping
- Listing structure grouping

## Current Families
- Freeze-dried Treat Family
- Behavior Spray Family

## Current Product Mapping
| Product | Product Family | Internal SKU | Marketplace SKU |
|---|---|---|---|
| Product-000001 | Freeze-dried Treat Family | OMR-FDT-01A-80A | OMR-FDT-01A-80A-AMZ-US-20260701 |
| Product-000002 | Behavior Spray Family | NP-01-50 | NP-01-50 |

## Boundary
This folder creates only a product-family logic dimension. It does not change Product, SKU, Formula, BOM, Repository, Objects, Product Studio, AIOS Core, or Platform structures.
