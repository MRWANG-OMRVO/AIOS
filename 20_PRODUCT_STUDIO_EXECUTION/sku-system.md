# SKU System

## Purpose
Define SKU System requirements for Product Studio Execution Layer V1.

## SKU System Definition
SKU System manages product unit identity, variant logic, SKU relationships, version state, and lifecycle status.

## Required Fields

### SKU ID
Unique SKU identifier.

Required attributes:
- SKU ID
- Product ID
- SKU code
- SKU name
- SKU status
- Created date
- Last updated date

### SKU Variant
Defines how the SKU differs from other SKUs under the same product.

Supported variant dimensions:
- Size
- Volume
- Weight
- Count
- Scent
- Formula variant
- Packaging variant
- Channel variant
- Region variant

### SKU Relationship
Defines relationships between SKUs.

Supported relationship types:
- Parent SKU
- Child SKU
- Bundle SKU
- Replacement SKU
- Regional SKU
- Channel SKU
- Historical SKU

### SKU Version
Defines SKU version control.

Required attributes:
- SKU version
- Version status
- Effective date
- Deprecated date
- Change reason
- Linked Formula version
- Linked BOM version
- Linked Specification version

### SKU Lifecycle
SKU lifecycle follows the Product Lifecycle model:

```text
Draft
→ Planning
→ Development
→ Validation
→ Approved
→ Released
→ Deprecated
→ Archived
```

## SKU Rules
- SKU must link to a Product Request or approved product definition.
- SKU must not advance to Released without valid Formula, BOM, Specification, Packaging Input, and Listing Input readiness.
- SKU ID must not be reused after archival.
- SKU version changes must preserve history.
- SKU variants must be explicit and traceable.

## Boundary
SKU System defines structure only.

It does not publish listings, create live marketplace SKUs, execute production, or call external systems.

## Version
V1.0 Draft
