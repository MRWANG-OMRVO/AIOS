# Release Validation

## Release Validation Model
Release is the strictest enforcement point.

Before Release, all required dependencies must be PASS.

## Required PASS Dependencies

| Dependency | Required Gate | Validation |
|---|---|---|
| Product | PASS | Product identity, Product Family, lifecycle, owner, version |
| SKU | PASS | Internal SKU, marketplace SKU mapping if applicable |
| Formula | PASS | Formula Revision, material structure, completeness, safety constraints |
| BOM | PASS | Raw materials, packaging materials, labels, desiccant/absorber where applicable, cost status |
| Specification | PASS | Weight, size, shelf life, storage condition, safety or quality fields |
| Packaging | PASS | Packaging input complete and handoff-ready |
| Listing | PASS | Listing package complete and claim boundaries controlled |
| Compliance | PASS | Compliance record complete, risk flags resolved or approved |

## Release Decision
| Condition | Decision | Action |
|---|---|---|
| All dependencies PASS | Release Ready | Continue to release record |
| Any dependency WARNING | Not Release Ready | Resolve or upgrade to PASS |
| Any dependency BLOCK | Release Blocked | Stop release |
| Any dependency REVIEW REQUIRED | Release Held | Complete owner review |

## Release Rule
Product, SKU, Formula, BOM, Specification, Packaging, Listing, and Compliance must all be PASS before Release can proceed.

## Release Log
Release validation log must include:
- Product ID
- Product Family
- Internal SKU
- Marketplace SKU if applicable
- Formula Revision
- BOM ID
- Specification ID
- Packaging Input ID
- Listing Input ID
- Compliance ID
- Release decision
- Blocker list if any
