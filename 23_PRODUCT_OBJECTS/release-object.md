# Release Object

## Object Definition

| Field | Definition |
|---|---|
| Object ID | `REL-YYYY-NNNN` |
| Object Name | Release Object |
| Description | Product release readiness and release decision entity. |
| Purpose | Confirm approved object versions and release readiness for product structure. |
| Owner | Product R&D Lead |
| Input | Product Object, SKU Object, Formula Object, BOM Object, Specification Object, Packaging Input Object, Listing Input Object, Compliance Object |
| Output | Release Record |
| Attributes | Release ID, product ID, SKU IDs, approved versions, release decision, release date, blocker list, approval status |
| Dependency | Product Object, SKU Object, Formula Object, BOM Object, Specification Object, Packaging Input Object, Listing Input Object, Compliance Object |
| Reference Rule | Must reference approved object versions. |
| Lifecycle | Draft → Review → Approved → Released → Deprecated → Archived |
| Version Rule | Major / Minor / Patch / Deprecated / Archive |
| Review Rule | Release review required before Released status. |
| Status | Draft by default |
| Quality Rule | Release Object must not proceed unless required dependencies are approved, versioned, and traceable. |

## Relationship Rules
- One Release Object may include many SKU Objects.
- One SKU Object may appear in many Release Objects over time.
- Release requires approved Product, SKU, Formula, BOM, Specification, Packaging Input, Listing Input, and Compliance references where applicable.

## Version
V1.0 Draft
