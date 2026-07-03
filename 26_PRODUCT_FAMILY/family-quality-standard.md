# Family Quality Standard

## Quality Standard

| Standard | Requirement |
|---|---|
| Traceable | Every family mapping must reference Product ID and SKU identifiers. |
| Stable | Family IDs must remain stable over time. |
| Non-invasive | Family records must not modify Product, SKU, Formula, BOM, Repository, or Objects. |
| Extendable | Families must support reserved sub-families and future products. |
| SKU-compatible | Family mapping must expose Internal SKU and Marketplace SKU relationships. |
| Formula-compatible | Family must group formula logic without redefining formula structure. |
| BOM-compatible | Family must group BOM logic without redefining BOM structure. |
| Listing-compatible | Family must group listing structure without executing listing work. |
| Version-controlled | Family definition and mapping changes must carry version status. |
| Boundary-controlled | Family logic must not create Layer, Workflow, Capability, Engine, Runtime, Agent, or Automation. |

## Review Checks
- Product has exactly one primary family.
- Family has a valid Family ID.
- Family mapping includes Product -> Product Family -> Internal SKU -> Marketplace SKU.
- Reserved sub-families are clearly marked.
- No product object schema is redefined.
- No source Product Library object is modified by family creation.
