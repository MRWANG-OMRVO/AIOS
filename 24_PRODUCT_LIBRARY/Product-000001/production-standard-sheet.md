# Product-000001 Production Standard Sheet

## Document Control
| Field | Value |
|---|---|
| Document ID | PSS-PRD-OMR-FDT-0001-V1 |
| Product ID | Product-000001 |
| Canonical Product ID | PRD-OMR-FDT-0001 |
| Product Name | OMRVO Freeze-dried Chicken Treat |
| Internal SKU | OMR-FDT-01A-80A |
| BOM Reference | BOM-Product-000001-V1 |
| Specification Reference | SPEC-Product-000001-V1 |
| Status | Controlled production standard created; evidence binding required before final commercial release |

## Material and Product Standard

| Standard Area | Standard Field | Requirement | Evidence Binding | Gate |
|---|---|---|---|---|
| Net Content | Finished unit net weight | 80g | In-process fill record | PASS if 80g-85g |
| Fill Range | Finished unit fill tolerance | 80g-85g; negative tolerance not allowed | Batch fill check | PASS |
| Moisture | Moisture target | Internal control target: <= 8.0% | Lab Test Report required before claim or final release | REVIEW REQUIRED until attached |
| Water Activity | Water activity target | Internal control target: aw <= 0.60 | Lab Test Report required before final release | REVIEW REQUIRED until attached |
| Cube Size | Freeze-dried cube size | Internal production target: 5mm-20mm irregular cubes; no sharp foreign fragments | Incoming inspection record | REVIEW REQUIRED until factory sample confirmed |
| Texture | Product texture | Dry, lightweight, breakable freeze-dried cubes | QC sensory record | PASS if conforming |
| Odor | Product odor | Normal chicken odor; no rancid or abnormal odor | Incoming inspection record | PASS if conforming |
| Shelf Life | Shelf-life basis | Shelf life must be supported by supplier document or stability data | Shelf-life evidence record | REVIEW REQUIRED until attached |
| Storage | Storage condition | Sealed, cool, dry place; avoid moisture after opening | Label and specification | PASS |

## Production Process Parameters

| Step | Process Field | Structured Requirement | Record Required |
|---|---|---|---|
| Incoming Material | RM-009 check | Supplier lot, COA status, sensory check, package integrity | Incoming QC record |
| Weighing | Net content control | Target 80g; operational fill range 80g-85g | Fill weight record |
| Assembly | Packaging components | PK-006 jar, PK-007 oxygen absorber, PK-008 desiccant, PK-009 label | Batch assembly checklist |
| Closure | Jar sealing | Lid closed; no visible deformation or contamination | Packaging QC record |
| Labeling | Label alignment | Label applied to approved area; barcode/FNSKU area preserved | Label inspection record |
| Finished QC | Final check | Weight, appearance, label, odor, packaging integrity | Finished product QC record |

## Production Release Rule
- Product can enter controlled production preparation after this sheet is referenced.
- Final commercial release still requires evidence attachment for moisture, water activity, shelf life, supplier qualification, and compliance approval.
- Numeric moisture, water activity, protein, and shelf-life claims must not be published until approved evidence is attached.

## Boundary
This file closes production standard fields only. It does not modify AIOS Core, Platform, Governance, Enforcement, Runtime Binding, or system structure.
