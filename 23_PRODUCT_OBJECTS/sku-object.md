# SKU Object

## Object Definition

| Field | Definition |
|---|---|
| Object ID | `SKU-YYYY-NNNN` |
| Object Name | SKU Object |
| Description | Sellable or managed product unit entity. |
| Purpose | Define SKU identity, variant, relationship, version, lifecycle, and release readiness. |
| Owner | Product Manager |
| Input | Product Object, Variant data, channel requirement, formula reference, specification reference |
| Output | SKU definition, SKU relationship, SKU version reference |
| Attributes | SKU ID, SKU name, SKU code, parent product, variant type, channel, region, status, version |
| Dependency | Product Object, Formula Object, BOM Object, Specification Object, Packaging Input Object, Listing Input Object |
| Reference Rule | Must reference one Product Object. May reference one or more Variant definitions. |
| Lifecycle | Draft → Review → Approved → Released → Deprecated → Archived |
| Version Rule | Major / Minor / Patch / Deprecated / Archive |
| Review Rule | SKU review required before Approved or Released. |
| Status | Draft by default |
| Quality Rule | SKU must be unique, traceable, versioned, and linked to required dependencies before release. |

## Relationship Rules
- One Product may have many SKU Objects.
- One SKU must reference one Product Object.
- One SKU may use multiple Variant definitions.
- Multiple SKUs may share one Formula Object.

## Version
V1.0 Draft
