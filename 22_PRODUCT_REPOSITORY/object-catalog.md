# Object Catalog

## Purpose
Define the Product Repository object catalog.

## Standard Object Fields
Every object must include:
- Object Name
- Object ID
- Description
- Owner
- Input
- Output
- Lifecycle
- Version Rule
- Dependency
- Reference Rule
- Status
- Review Rule

## Object Catalog

| Object Name | Object ID Prefix | Description | Owner | Input | Output | Lifecycle | Version Rule | Dependency | Reference Rule | Status | Review Rule |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Product | `PRD` | Master product definition | Product Manager | Business request, positioning, product proposal | Product definition | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | SKU, Formula, BOM, Specification | Referenced by SKU and Release Record | Required | Product review required |
| SKU | `SKU` | Sellable or managed product unit | Product Manager | Product, Variant, channel, lifecycle need | SKU definition | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Product, Variant, Formula, BOM, Specification | References Product | Required | SKU review required |
| Variant | `VAR` | Product or SKU variation dimension | Product Manager | Product, SKU, variant rule | Variant definition | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Product, SKU | Referenced by SKU | Optional or required by SKU | Variant review required when used |
| Formula | `FOR` | Formula structure and percentage definition | Formulation Engineer | Product, SKU, Raw Material, safety constraints | Formula definition | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Raw Material, Supplier, Compliance Record, Lab Test | Referenced by SKU and BOM | Required when product has formula | Formula review required |
| Raw Material | `MAT` | Raw material identity and requirements | Formulation Engineer / Supply Chain | Formula need, supplier data, compliance data | Raw material record | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Supplier, Compliance Record, Lab Test, Certification | Referenced by Formula and BOM | Required when used | Material review required |
| Supplier | `SUP` | Supplier identity and capability | Supply Chain | Material need, supplier information, document status | Supplier record | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Raw Material, BOM, Certification | Referenced by Raw Material and BOM | Required when mapped | Supplier review required |
| BOM | `BOM` | Material and packaging dependency structure | Cost Engineer / Product Manager | SKU, Formula, Specification, Raw Material, Supplier | BOM definition | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | SKU, Formula, Raw Material, Supplier, Specification | Referenced by SKU and Release Record | Required | BOM review required |
| Specification | `SPEC` | Physical, packaging, label, and compliance specs | Product Manager / Regulatory Specialist | Product, SKU, Formula, BOM, compliance requirements | Specification record | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Product, SKU, Formula, BOM, Compliance Record | Referenced by Packaging Input, Listing Input, Release Record | Required | Specification review required |
| Packaging Input | `PKG-IN` | Structured input for packaging design department | Product Manager | Product, SKU, Specification, Compliance Record | Packaging input package | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Specification, Compliance Record, BOM | References Specification | Required before packaging handoff | Packaging input review required |
| Listing Input | `LST-IN` | Structured input for e-commerce operation | Product Manager | Product, SKU, Specification, Compliance Record, claims | Listing input package | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Specification, Compliance Record, Packaging Input | References Specification and SKU | Required before operation handoff | Listing input review required |
| Compliance Record | `COMP` | Compliance requirement, claim, warning, and restriction record | Regulatory Specialist | Product, Formula, Material, market requirement | Compliance record | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Product, Formula, Raw Material, Specification, Certification | Referenced by Formula, Specification, Packaging Input, Listing Input | Required when compliance applies | Compliance review required |
| Lab Test | `LAB` | Lab test requirement or result record | Formulation Engineer / Regulatory Specialist | Formula, Raw Material, Specification, test request | Lab test record | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Formula, Raw Material, Specification, Compliance Record | Referenced by Formula and Compliance Record | Required when testing applies | Lab test review required |
| Certification | `CERT` | Certification or document record | Regulatory Specialist / Supply Chain | Product, material, supplier, market requirement | Certification record | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Supplier, Raw Material, Compliance Record | Referenced by Supplier, Material, Compliance Record | Required when certification applies | Certification review required |
| Cost Structure | `COST` | Cost model and cost dependency record | Cost Engineer | BOM, Supplier, Material, Packaging dependency | Cost structure record | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | BOM, Supplier, Raw Material, Packaging Input | Referenced by Product, SKU, BOM | Required for release decision | Cost review required |
| Version | `VER` | Version identity and change control record | Product Manager | Object change, change reason, review result | Version record | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | All versioned objects | References object ID and prior version | Required | Version review required |
| Release Record | `REL` | Product release readiness and release decision record | Product R&D Lead | Product, SKU, Formula, BOM, Specification, Packaging Input, Listing Input | Release record | Unified lifecycle | Major / Minor / Patch / Deprecated / Archive | Product, SKU, Formula, BOM, Specification, Packaging Input, Listing Input, Compliance Record | References approved object versions | Required for release | Release review required |

## Unified Lifecycle
```text
Draft → Review → Approved → Released → Deprecated → Archived
```

## Version
V1.0 Draft
