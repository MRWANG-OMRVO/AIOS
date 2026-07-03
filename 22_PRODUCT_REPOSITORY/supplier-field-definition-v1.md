# Supplier Field Definition V1

## Purpose
Define official Supplier Object field definitions, data type guidance, requirement level, and primary users.

## Field Definition Table

| Group | Field | Requirement | Type | Primary Users | Definition |
|---|---|---|---|---|---|
| Identity | Supplier ID (Canonical) | Required | Text / ID | Repository, Product Library, ERP | Canonical Supplier Object identifier. |
| Identity | Legacy Supplier ID | Recommended | Text / ID | Repository, migration, traceability | Historical supplier identifier. |
| Identity | Supplier Name | Required | Text | Procurement, Product Library | Short supplier display name. |
| Identity | Company Name | Required | Text | Procurement, Compliance, Finance | Legal company name. |
| Identity | Country / Region | Required | Text / country | Procurement, Compliance, WMS | Supplier country or region. |
| Identity | Status | Required | Enum | Repository, Procurement, ERP | Supplier status. |
| Commercial | Contact | Required | Text | Procurement | Primary contact person or contact role. |
| Commercial | Email | Recommended / required for active procurement | Email | Procurement | Primary supplier email. |
| Commercial | Phone | Recommended | Text | Procurement | Primary supplier phone. |
| Commercial | Currency | Required for quotation and cost | Currency code | Procurement, Cost Model, ERP | Transaction or quote currency. |
| Commercial | Payment Terms | Required before purchase release | Text / controlled value | Procurement, Finance | Payment terms. |
| Commercial | Incoterms | Recommended / required for international trade | Enum | Procurement, Logistics | Trade terms. |
| Supply Capability | Material Scope | Required | Structured list | Repository, Product Library, Procurement | Materials, packaging, or services supplied. |
| Supply Capability | MOQ | Required for purchase readiness | Number + unit | Procurement, Cost Model, ERP | Minimum order quantity. |
| Supply Capability | Lead Time | Required for purchase readiness | Days | Procurement, WMS, ERP | Purchase order to delivery lead time. |
| Supply Capability | Production Capacity | Recommended | Quantity + period | Procurement, Planning | Supplier production capacity. |
| Supply Capability | Sample Availability | Recommended | Boolean / structured details | Product R&D, Procurement | Sample support, sample MOQ, and sample lead time. |
| Quality | COA Support | Required when material requires COA | Boolean / structured value | Compliance, Quality, Product Library | COA support and lot-level evidence. |
| Quality | Test Report Support | Recommended / required when applicable | Boolean / document reference | Compliance, Quality | Supplier-supported test report availability. |
| Quality | Certification | Recommended / required when applicable | Document ID list | Compliance, Procurement | Supplier certifications. |
| Quality | Quality Grade | Recommended | Enum / score | Quality, Procurement | Internal supplier quality grade. |
| Quality | Audit Status | Recommended / required for approved suppliers | Enum / date | Quality, Procurement | Audit state and review date. |
| Procurement | Price Version | Required before cost calculation | Text / ID | Cost Model, Procurement | Versioned quote or price record. |
| Procurement | Quotation Date | Required before cost calculation | Date | Cost Model, Procurement | Date quote was issued. |
| Procurement | Valid Until | Recommended / required for active quote | Date | Cost Model, Procurement | Quote expiration date. |
| Procurement | Preferred Supplier | Recommended | Boolean | Procurement, Planning | Preferred supplier flag. |
| Procurement | Backup Supplier | Recommended | Boolean | Procurement, Risk | Backup supplier flag. |
| Compliance | Regulatory Status | Required when applicable | Enum / text | Compliance | Regulatory readiness. |
| Compliance | Country of Origin | Required | Text / country | Compliance, Customs, Marketplace | Country of origin for supplied materials. |
| Compliance | Export Qualification | Recommended / required for cross-border trade | Text / document ID | Compliance, Logistics | Export qualification or documents. |
| Compliance | Restricted Material Declaration | Required when applicable | Document ID / declaration | Compliance | Restricted substance or material declaration. |
| Lifecycle | Lifecycle | Required | Enum | Repository, Procurement | Draft, Review, Approved, Active, Suspended, Archived. |
| Lifecycle | Review Status | Required | Enum / text | Product R&D, Procurement | Supplier review status and owner. |
| Lifecycle | Last Review Date | Recommended | Date | Quality, Procurement | Last supplier review date. |
| Lifecycle | Next Review Date | Recommended | Date | Quality, Procurement | Next supplier review date. |

## Requirement Summary

### Required
Supplier ID (Canonical), Supplier Name, Company Name, Country / Region, Status, Contact, Material Scope, Lifecycle.

### Required When Applicable
Email, Currency, Payment Terms, Incoterms, MOQ, Lead Time, COA Support, Test Report Support, Certification, Audit Status, Price Version, Quotation Date, Valid Until, Regulatory Status, Country of Origin, Export Qualification, Restricted Material Declaration.

### Recommended
Legacy Supplier ID, Phone, Production Capacity, Sample Availability, Quality Grade, Preferred Supplier, Backup Supplier, Last Review Date, Next Review Date.

### Reserved
ERP Vendor Code, WMS Vendor Code, Supplier Portal ID, Bank Account Token, Insurance Document ID.

### Deprecated
Supplier name as Supplier ID, free-text MOQ, free-text lead time, unversioned quote, supplier directly bound to Product.

## Boundary
This file defines Supplier fields only and does not change Repository architecture, Supplier Object hierarchy, or system modules.
