# Compliance Field Mapping V1

## Purpose
Map Compliance Metadata Standard V1 fields to systems and output surfaces.

## System Compatibility Matrix

| Field Group | Repository | Product Library | Official Website | Amazon | Walmart Reserved | Packaging | Quality | Future ERP | Future QMS |
|---|---|---|---|---|---|---|---|---|---|
| Identity | Source | Required | Required | Required | Reserved | Required | Required | Required | Required |
| Regulatory | Source | Required | Display / guardrail | Required | Reserved | Required | Required | Optional | Required |
| Certification | Source | Required when applicable | Download / hidden by visibility | Required when applicable | Reserved | Evidence reference | Required | Optional | Required |
| Claims | Source | Required | Publication guardrail | Listing guardrail | Reserved | Label guardrail | Evidence review | Optional | Required |
| Packaging Compliance | Source | Required | Warning / label display | FBA and listing guardrail | Reserved | Required | Required when applicable | Optional | Required |
| Marketplace Compliance | Source | Required when channel applies | Optional | Required | Reserved | Optional | Optional | Optional | Optional |
| Lifecycle | Source | Required | Publication eligibility | Listing eligibility | Reserved | Release eligibility | Review eligibility | Required | Required |

## Field-to-System Mapping

| Standard Field | Repository | Product Library | Official Website | Amazon | Walmart Reserved | Packaging | Quality | Future ERP | Future QMS |
|---|---|---|---|---|---|---|---|---|---|
| Compliance ID (Canonical) | Object key | Compliance reference | Compliance reference | Compliance reference | Reserved reference | Compliance reference | Compliance reference | Compliance code mapping | Compliance case reference |
| Product ID | Product link | Product context | Product page context | Product listing context | Reserved | Product label context | Product quality context | Product item link | Product case link |
| SKU ID | SKU link | SKU context | SKU display context | Offer / SKU context | Reserved | SKU label context | SKU quality context | SKU item link | SKU case link |
| Compliance Version | Version source | Required | Publication version | Listing version | Reserved | Label review version | Review version | Version mapping | Version mapping |
| Status | Object state | Visibility | Publication eligibility | Listing eligibility | Reserved | Release eligibility | Review eligibility | Compliance status | Case status |
| Country / Region | Source | Market context | Website market guardrail | Marketplace rule context | Reserved | Label market context | Test context | Country field | Jurisdiction |
| Applicable Regulation | Regulation source | Reference | Hidden / disclosure when approved | Listing guardrail | Reserved | Label guardrail | Required | Optional | Regulation reference |
| Product Category | Category source | Product compliance context | Category guardrail | Amazon category guardrail | Reserved | Label category context | Test category | Item category | Case category |
| Regulatory Scope | Scope source | Required | Publication guardrail | Listing guardrail | Reserved | Label / packaging scope | Test scope | Optional | Case scope |
| COA | Evidence reference | Evidence reference | Download if public | Evidence if required | Reserved | Not usually printed | Required when applicable | Optional | Evidence record |
| SDS | Evidence reference | Evidence reference | Download if public | Evidence if required | Reserved | Not usually printed | Required when applicable | Optional | Evidence record |
| Test Report | Evidence reference | Evidence reference | Hidden or download if approved | Claim / safety support | Reserved | Label support where applicable | Required when applicable | Optional | Evidence record |
| Laboratory | Evidence source | Reference | Optional | Evidence context | Reserved | Optional | Required when test applies | Optional | Lab reference |
| Certificate | Certificate source | Reference | Display / download if approved | Evidence if required | Reserved | Label support where applicable | Required when applicable | Optional | Certificate record |
| Certificate Version | Version source | Reference | Display / download version | Evidence version | Reserved | Label support where applicable | Required when applicable | Optional | Certificate version |
| Marketing Claims | Claim source | Required | Publication source | Listing source | Reserved | Label claim source | Review target | Optional | Claim record |
| Technical Claims | Claim source | Required | Hidden or published when approved | Listing support | Reserved | Label support | Review target | Optional | Claim record |
| Evidence Reference | Evidence binding source | Required | Publication guardrail | Listing guardrail | Reserved | Label guardrail | Primary review field | Optional | Evidence link |
| Approval Status | Claim status | Release guardrail | Publication eligibility | Listing eligibility | Reserved | Label eligibility | Review decision | Optional | Approval status |
| Label Compliance | Label source | Required | Label statement guardrail | FBA / listing guardrail | Reserved | Primary label review field | Review context | Optional | Label case |
| Warning Requirement | Warning source | Required when applicable | Warning display | Listing warning | Reserved | Label warning | Safety review | Optional | Warning case |
| Recycling Requirement | Recycling source | Reference | Optional display | Optional | Reserved | Package mark requirement | Packaging review | Optional | Packaging case |
| Barcode Requirement | Barcode rule source | Reference | Optional | UPC/FNSKU guardrail | Reserved | Barcode zone / print guardrail | Optional | Barcode field | Optional |
| Transparency Requirement | Transparency source | Amazon context | Optional | Transparency guardrail | Reserved | Code / label guardrail | Optional | Optional | Optional |
| Amazon Compliance | Channel compliance source | Amazon release gate | Optional | Primary Amazon compliance field | Reserved | Amazon label guardrail | Optional | Optional | Optional |
| Walmart Compliance | Reserved | Reserved | Reserved | Not used | Reserved primary field | Reserved | Reserved | Reserved | Reserved |
| Shopify Compliance | Reserved | Reserved | Reserved | Not used | Reserved | Reserved | Reserved | Reserved | Reserved |
| TikTok Shop Compliance | Reserved | Reserved | Reserved | Not used | Reserved | Reserved | Reserved | Reserved | Reserved |
| Lifecycle | Object state | Visibility | Publication eligibility | Listing eligibility | Reserved | Release eligibility | Review eligibility | Lifecycle mapping | Case lifecycle |

