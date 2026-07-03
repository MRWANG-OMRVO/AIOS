# Hook Points

## Hook Point Definition
Hook Points define where Product Studio records must be checked before the product data may continue to the next step.

## Standard Hook Points

| Hook ID | Hook Point | Primary Object | Required Validation | Default Gate |
|---|---|---|---|---|
| HP-001 | Product Create | Product | Product ID, Product Family, owner, lifecycle, version | REVIEW REQUIRED |
| HP-002 | SKU Create | SKU | SKU Naming, Internal SKU mapping, Marketplace SKU mapping if applicable | REVIEW REQUIRED |
| HP-003 | Formula Review | Formula Revision | Formula Completeness, raw material mapping, safety constraint | REVIEW REQUIRED |
| HP-004 | BOM Review | BOM | BOM Completeness, material references, packaging references, cost readiness | REVIEW REQUIRED |
| HP-005 | Specification Review | Specification | Weight, size, shelf life, storage, compliance fields | REVIEW REQUIRED |
| HP-006 | Packaging Input | Packaging Input | Packaging Ready, barcode area, FNSKU/UPC requirement, label handoff data | REVIEW REQUIRED |
| HP-007 | Listing Input | Listing Input | Listing Ready, title, bullets, keywords, category, claim control | REVIEW REQUIRED |
| HP-008 | Compliance | Compliance Record | Compliance Ready, risk flags, claim evidence, label review | REVIEW REQUIRED |
| HP-009 | Release | Release Package | Release Ready, all dependencies PASS | BLOCK if any dependency is not PASS |

## Hook Sequence
Product Create -> SKU Create -> Formula Review -> BOM Review -> Specification Review -> Packaging Input -> Listing Input -> Compliance -> Release

## Hook Rules
- Hook Point must reference an existing Product Object, Repository Object, or Product Library record.
- Hook Point must not create a new business workflow.
- Hook Point must not execute automated actions.
- Hook Point only defines when validation is required.
