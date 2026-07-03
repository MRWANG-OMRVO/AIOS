# Raw Material Object

## Object Definition

| Field | Definition |
|---|---|
| Object ID | `MAT-YYYY-NNNN` |
| Object Name | Raw Material Object |
| Description | Raw material identity and requirement entity. |
| Purpose | Define material identity, functional role, quality requirement, safety note, and supplier references. |
| Owner | Formulation Engineer / Supply Chain |
| Input | Formula need, supplier information, compliance information, lab test information |
| Output | Raw Material definition |
| Attributes | Material ID, material name, INCI or standard name, function, unit, density, supplier reference, quality status |
| Dependency | Supplier Object, Compliance Object, Lab Test reference, Certification reference |
| Reference Rule | Must be referenced by Formula and BOM using Material ID. |
| Lifecycle | Draft → Review → Approved → Released → Deprecated → Archived |
| Version Rule | Major / Minor / Patch / Deprecated / Archive |
| Review Rule | Raw Material review required before use in approved Formula or BOM. |
| Status | Draft by default |
| Quality Rule | Raw Material must preserve identity, supplier, quality, safety, and compliance traceability. |

## Relationship Rules
- One Formula may use many Raw Material Objects.
- One Raw Material may be used by many Formula Objects.
- One Raw Material may have many Supplier Objects.
- One Supplier may provide many Raw Material Objects.

## Version
V1.0 Draft
