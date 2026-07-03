# Supplier Field Mapping V1

## Purpose
Map Supplier Metadata Standard V1 fields to systems and output surfaces.

## System Compatibility Matrix

| Field Group | Repository | Procurement | Cost Model | Compliance | Product Library | Future ERP | Future WMS |
|---|---|---|---|---|---|---|---|
| Identity | Source | Required | Required | Required | Required | Required | Required |
| Commercial | Source | Required | Required | Optional | Referenced | Required | Optional |
| Supply Capability | Source | Required | Required | Optional | Required | Required | Required |
| Quality | Source | Required | Optional | Required | Required | Optional | Optional |
| Procurement | Source | Required | Required | Optional | Referenced | Required | Optional |
| Compliance | Source | Required when applicable | Optional | Required | Required | Required | Required when material flows through warehouse |
| Lifecycle | Source | Required | Required | Required | Required | Required | Required |

## Field-to-System Mapping

| Standard Field | Repository | Procurement | Cost Model | Compliance | Product Library | Future ERP | Future WMS |
|---|---|---|---|---|---|---|
| Supplier ID (Canonical) | Object key | Supplier identity | Supplier reference | Supplier reference | Supplier reference | Vendor ID mapping | Vendor reference |
| Legacy Supplier ID | Migration reference | Traceability | Optional | Traceability | Traceability | Migration reference | Migration reference |
| Supplier Name | Display source | Supplier display | Supplier display | Supplier display | Supplier display | Vendor name | Vendor name |
| Company Name | Legal source | Contract / PO legal name | Optional | Required when compliance applies | Reference | Legal vendor name | Optional |
| Country / Region | Source | Sourcing region | FX / logistics support | Regulatory context | Reference | Country field | Country field |
| Status | Supplier state | Purchase eligibility | Cost eligibility | Compliance eligibility | Supplier visibility | Vendor status | Vendor status |
| Contact | Source | Primary contact | Optional | Optional | Reference | Vendor contact | Optional |
| Email | Source | Contact method | Optional | Optional | Reference | Vendor email | Optional |
| Phone | Source | Contact method | Optional | Optional | Reference | Vendor phone | Optional |
| Currency | Source | Quote currency | Cost currency | Optional | Reference | Currency | Optional |
| Payment Terms | Source | PO / contract terms | Cashflow context | Optional | Reference | Payment terms | Optional |
| Incoterms | Source | Logistics terms | Landed cost context | Optional | Reference | Trade terms | Receiving context |
| Material Scope | Source | Sourcing scope | Cost component scope | Compliance scope | Material mapping | Item-vendor relationship | Item-vendor relationship |
| MOQ | Source | Purchase planning | Cost break / order planning | Optional | Reference | Purchase MOQ | Replenishment MOQ |
| Lead Time | Source | Purchase planning | Inventory planning | Optional | Reference | Vendor lead time | Receiving lead time |
| Production Capacity | Source | Capacity planning | Optional | Optional | Reference | Vendor capacity | Optional |
| Sample Availability | Source | Sample request | Optional | Optional | Product R&D reference | Optional | Optional |
| COA Support | Evidence source | Purchase requirement | Optional | Required when COA applies | Evidence reference | Optional | Receiving QC support |
| Test Report Support | Evidence source | Supplier qualification | Optional | Required when applicable | Evidence reference | Optional | Optional |
| Certification | Evidence source | Supplier qualification | Optional | Required when applicable | Evidence reference | Certification reference | Optional |
| Quality Grade | Quality source | Supplier ranking | Risk factor | Compliance context | Reference | Vendor rating | Vendor rating |
| Audit Status | Quality source | Approval control | Optional | Required for approved supplier | Reference | Vendor audit status | Optional |
| Price Version | Price source | Quote control | Primary cost input | Optional | Reference | Vendor price version | Optional |
| Quotation Date | Price source | Quote control | Cost validity | Optional | Reference | Quote date | Optional |
| Valid Until | Price source | Quote validity | Cost validity | Optional | Reference | Quote expiry | Optional |
| Preferred Supplier | Supplier role | Sourcing priority | Cost planning priority | Optional | Reference | Preferred vendor flag | Preferred vendor flag |
| Backup Supplier | Supplier role | Risk fallback | Cost scenario support | Optional | Reference | Backup vendor flag | Backup vendor flag |
| Regulatory Status | Compliance source | Purchase eligibility | Optional | Primary compliance field | Reference | Compliance status | Receiving compliance status |
| Country of Origin | Compliance source | Sourcing / customs | Landed cost support | Required | Reference | COO | COO |
| Export Qualification | Compliance source | Export check | Optional | Required when cross-border applies | Reference | Export doc reference | Receiving doc reference |
| Restricted Material Declaration | Compliance source | Purchase blocker control | Optional | Required when applicable | Reference | Restricted material flag | Restricted material flag |
| Lifecycle | Object state | Purchase eligibility | Cost eligibility | Compliance eligibility | Visibility | Vendor lifecycle | Vendor lifecycle |

## Supplier to Material Mapping Rule
Supplier must map to Raw Material, Packaging Material, or Service scope.

BOM and Formula should reference Material IDs. Product should not directly bind Supplier as a product dependency.

## Cost Model Mapping Rule
Cost Model may use supplier price data only when:
- Supplier ID is valid.
- Material Scope includes the target material or component.
- Price Version exists.
- Quotation Date exists.
- Valid Until is active or explicitly accepted.
- Currency is defined.

Missing price data must not be treated as zero cost.

## Future ERP / WMS Mapping Rules
- ERP Vendor Code is reserved and may map to Supplier ID when ERP is enabled.
- WMS Vendor Code is reserved and may map to Supplier ID when WMS requires vendor receiving records.
- If ERP/WMS creates separate vendor codes, they must reference Supplier ID.

## Deprecated Mapping

| Deprecated Field / Use | Replacement |
|---|---|
| Supplier name used as Supplier ID | Supplier ID + Supplier Name |
| Free-text MOQ | MOQ numeric value + unit |
| Free-text lead time | Lead Time in days + basis |
| Unversioned quote | Price Version + Quotation Date + Valid Until |
| Supplier directly bound to Product | Supplier -> Material Mapping |

## Acceptance Statement
Supplier Metadata Standard V1 can serve as a unified field standard for Repository, Procurement, Cost Model, Compliance, Product Library, and future ERP/WMS.

## Boundary
This mapping only aligns Supplier metadata fields. It does not modify AIOS Core, Platform, Governance, Repository architecture, or Supplier Object hierarchy.
