# Error Handling

## Error Model
Every failed or incomplete validation must produce:

- Error Code
- Severity
- Recovery Suggestion
- Owner

## Severity Levels

| Severity | Meaning | Default Gate |
|---|---|---|
| S1 Critical | Release or compliance risk. | BLOCK |
| S2 High | Major product data or operational readiness gap. | BLOCK or REVIEW REQUIRED |
| S3 Medium | Important but recoverable gap. | WARNING or REVIEW REQUIRED |
| S4 Low | Documentation or non-critical traceability issue. | WARNING |

## Error Code Table

| Error Code | Error Name | Severity | Owner | Recovery Suggestion |
|---|---|---|---|---|
| PE-SKU-001 | Invalid SKU Naming | S2 High | Product Manager | Correct Internal SKU format and marketplace SKU mapping. |
| PE-SKU-002 | Marketplace SKU Missing Mapping | S2 High | Product Manager / Operation Owner | Map Marketplace SKU to one Internal SKU. |
| PE-FOR-001 | Formula Revision Missing | S1 Critical | Formulation Engineer | Create or reference approved Formula Revision. |
| PE-FOR-002 | Formula Material Missing | S1 Critical | Formulation Engineer | Add Raw Material IDs and percentage structure. |
| PE-BOM-001 | BOM Component Missing | S1 Critical | Cost Engineer / Product Manager | Complete raw material, packaging, label, and required accessory components. |
| PE-BOM-002 | BOM Supplier Direct Binding | S2 High | Cost Engineer | Replace direct supplier binding with Raw Material references and supplier material mapping. |
| PE-SPEC-001 | Specification Critical Field Missing | S1 Critical | Product Manager | Complete weight, size, shelf life, storage, and relevant safety fields. |
| PE-PKG-001 | Packaging Input Incomplete | S2 High | Product Designer / Product Manager | Complete container, label, barcode area, and channel constraints. |
| PE-LST-001 | Listing Input Incomplete | S2 High | Product Manager / Operation Owner | Complete title, bullets, keywords, search terms, and category mapping. |
| PE-COMP-001 | Compliance Not Ready | S1 Critical | Regulatory Specialist | Complete compliance review, risk flags, claim evidence, and label compliance. |
| PE-REL-001 | Release Dependency Not PASS | S1 Critical | Studio Manager | Resolve all non-PASS dependencies before release. |

## Error Handling Rule
BLOCK and REVIEW REQUIRED must identify root cause, owner, and recovery path before the product record may continue.
