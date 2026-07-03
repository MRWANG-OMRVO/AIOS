# Versioning

## Versioning Model
Product Enforcement Framework uses semantic versioning.

| Version Type | Meaning |
|---|---|
| Major | Changes enforcement model, gate logic, or release validation standard. |
| Minor | Adds validation category, hook point, or policy mapping without breaking existing logic. |
| Patch | Clarifies wording, fixes mapping detail, or corrects error code text. |
| Deprecated | Rule or validation is no longer recommended for new product records. |
| Archive | Rule is retained only for historical traceability. |

## Current Version
| Framework | Version | Status |
|---|---|---|
| Product Enforcement Framework V1 | V1.0.0 | Defined |

## Version Rules
- Version changes must not modify Product Repository or Product Objects schemas.
- Version changes must not create workflow, capability, engine, runtime, agent, or automation.
- Deprecated rules must remain traceable for older product records.
- Release validation rule changes require explicit Product R&D approval.
