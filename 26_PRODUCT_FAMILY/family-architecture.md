# Family Architecture

## Family Architecture Summary
Product Family Layer V1 is a classification and routing dimension that sits above product master data and below business portfolio planning.

It does not create new Product, SKU, Formula, BOM, Specification, Listing, or Compliance schemas. It references existing objects and groups them by commercial and technical family.

## Architecture Position

```mermaid
flowchart TD
  A["Product Master Data"] --> B["Product Family"]
  B --> C["Internal SKU"]
  C --> D["Marketplace SKU"]
  B --> E["Formula Group"]
  B --> F["BOM Group"]
  B --> G["Listing Structure Group"]
```

## Family Responsibilities
| Responsibility | Definition |
|---|---|
| Product classification | Assign each Product to a stable family. |
| Product extension | Reserve sub-family and future variant slots. |
| SKU ownership management | Keep internal and marketplace SKU relationships grouped by family. |
| Formula grouping | Connect related formula directions under one family. |
| BOM grouping | Connect related BOM structures under one family. |
| Listing structure classification | Reuse listing logic inside the same product family. |

## Non-Responsibilities
- Does not own product formula decisions.
- Does not own BOM creation.
- Does not own SKU object schema.
- Does not execute marketplace listing.
- Does not generate packaging design.

## Boundary
This is a product-family logic dimension only and is not a new AIOS system layer, workflow, capability, engine, runtime, agent, or automation.