## Product and Version Relationship Rules
- Product -> Compliance is one-to-many. One Product may reference multiple Compliance Versions.
- Compliance Versions may be separated by country, region, marketplace, product category, claim scope, or release period.
- Compliance Version must be independently controlled and must not be assumed to match Product Version, SKU Version, Formula Revision, BOM Revision, or Packaging Version.
- SKU-specific compliance must reference SKU ID. Product-level compliance may leave SKU ID conditional when the rule applies to the whole product.

## Claim to Evidence Binding Rule
Claims may be used by Official Website, Amazon, Packaging, Product Library, or Quality only when:
- The claim is recorded as Marketing Claim or Technical Claim.
- Evidence Reference exists for the claim.
- Evidence Reference points to an approved or reviewable evidence object.
- Approval Status is Approved or explicitly allowed for draft-only internal use.
- Country / Region and Regulatory Scope are defined.

Claims without evidence must not be released to Website, Amazon, Packaging, or public-facing Product Library surfaces.

## Evidence Reference Rule
COA, SDS, Test Report, Laboratory, Certificate, and Certificate Version are references only.

Compliance metadata must not store raw COA files, SDS files, laboratory reports, certificates, or external document binaries.

Evidence references may point to:
- COA Document ID
- SDS Document ID
- Test Report ID
- Laboratory ID
- Certificate ID
- Specification ID
- Formula Revision
- Supplier / Material evidence record

## Marketplace Compliance Rule
Amazon Compliance may be released only when:
- Product ID and applicable SKU ID are valid.
- Country / Region is defined.
- Product Category is defined.
- Claims are evidence-bound.
- Label Compliance is approved or explicitly gated.
- Barcode Requirement is satisfied or exemption is recorded.
- Warning Requirement is satisfied where applicable.

Walmart, Shopify, and TikTok Shop compliance fields are reserved and must not be used as active release gates until those channels are enabled.

## Future ERP / QMS Mapping Rules
- ERP Compliance Code is reserved and may map to Compliance ID when ERP is enabled.
- QMS Case ID is reserved and may map to Compliance ID or Evidence Reference when QMS is enabled.
- If ERP/QMS creates separate compliance or case codes, they must reference Compliance ID.

## Deprecated Mapping

| Deprecated Field / Use | Replacement |
|---|---|
| Claim without evidence | Claim + Evidence Reference |
| Free-text compliance status | Status + Approval Status |
| COA file stored inside Compliance metadata | COA reference ID |
| SDS file stored inside Compliance metadata | SDS reference ID |
| Test report file stored inside Compliance metadata | Test Report reference ID |
| Single compliance record for all markets | Compliance Version by country / region / marketplace |

## Acceptance Statement
Compliance Metadata Standard V1 can serve as a unified field standard for Repository, Product Library, Official Website, Amazon, Packaging, Quality, and future ERP/QMS. Walmart, Shopify, and TikTok Shop are reserved channel fields.

## Boundary
This mapping only aligns Compliance metadata fields. It does not modify AIOS Core, Platform, Governance, Repository architecture, or Compliance Object hierarchy.
