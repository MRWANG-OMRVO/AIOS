# Formula Field Mapping V1

## Purpose
Map Formula Metadata Standard V1 fields to systems and output surfaces.

## System Compatibility Matrix

| Field Group | Repository | Product Library | Official Website | Amazon Ingredients | Packaging Ingredients | Compliance | Future AI Factory |
|---|---|---|---|---|---|---|---|
| Identity | Source | Required | Hidden / admin | Hidden / admin | Hidden / admin | Required | Required |
| Composition | Source | Required | Ingredient display | Ingredient source | Ingredient declaration source | Required | Required |
| Manufacturing | Source | Required for production | Hidden | Hidden | Optional / hidden | Review support | Process prompt context |
| Technical | Source | Required | Product details subset | Product details subset | Optional | Required | Technical prompt context |
| Compliance | Source | Required | Claim guardrail | Claim guardrail | Label guardrail | Required | Guardrail |
| Lifecycle | Source | Required | Publication eligibility | Listing eligibility | Label release eligibility | Required | Eligibility |

## Field-to-System Mapping

| Standard Field | Repository | Product Library | Official Website | Amazon Ingredients | Packaging Ingredients | Compliance | Future AI Factory |
|---|---|---|---|---|---|---|---|
| Formula ID (Canonical) | Object key | Required | Hidden/admin | Hidden/admin | Hidden/admin | Formula reference | Context ID |
| Legacy Formula ID | Migration reference | Traceability | Hidden/admin | Hidden/admin | Hidden/admin | Traceability | Context |
| Product ID | Product reference | Required | Hidden/admin | Hidden/admin | Hidden/admin | Product reference | Context |
| SKU ID / Internal SKU | SKU reference | Required when SKU-specific | Hidden/admin | Variation support | Optional | SKU compliance context | Context |
| Formula Revision | Release-bound formula | Required | Hidden/admin | Hidden/admin | Hidden/admin | Required | Context version |
| Version | Version control | Required | Hidden/admin | Hidden/admin | Hidden/admin | Required | Context version |
| Status | Formula state | Required | Publication eligibility | Listing eligibility | Label eligibility | Required | Eligibility |
| Ingredient Name | Composition source | Required | Ingredient display | Ingredient display | Ingredient declaration | Required | Ingredient prompt |
| INCI Name | Regulatory name | Required when applicable | Ingredient display if applicable | Ingredient display if applicable | Ingredient declaration if applicable | Required when applicable | Ingredient prompt |
| Material ID | Raw material reference | Required | Hidden/admin | Hidden/admin | Hidden/admin | Required | Technical context |
| Percentage | Composition source | Required | Usually hidden or grouped | Usually hidden | Usually hidden unless required | Required | Technical context |
| Function | Function source | Required | Benefit / ingredient explanation | Benefit support | Not usually printed | Required | Claim context |
| Phase | Manufacturing source | Required when multi-phase | Hidden | Hidden | Hidden | Review support | Process context |
| Processing Order | Manufacturing source | Recommended | Hidden | Hidden | Hidden | Review support | Process context |
| Mixing Procedure | Manufacturing source | Production reference | Hidden | Hidden | Hidden | Review support | Process prompt |
| Temperature | Manufacturing source | Production reference | Hidden | Hidden | Hidden | Quality review | Process prompt |
| Mixing Time | Manufacturing source | Production reference | Hidden | Hidden | Hidden | Quality review | Process prompt |
| Filling Method | Manufacturing / packaging source | Production reference | Hidden | Hidden | Optional packaging context | Review support | Process prompt |
| Yield | Cost / production source | Production reference | Hidden | Hidden | Hidden | Review support | Cost context |
| Batch Size | Production source | Production reference | Hidden | Hidden | Hidden | Review support | Process context |
| Appearance | Technical source | Required | Product details | Product details | Optional | Required | Visual / technical prompt |
| Color | Technical source | Recommended | Product details | Product details | Optional | Review support | Visual prompt |
| Odor | Technical source | Recommended | Product details | Product details | Optional | Review support | Sensory prompt |
| pH | Technical source | Required when applicable | Product details if relevant | Product details if relevant | Optional | Required when applicable | Technical context |
| Moisture / Water Activity | Technical source | Required when applicable | Product details if approved | Product details if approved | Optional | Required when applicable | Technical context |
| Stability | Evidence source | Required for release | Hidden or public if approved | Hidden | Hidden | Required | Evidence context |
| Ingredient Compliance | Compliance source | Required | Claim guardrail | Claim guardrail | Label guardrail | Required | Guardrail |
| Restricted Substance | Compliance source | Required when applicable | Hidden | Hidden | Hidden | Required when applicable | Guardrail |
| Claims Support | Evidence source | Required when claims apply | Claim guardrail | Claim guardrail | Claim guardrail | Required | Guardrail |
| COA Reference | Evidence source | Required when applicable | Download if public | Compliance support | Not usually printed | Required when applicable | Evidence context |
| Test Report Reference | Evidence source | Required when applicable | Download if public | Compliance support | Not usually printed | Required when applicable | Evidence context |
| Lifecycle | Object state | Required | Publication eligibility | Listing eligibility | Label release eligibility | Required | Eligibility |

## Formula Type Coverage

| Formula Type | Required Mapping Notes |
|---|---|
| Single-ingredient dry product | Ingredient Name, Material ID, Percentage, Function, Moisture / Water Activity, COA, Test Report where applicable. |
| Water-based or hydrosol spray | INCI where applicable, pH where applicable, phase, preservation system, filling method, stability. |
| Mother liquid / intermediate | Phase, batch size, yield, density if used, material percentages, processing order. |
| Cosmetic or topical formula | INCI, restricted substance, claims support, pH, stability, test reports. |
| Food or pet treat formula | Ingredient declaration, moisture / water activity, COA, shelf-life or stability support, claims support. |

## Reserved Mapping

| Reserved Field | Future Use |
|---|---|
| Manufacturing Site | Factory or production site integration. |
| Equipment ID | Manufacturing equipment binding. |
| Process Validation ID | Validated production process. |
| Tolerance Range | Ingredient tolerance control. |
| Density | Weight-volume conversion and fill control. |

## Deprecated Mapping

| Deprecated Field / Use | Replacement |
|---|---|
| Formula version without revision | Formula Revision |
| Free-text ingredient list without Material ID | Ingredient Name + Material ID + Percentage |
| Supplier as formula component | Material ID + Supplier Material Mapping |
| Unstructured manufacturing note | Mixing Procedure, Temperature, Mixing Time, Filling Method, Yield, Batch Size |

## Acceptance Statement
Formula Metadata Standard V1 can serve as a unified field standard for Repository, Product Library, Official Website ingredient display, Amazon Ingredients, Packaging Ingredients, Compliance, and future AI Factory use.

## Boundary
This mapping only aligns Formula metadata fields. It does not modify AIOS Core, Platform, Governance, Repository architecture, or Formula Object hierarchy.
