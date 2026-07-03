# Supplier Metadata Standard V1

## Purpose
Supplier Metadata Standard V1 is the official field standard for Supplier Object metadata.

It allows Repository, Product Library, Procurement, Cost Model, Compliance, and future ERP / WMS systems to reference one shared supplier metadata definition.

## Scope
This standard defines Supplier Object fields only.

It does not modify Repository architecture, Supplier Object hierarchy, AIOS Core, Platform, Governance, Layer, Framework, or Engine.

## Field Requirement Types
| Type | Meaning |
|---|---|
| Required | Must exist for an approved supplier record. |
| Recommended | Strongly recommended for procurement, quality, cost, or compliance completeness. |
| Reserved | Reserved for future procurement, ERP, WMS, or supplier portal use. |
| Deprecated | Should not be used for new supplier records. |

## 1. Identity

| Field | Requirement | Description |
|---|---|---|
| Supplier ID (Canonical) | Required | Canonical Supplier Object identifier. |
| Legacy Supplier ID | Recommended when migrated | Historical supplier identifier. |
| Supplier Name | Required | Short supplier display name. |
| Company Name | Required | Legal company name. |
| Country / Region | Required | Supplier country or operating region. |
| Status | Required | Supplier commercial and operational status. |

## 2. Commercial

| Field | Requirement | Description |
|---|---|---|
| Contact | Required | Primary business contact. |
| Email | Recommended / required for active procurement | Primary supplier email. |
| Phone | Recommended | Primary supplier phone. |
| Currency | Required for quotation and cost | Quote and transaction currency. |
| Payment Terms | Required before purchase release | Payment terms, such as prepaid, net terms, or deposit balance. |
| Incoterms | Recommended / required for international trade | Trade terms such as EXW, FOB, CIF, DDP. |

## 3. Supply Capability

| Field | Requirement | Description |
|---|---|---|
| Material Scope | Required | Materials, packaging, or services supplied. |
| MOQ | Required for purchase readiness | Minimum order quantity with unit. |
| Lead Time | Required for purchase readiness | Days from purchase order confirmation to delivery. |
| Production Capacity | Recommended | Supplier capacity by period and unit. |
| Sample Availability | Recommended | Sample availability, sample MOQ, and sample lead time. |

## 4. Quality

| Field | Requirement | Description |
|---|---|---|
| COA Support | Required when material requires COA | Whether COA can be supplied and by which lot level. |
| Test Report Support | Recommended / required when claims or safety require testing | Supplier-supported test reports. |
| Certification | Recommended / required when applicable | Certification references. |
| Quality Grade | Recommended | Internal quality grade or supplier classification. |
| Audit Status | Recommended / required for approved suppliers | Audit state, audit date, and next review date. |

## 5. Procurement

| Field | Requirement | Description |
|---|---|---|
| Price Version | Required before cost calculation | Versioned quote or price record. |
| Quotation Date | Required before cost calculation | Date of quote. |
| Valid Until | Recommended / required for active quote | Quote expiration date. |
| Preferred Supplier | Recommended | Whether supplier is preferred for a material or component. |
| Backup Supplier | Recommended | Whether supplier is a backup supplier. |

## 6. Compliance

| Field | Requirement | Description |
|---|---|---|
| Regulatory Status | Required when supplier materials affect compliance | Supplier or material regulatory readiness. |
| Country of Origin | Required for material traceability and customs | Country of origin for supplied material. |
| Export Qualification | Recommended / required for cross-border trade | Export eligibility or export document status. |
| Restricted Material Declaration | Required when applicable | Declaration for restricted substances or restricted materials. |

## 7. Lifecycle

| Field | Requirement | Description |
|---|---|---|
| Draft | Required state | Supplier record is being prepared. |
| Review | Required state | Supplier is under review. |
| Approved | Required state | Supplier is approved for controlled use. |
| Active | Required state | Supplier is active for purchasing or material mapping. |
| Suspended | Required state | Supplier is temporarily blocked or under issue review. |
| Archived | Required state | Supplier retained for historical traceability. |

## Reserved Fields

| Field | Purpose |
|---|---|
| ERP Vendor Code | Future ERP supplier identity. |
| WMS Vendor Code | Future WMS vendor identity where applicable. |
| Supplier Portal ID | Future supplier portal integration. |
| Bank Account Token | Future secure payment reference, not raw bank data. |
| Insurance Document ID | Future risk and compliance evidence. |

## Deprecated Fields

| Field / Use | Replacement | Reason |
|---|---|---|
| Supplier name as Supplier ID | Supplier ID + Supplier Name | Supplier identity must be stable and unique. |
| Free-text MOQ | MOQ numeric value + unit | Procurement and cost planning require structured MOQ. |
| Free-text lead time | Lead Time days + lead time basis | Supply planning requires standardized lead time. |
| Unversioned quote | Price Version + Quotation Date + Valid Until | Cost model requires versioned price records. |
| Supplier directly bound to Product | Supplier -> Material Mapping | BOM and formula should reference materials, not suppliers directly. |

## Acceptance Coverage
This standard supports:
- Repository
- Procurement
- Cost Model
- Compliance
- Product Library
- Future ERP/WMS

## Boundary
This file establishes Supplier Metadata Standard V1 only. It does not modify Repository architecture or Supplier Object hierarchy.
