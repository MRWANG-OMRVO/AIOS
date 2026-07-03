# External System Layer

## Purpose

Describe external system reference rules for AIOS Enterprise V2.0.

This is a descriptive area. It does not create a new Layer.

## External Systems

| System | Status | Rule |
|---|---|---|
| Official Website | Current / Reference | Must reference Product, Brand, and Digital Asset official data. |
| Amazon | Current / Reference | Must reference official repositories and libraries. |
| Amazon Brand Store | Current / Reference | Must reference Brand Library and Digital Asset Library. |
| Walmart | Reserved | Future integration must reference official repositories and libraries. |
| Shopify | Reserved | Future integration must reference official repositories and libraries. |
| TikTok Shop | Reserved | Future integration must reference official repositories and libraries. |
| ERP | Future | Must integrate with official master data, not create independent product data source. |
| WMS | Future | Must integrate with official master data, not create independent inventory/product source. |
| AI Factory | Future | Must reference official repositories and libraries and must not create independent source of truth. |

## External Reference Flow

```text
Official Repository
-> Official Library
-> Runtime Binding / Export Reference
-> External System
```

## Boundary Confirmation

External systems are reference consumers. They must not become independent official data sources.

