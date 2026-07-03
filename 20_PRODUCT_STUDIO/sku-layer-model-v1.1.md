# SKU Layer Model V1.1

## SKU Layer Model
Product Studio V1.1 separates SKU into two layers.

## Internal SKU
Internal SKU is used by production, BOM, warehouse, supply chain, and AIOS internal systems.

| Canonical Product ID | Internal SKU | Legacy SKU | Use |
|---|---|---|---|
| PRD-OMR-FDT-0001 | OMR-FDT-01A-80A | FD-01-80 | 80g freeze-dried chicken treat |
| PRD-OMR-CNS-0001 | OMR-CNS-01A-50A | NP-01-50 | 50ml catnip spray |

## Marketplace SKU
Marketplace SKU maps to Internal SKU and is channel-specific.

| Internal SKU | Marketplace | Marketplace SKU | Status |
|---|---|---|---|
| OMR-FDT-01A-80A | Amazon US | OMR-FDT-01A-80A-AMZ-US-20260701 | Active Go Live mapping |
| OMR-FDT-01A-80A | Walmart | Reserved | Future channel |
| OMR-FDT-01A-80A | TikTok | Reserved | Future channel |
| OMR-FDT-01A-80A | Shopify | Reserved | Future channel |
| OMR-CNS-01A-50A | Amazon US | NP-01-50 | Legacy marketplace mapping, pending V1.1 Go Live SKU generation |
| OMR-CNS-01A-50A | Walmart | Reserved | Future channel |
| OMR-CNS-01A-50A | TikTok | Reserved | Future channel |
| OMR-CNS-01A-50A | Shopify | Reserved | Future channel |

## SKU Rules
- Product and BOM must use Internal SKU.
- Marketplace SKU must never be used as BOM or production identity.
- Marketplace SKU must map back to exactly one Internal SKU.
- One Internal SKU may have multiple Marketplace SKUs across channels.
