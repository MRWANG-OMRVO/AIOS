# BOM Object

## Object Definition

| Field | Definition |
|---|---|
| Object ID | `BOM-YYYY-NNNN` |
| Object Name | BOM Object |
| Description | Material and packaging dependency entity. |
| Purpose | Define material dependency, packaging dependency, supplier mapping, and cost-related structure. |
| Owner | Cost Engineer / Product Manager |
| Input | SKU Object, Formula Object, Raw Material Object, Supplier Object, Specification Object |
| Output | BOM definition, material dependency, packaging dependency, supplier mapping |
| Attributes | BOM ID, BOM version, component ID, component type, quantity, unit, supplier reference, status |
| Dependency | SKU Object, Formula Object, Raw Material Object, Supplier Object, Specification Object |
| Reference Rule | Must reference SKU Object and approved component objects by Object ID. |
| Lifecycle | Draft → Review → Approved → Released → Deprecated → Archived |
| Version Rule | Major / Minor / Patch / Deprecated / Archive |
| Review Rule | BOM review required before Approved or Released. |
| Status | Draft by default |
| Quality Rule | BOM must have complete component references, quantities, units, and supplier mapping where available. |

## Relationship Rules
- One SKU may have multiple BOM versions.
- One BOM may reference many Raw Material Objects.
- One Raw Material may appear in many BOM Objects.
- One Supplier may support many BOM components.

## Version
V1.0 Draft
