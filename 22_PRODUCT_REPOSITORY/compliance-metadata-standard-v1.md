# Compliance Metadata Standard V1

## Purpose
Compliance Metadata Standard V1 is the official field standard for Compliance Object metadata.

It allows Repository, Product Library, Official Website, Amazon, Walmart reserved use, Packaging, Quality, and future ERP / QMS systems to reference one shared compliance metadata definition.

## Scope
This standard defines Compliance Object fields only.

It does not modify Repository architecture, Compliance Object hierarchy, AIOS Core, Platform, Governance, Layer, Framework, or Engine.

Compliance metadata manages regulatory scope, evidence references, claim approval, packaging compliance, marketplace compliance, and lifecycle status. COA, SDS, Test Report, and Certificate are referenced as evidence or document objects; this standard does not store files directly.

## Field Requirement Types
| Type | Meaning |
|---|---|
| Required | Must exist for an approved compliance record. |
| Recommended | Strongly recommended for publication, marketplace, packaging, or quality readiness. |
| Reserved | Reserved for future marketplace, ERP, QMS, or certification system use. |
| Deprecated | Should not be used for new compliance records. |

## 1. Identity

| Field | Requirement | Description |
|---|---|---|
| Compliance ID (Canonical) | Required | Canonical Compliance Object identifier. |
| Product ID | Required | Product reference bound to the compliance record. |
| SKU ID | Required when SKU-specific rules apply | SKU reference bound to the compliance record. |
| Compliance Version | Required | Independent compliance version. |
| Status | Required | Compliance record status. |

## 2. Regulatory

| Field | Requirement | Description |
|---|---|---|
| Country / Region | Required | Country, region, or market where the compliance rule applies. |
| Applicable Regulation | Required when known or required | Regulation, standard, policy, or marketplace rule reference. |
| Product Category | Required | Regulatory product category. |
| Regulatory Scope | Required | Scope of compliance review, such as formula, label, claim, packaging, listing, or release. |

## 3. Certification

| Field | Requirement | Description |
|---|---|---|
| COA | Required when material or batch COA applies | Certificate of analysis reference ID. |
| SDS | Required when safety data sheet applies | Safety data sheet reference ID. |
| Test Report | Required when safety, quality, or claims require testing | Lab or test report reference ID. |
| Laboratory | Recommended / required when test report applies | Laboratory identity or reference. |
| Certificate | Recommended / required when certification applies | Certification reference ID. |
| Certificate Version | Recommended / required when certificate applies | Version of referenced certificate. |

## 4. Claims

| Field | Requirement | Description |
|---|---|---|
| Marketing Claims | Required when public claims are used | Customer-facing claims for website, listing, packaging, or ads. |
| Technical Claims | Required when technical claims are used | Technical, performance, nutrition, composition, or quality claims. |
| Evidence Reference | Required for every claim | Evidence ID or document reference supporting each claim. |
| Approval Status | Required | Claim approval state. |

## 5. Packaging Compliance

| Field | Requirement | Description |
|---|---|---|
| Label Compliance | Required before packaging or listing release | Label review status and reference. |
| Warning Requirement | Required when warning applies | Required warnings, caution statements, or usage restrictions. |
| Recycling Requirement | Recommended / required where applicable | Recycling, disposal, resin code, or packaging environmental requirement. |
| Barcode Requirement | Required when barcode or marketplace label applies | UPC, GTIN, FNSKU, or barcode rule requirement. |
| Transparency Requirement | Recommended / required where applicable | Amazon Transparency or packaging visibility requirement. |

## 6. Marketplace Compliance

| Field | Requirement | Description |
|---|---|---|
| Amazon Compliance | Required when Amazon applies | Amazon listing, category, FBA, claim, and label compliance status. |
| Walmart Compliance | Reserved | Reserved for Walmart marketplace compliance. |
| Shopify Compliance | Reserved | Reserved for Shopify channel compliance. |
| TikTok Shop Compliance | Reserved | Reserved for TikTok Shop compliance. |

## 7. Lifecycle

| Field | Requirement | Description |
|---|---|---|
| Draft | Required state | Compliance record is being prepared. |
| Review | Required state | Compliance record is under review. |
| Approved | Required state | Compliance record is approved for controlled use. |
| Released | Required state | Compliance record is released for publication, packaging, listing, or product release. |
| Deprecated | Required state | Compliance version is no longer used for new release. |
| Archived | Required state | Compliance record retained for traceability. |

## Version and Relationship Rules
- Compliance Version is managed independently from Product Version, SKU Version, Formula Revision, BOM Revision, and Packaging Version.
- One Product may reference multiple Compliance Versions for different countries, regions, product categories, marketplace rules, or release periods.
- One Compliance Version may apply to one Product, one SKU, multiple SKUs, or a defined product family when scope explicitly permits it.
- Product, SKU, Packaging, Listing, and Release records must reference the applicable Compliance Version when compliance applies.

## Evidence Binding Rules
- Every Marketing Claim must bind to at least one Evidence Reference before approval.
- Every Technical Claim must bind to at least one Evidence Reference before approval.
- Evidence Reference may point to COA, SDS, Test Report, Laboratory result, Certificate, Specification, Formula Revision, or other approved evidence object.
- Claims without Evidence Reference must remain Review or Blocked and must not be published.
- COA, SDS, Test Report, and Certificate are references only; raw files must be stored in the approved document or asset system.

## Reserved Fields

| Field | Purpose |
|---|---|
| Walmart Compliance | Future Walmart marketplace compliance. |
| Shopify Compliance | Future Shopify channel compliance. |
| TikTok Shop Compliance | Future TikTok Shop compliance. |
| QMS Case ID | Future quality management system case reference. |
| ERP Compliance Code | Future ERP compliance identity. |
| Regulatory Portal Submission ID | Future regulatory submission reference. |

## Deprecated Fields

| Field / Use | Replacement | Reason |
|---|---|---|
| Claim without evidence | Claim + Evidence Reference | Claims must be evidence-bound. |
| Free-text compliance status | Status + Approval Status | Release and publication require controlled status values. |
| COA file stored inside Compliance metadata | COA reference ID | Evidence files must remain separately managed. |
| SDS file stored inside Compliance metadata | SDS reference ID | Evidence files must remain separately managed. |
| Test report file stored inside Compliance metadata | Test Report reference ID | Evidence files must remain separately managed. |
| Single compliance record for all countries | Compliance Version by country / region / marketplace | Compliance requirements vary by market. |

## Acceptance Coverage
This standard supports:
- Repository
- Product Library
- Official Website
- Amazon
- Packaging
- Quality
- Future ERP/QMS
- Walmart reserved use

## Boundary
This file establishes Compliance Metadata Standard V1 only. It does not modify Repository architecture or Compliance Object hierarchy.
