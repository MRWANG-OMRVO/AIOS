# Supplier Object

## Object Definition

| Field | Definition |
|---|---|
| Object ID | `SUP-YYYY-NNNN` |
| Object Name | Supplier Object |
| Description | Supplier identity and capability entity. |
| Purpose | Define supplier identity, supply scope, qualification, document status, risk, and linked materials or components. |
| Owner | Supply Chain |
| Input | Supplier information, material need, document status, quality status |
| Output | Supplier definition |
| Attributes | Supplier ID, supplier name, supplier type, supply scope, qualification status, lead time, MOQ, risk level, status |
| Dependency | Raw Material Object, BOM Object, Certification reference, Compliance Object |
| Reference Rule | Must be referenced by Supplier ID where material or BOM supplier mapping exists. |
| Lifecycle | Draft → Review → Approved → Released → Deprecated → Archived |
| Version Rule | Major / Minor / Patch / Deprecated / Archive |
| Review Rule | Supplier review required before use in approved Raw Material or BOM mapping. |
| Status | Draft by default |
| Quality Rule | Supplier must preserve qualification, document, quality, lead time, and risk traceability. |

## Relationship Rules
- One Supplier may provide many Raw Material Objects.
- One Raw Material may have many Supplier Objects.
- One Supplier may support many BOM components.

## Version
V1.0 Draft
