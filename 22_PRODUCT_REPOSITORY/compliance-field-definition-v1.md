# Compliance Field Definition V1

## Purpose
Define official Compliance Object field definitions, data type guidance, requirement level, and primary users.

## Field Definition Table

| Group | Field | Requirement | Type | Primary Users | Definition |
|---|---|---|---|---|---|
| Identity | Compliance ID (Canonical) | Required | Text / ID | Repository, Product Library, Compliance | Canonical Compliance Object identifier. |
| Identity | Product ID | Required | Object ID | Repository, Product Library, Website | Product reference. |
| Identity | SKU ID | Required when SKU-specific rules apply | Object ID | Amazon, Packaging, Product Library | SKU reference for SKU-specific compliance. |
| Identity | Compliance Version | Required | Version | Repository, Compliance, Release | Independent compliance version. |
| Identity | Status | Required | Enum | Repository, Compliance, Quality | Compliance status. |
| Regulatory | Country / Region | Required | Text / country | Compliance, Marketplace, Website | Market or region where rule applies. |
| Regulatory | Applicable Regulation | Required when known or required | Text / reference ID | Compliance, Quality | Regulation, standard, policy, or marketplace rule. |
| Regulatory | Product Category | Required | Controlled text | Compliance, Marketplace | Regulatory product category. |
| Regulatory | Regulatory Scope | Required | Structured list | Compliance, Packaging, Listing | Scope of compliance review. |
| Certification | COA | Required when applicable | Evidence ID / Document ID | Compliance, Quality, Supplier | Certificate of analysis reference. |
| Certification | SDS | Required when applicable | Evidence ID / Document ID | Compliance, Website, Quality | Safety data sheet reference. |
| Certification | Test Report | Required when applicable | Evidence ID / Document ID | Compliance, Quality, Release | Lab or test report reference. |
| Certification | Laboratory | Recommended / required when test report applies | Lab ID / text | Compliance, Quality | Laboratory identity or reference. |
| Certification | Certificate | Recommended / required when applicable | Certificate ID / Document ID | Compliance, Product Library | Certification reference. |
| Certification | Certificate Version | Recommended / required when certificate applies | Version | Compliance, Quality | Referenced certificate version. |
| Claims | Marketing Claims | Required when public claims are used | Structured list | Website, Amazon, Packaging | Customer-facing claims. |
| Claims | Technical Claims | Required when technical claims are used | Structured list | Compliance, Quality, Listing | Technical or measurable claims. |
| Claims | Evidence Reference | Required for every claim | Evidence ID list | Compliance, Quality, Release | Evidence supporting each claim. |
| Claims | Approval Status | Required | Enum | Compliance, Website, Amazon | Claim approval status. |
| Packaging Compliance | Label Compliance | Required before release | Status / review reference | Packaging, Compliance | Label compliance review state. |
| Packaging Compliance | Warning Requirement | Required when applicable | Structured text | Packaging, Website, Marketplace | Required warning or restriction. |
| Packaging Compliance | Recycling Requirement | Recommended / required where applicable | Text / symbol reference | Packaging, Compliance | Recycling or disposal requirement. |
| Packaging Compliance | Barcode Requirement | Required when barcode applies | Structured text | Packaging, Amazon, WMS | Barcode, UPC, GTIN, FNSKU, or placement requirement. |
| Packaging Compliance | Transparency Requirement | Recommended / required where applicable | Boolean / text | Amazon, Packaging, Compliance | Amazon Transparency or visibility requirement. |
| Marketplace Compliance | Amazon Compliance | Required when Amazon applies | Status / checklist | Amazon, Product Library, Compliance | Amazon category, listing, claim, FBA, and label compliance state. |
| Marketplace Compliance | Walmart Compliance | Reserved | Status / checklist | Future Walmart | Reserved Walmart compliance state. |
| Marketplace Compliance | Shopify Compliance | Reserved | Status / checklist | Future Shopify | Reserved Shopify compliance state. |
| Marketplace Compliance | TikTok Shop Compliance | Reserved | Status / checklist | Future TikTok Shop | Reserved TikTok Shop compliance state. |
| Lifecycle | Lifecycle | Required | Enum | Repository, Compliance | Draft, Review, Approved, Released, Deprecated, Archived. |
| Lifecycle | Review Status | Required | Enum / text | Compliance, Quality | Compliance review status and owner. |
| Lifecycle | Approval Date | Recommended when approved | Date | Compliance, Product Library | Compliance approval date. |
| Lifecycle | Release Date | Recommended when released | Date | Release, Product Library | Compliance release date. |
| Lifecycle | Deprecation Date | Recommended when deprecated | Date | Repository, Compliance | Date compliance version was deprecated. |

## Requirement Summary

### Required
Compliance ID (Canonical), Product ID, Compliance Version, Status, Country / Region, Product Category, Regulatory Scope, Evidence Reference for every claim, Approval Status, Label Compliance, Amazon Compliance when Amazon applies, Lifecycle, Review Status.

### Required When Applicable
SKU ID, Applicable Regulation, COA, SDS, Test Report, Laboratory, Certificate, Certificate Version, Marketing Claims, Technical Claims, Warning Requirement, Recycling Requirement, Barcode Requirement, Transparency Requirement.

### Recommended
Approval Date, Release Date, Deprecation Date.

### Reserved
Walmart Compliance, Shopify Compliance, TikTok Shop Compliance, QMS Case ID, ERP Compliance Code, Regulatory Portal Submission ID.

### Deprecated
Claim without evidence, free-text compliance status, COA file stored inside Compliance metadata, SDS file stored inside Compliance metadata, Test Report file stored inside Compliance metadata, single compliance record for all countries.

## Boundary
This file defines Compliance fields only and does not change Repository architecture, Compliance Object hierarchy, or system modules.
