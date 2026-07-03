# Formula System

## Purpose
Define Formula System requirements for Product Studio Execution Layer V1.

## Formula System Definition
Formula System manages product formula structure, raw material mapping, percentage structure, version control, and safety constraints.

## Required Structures

### Raw Material Mapping
Each formula must map formula components to raw material records.

Required attributes:
- Raw material ID
- Raw material name
- Function
- Supplier reference
- Quality requirement
- Compliance note
- Safety note

### Percentage Structure
Each formula must define component percentages.

Required attributes:
- Component name
- Percentage
- Unit basis
- Total percentage
- Tolerance rule
- Calculation note

Formula total must be validated against the defined basis.

### Version Control
Formula versioning must preserve history.

Required attributes:
- Formula ID
- Formula version
- Version status
- Effective date
- Change reason
- Linked SKU version
- Linked BOM version
- Linked Specification version

### Safety Constraint
Formula must record safety constraints.

Supported constraints:
- Maximum usage level
- Restricted material
- Allergen note
- VOC note
- Pet safety note
- Regulatory restriction
- Testing requirement

## Formula Lifecycle
Formula records may follow:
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

## Formula Rules
- Formula changes must create or update a Formula version.
- Formula must not overwrite historical versions.
- Formula must identify raw material dependencies.
- Formula must identify safety and compliance constraints.
- Formula must route material and supplier dependencies to BOM System where applicable.

## Boundary
Formula System defines formula structure and version control only.

It does not execute lab work, production, testing, procurement, or external regulatory filing.

## Version
V1.0 Draft
