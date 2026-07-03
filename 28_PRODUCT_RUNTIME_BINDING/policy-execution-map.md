# Policy Execution Map

## Policy Execution Mapping
Governance Policy -> Enforcement Rule -> Runtime Hook -> Execution Action

## Mapping Table

| Governance Policy Area | Enforcement Rule | Runtime Hook | Execution Action |
|---|---|---|---|
| Product identity governance | Product ID and Product Family validation | Product Create Hook | Continue, Pause, or Block product creation |
| SKU governance | SKU Naming Validation | SKU Create Hook | Continue, Pause, or Block SKU registration |
| Formula governance | Formula Validation | Formula Review Hook | Continue, Pause, or Block formula commit |
| Material governance | Formula and BOM material validation | Formula Review Hook / BOM Review Hook | Continue, Pause, or Block formula or BOM commit |
| BOM governance | BOM Validation | BOM Review Hook | Continue, Pause, or Block BOM commit |
| Specification governance | Specification validation | Specification Review Hook | Continue, Pause, or Block specification commit |
| Packaging governance | Packaging Validation | Packaging Hook | Continue, Pause, or Block packaging commit |
| Listing governance | Listing Validation | Listing Hook | Continue, Pause, or Block listing publish |
| Compliance governance | Compliance Validation | Compliance Hook | Continue, Pause, or Block compliance commit |
| Release governance | Release Validation | Release Hook | Continue release or block release |

## Policy Execution Rules
- Runtime Binding references Governance Policy areas; it does not modify Governance Center.
- Runtime Binding references Enforcement Rule definitions; it does not modify Product Enforcement.
- Execution Action must be logged and returned to Product Pipeline.
