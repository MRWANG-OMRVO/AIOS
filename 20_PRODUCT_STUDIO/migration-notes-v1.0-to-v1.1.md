# Migration Notes V1.0 to V1.1

## Migration Notes
V1.1 is a structural stabilization patch. It does not delete V1.0 product records and does not rename existing folders.

## Migration Table

| V1.0 Element | V1.1 Element | Migration Method |
|---|---|---|
| Product-000001 | PRD-OMR-FDT-0001 | Add canonical ID mapping and keep legacy ID. |
| Product-000002 | PRD-OMR-CNS-0001 | Add canonical ID mapping and keep legacy ID. |
| Product family optional mapping | Product family mandatory mapping | Enforce family reference table. |
| Mixed SKU usage | Internal SKU plus Marketplace SKU | Introduce SKU layer model. |
| FOR-Product-000001-V1 | FOR-PRD-OMR-FDT-0001-REV-A | Add formula revision alias. |
| FOR-Product-000002-V2 | FOR-PRD-OMR-CNS-0001-REV-B | Add formula revision alias. |
| Supplier tied in product context | Supplier -> Raw Material Mapping | BOM references materials only. |
| Product with deliverables mixed | Product Layer plus Deliverable Layer | Packaging, Listing, Compliance, Release treated as deliverables. |

## Migration Rules
- Do not delete existing Product Library files.
- Do not change Product Repository V1 or Product Objects V1 schemas.
- Do not create Repository V2 structures in this patch.
- Use V1.1 IDs for new forward-facing references.
- Keep V1.0 IDs as traceability aliases.

## Multi-Brand Extension
The ID pattern supports additional brands by replacing the brand segment.

| Brand | Example |
|---|---|
| OMRVO | PRD-OMR-FDT-0001 |
| GMAVO | PRD-GMV-FDT-0001 |

## Multi-Platform Extension
Marketplace SKU remains channel-specific while Internal SKU remains stable.

| Platform | Example Pattern |
|---|---|
| Amazon | `{INTERNAL-SKU}-AMZ-US-{DATE}` |
| Walmart | `{INTERNAL-SKU}-WMT-US-{DATE}` |
| TikTok | `{INTERNAL-SKU}-TT-US-{DATE}` |
| Shopify | `{INTERNAL-SKU}-SHP-US-{DATE}` |
