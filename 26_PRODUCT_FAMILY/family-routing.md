# Family Routing

## Family Routing Purpose
Family routing defines how product-family classification routes existing product data into SKU, formula, BOM, packaging, and listing groupings.

It is not a workflow and does not execute business actions.

## Routing Model

Product -> Product Family -> Internal SKU -> Marketplace SKU

Product Family -> Formula Group

Product Family -> BOM Group

Product Family -> Listing Structure Group

## Routing Table

| Product Family | Product Input | SKU Routing | Formula Routing | BOM Routing | Listing Routing |
|---|---|---|---|---|---|
| Freeze-dried Treat Family | Freeze-dried pet snack products | Protein + pack-size SKU structure | Freeze-dried protein formula group | Freeze-dried raw material plus jar/pouch packaging BOM | Cat treat and food topper listing structure |
| Behavior Spray Family | Pet behavior enrichment sprays | Function + volume SKU structure | Botanical hydrosol spray formula group | Liquid formula plus spray bottle packaging BOM | Behavior spray listing structure |

## Routing Rules
- Family routing must reference existing Product, SKU, Formula, BOM, Packaging Input, and Listing Input IDs.
- Family routing must not create or modify those objects.
- Family routing must not bypass Product Repository or Product Objects Framework.
- Family routing must not trigger execution, automation, marketplace publishing, purchasing, or production.
