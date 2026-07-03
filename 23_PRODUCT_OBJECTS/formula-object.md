# Formula Object

## Object Definition

| Field | Definition |
|---|---|
| Object ID | `FOR-YYYY-NNNN` |
| Object Name | Formula Object |
| Description | Formula structure and percentage entity. |
| Purpose | Define raw material mapping, percentage structure, safety constraints, and formula version. |
| Owner | Formulation Engineer |
| Input | Product Object, SKU Object, Raw Material Object, safety constraint, compliance input |
| Output | Formula definition, percentage structure, raw material mapping |
| Attributes | Formula ID, formula name, formula version, component list, percentage, tolerance, safety constraint, status |
| Dependency | Product Object, SKU Object, Raw Material Object, Supplier Object, Compliance Object |
| Reference Rule | Must reference Raw Material Objects by Material ID. May be shared by multiple SKU Objects. |
| Lifecycle | Draft → Review → Approved → Released → Deprecated → Archived |
| Version Rule | Major / Minor / Patch / Deprecated / Archive |
| Review Rule | Formula review required before Approved or Released. |
| Status | Draft by default |
| Quality Rule | Formula total, raw material references, safety constraints, and version status must be valid. |

## Relationship Rules
- One Formula may reference many Raw Material Objects.
- One Raw Material may be used by many Formula Objects.
- Multiple SKU Objects may share one Formula Object.
- Formula changes may trigger BOM, Specification, Compliance, and Release review.

## Version
V1.0 Draft
