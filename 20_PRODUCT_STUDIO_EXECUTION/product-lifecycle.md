# Product Lifecycle

## Purpose
Define Product Lifecycle model for Product Studio Execution Layer V1.

## Lifecycle Model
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

## State Definitions

### Draft
Initial product structure or request exists but is not yet planned.

Allowed actions:
- Capture Product Request
- Draft SKU structure
- Draft Formula structure
- Draft BOM structure
- Draft Specification structure

### Planning
Product concept, SKU direction, formula direction, BOM direction, and specification direction are under planning.

Allowed actions:
- Define SKU relationship
- Define formula direction
- Identify dependencies
- Prepare planning decision

### Development
Product structure is under development.

Allowed actions:
- Develop SKU definition
- Develop Formula structure
- Develop BOM structure
- Develop Specification structure
- Prepare Packaging Input
- Prepare Listing Input

### Validation
Product structure is under review and validation.

Allowed actions:
- Validate Formula constraints
- Validate BOM dependencies
- Validate Specification completeness
- Validate Packaging Input
- Validate Listing Input

### Approved
Product structure is approved for release preparation.

Allowed actions:
- Lock approved versions
- Prepare Release readiness
- Route approved inputs

### Released
Product structure is released.

Allowed actions:
- Maintain released version
- Track issue feedback
- Prepare future version changes

### Deprecated
Product structure is no longer preferred but remains traceable.

Allowed actions:
- Link replacement version
- Block new release use
- Preserve historical reference

### Archived
Product structure is closed for active use.

Allowed actions:
- Preserve historical record
- Prevent reuse of IDs

## Lifecycle Rules
- Lifecycle changes must be traceable.
- Released product structure requires approved SKU, Formula, BOM, Specification, Packaging Input, and Listing Input readiness.
- Deprecated and Archived records must not be deleted.
- Lifecycle state must be version-aware.

## Version
V1.0 Draft
