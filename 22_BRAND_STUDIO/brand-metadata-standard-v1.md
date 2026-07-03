# Brand Metadata Standard V1

## Purpose

Brand Metadata Standard V1 is the official field standard for Brand Object metadata.

It allows Brand Repository, Official Website, Brand Center, Amazon Brand Store, and future digital platforms to reference one shared brand metadata definition.

## Scope

This standard defines Brand Object fields only.

It does not modify AIOS Core, Platform, Governance, Repository, Layer, Framework, or Engine.

It does not create Brand Repository. It only establishes the official Brand Object field standard required before Brand Repository construction.

## Brand Principle

Brand metadata should support OMRVO's long-term brand principle: let customers naturally discover the brand's care and value, instead of repeatedly being persuaded by marketing.

## Field Requirement Types

| Type | Meaning |
|---|---|
| Required | Must exist for a production-ready Brand Object record. |
| Recommended | Strongly recommended for brand completeness, governance, or digital channel readiness. |
| Reserved | Reserved for future channels, future systems, or inactive platform use. |
| Deprecated | Should not be used for new Brand Object records. |

## 1. Identity

| Field | Requirement | Description |
|---|---|---|
| Brand ID (Canonical) | Required | Canonical Brand Object identifier. |
| Brand Name | Required | Official brand name used across controlled brand systems. |
| Legal Owner | Required | Legal entity or owner responsible for brand ownership. |
| Brand Version | Required | Brand metadata version. |
| Status | Required | Current brand status for controlled use. |

## 2. Brand Strategy

| Field | Requirement | Description |
|---|---|---|
| Mission | Required | The brand's reason for existing and the value it aims to create. |
| Vision | Recommended | Long-term brand ambition and directional intent. |
| Core Values | Required | Controlled set of values that guide brand behavior and expression. |
| Brand Positioning | Required | Strategic position of the brand in the market and customer mind. |
| Target Audience | Required | Primary customer groups and audience context. |
| Brand Personality | Recommended | Human traits that guide tone, behavior, and identity expression. |
| Brand Slogan | Recommended | Controlled brand slogan or primary brand line when approved. |

## 3. Visual Identity

| Field | Requirement | Description |
|---|---|---|
| Logo | Required | Official logo reference or controlled placeholder before asset release. |
| Logo Version | Required | Version of the official logo reference. |
| Brand Color System | Required | Controlled color system reference or specification. |
| Typography | Recommended | Official typography system reference or specification. |
| Icon System | Recommended | Official icon system reference when applicable. |
| Design Guideline | Required | Official design guideline reference or guideline version. |

## 4. Digital Assets

| Field | Requirement | Description |
|---|---|---|
| Official Website | Required when website applies | Official website reference and publication context. |
| Domain | Required when website applies | Controlled domain reference. |
| Brand Email | Recommended | Official brand email or brand communication account. |
| Social Media | Recommended | Official social media account references. |
| Media Kit | Recommended | Official media kit reference. |
| Download Center | Recommended | Official download center or public asset access reference. |

## 5. Brand Governance

| Field | Requirement | Description |
|---|---|---|
| Trademark | Required when trademark applies | Trademark reference, mark name, or trademark record. |
| Registration Status | Required when trademark applies | Trademark registration state. |
| Territory | Required when trademark applies | Territory or jurisdiction for brand rights and use. |
| Brand Guideline Version | Required | Version of the current controlled brand guideline. |
| Approval Status | Required | Approval state for brand use and release. |

## 6. Marketplace

| Field | Requirement | Description |
|---|---|---|
| Amazon Brand | Required when Amazon applies | Amazon Brand Registry or Amazon Brand Store metadata. |
| Walmart Brand | Reserved | Reserved future Walmart brand metadata. |
| Shopify Brand | Reserved | Reserved future Shopify brand metadata. |
| TikTok Brand | Reserved | Reserved future TikTok brand metadata. |

## 7. Lifecycle

| Field | Requirement | Description |
|---|---|---|
| Draft | Required state | Brand Object is being prepared. |
| Review | Required state | Brand Object is under review. |
| Approved | Required state | Brand Object is approved for controlled use. |
| Released | Required state | Brand Object is released for business and digital use. |
| Deprecated | Required state | Brand Object should not be used for new releases. |
| Archived | Required state | Brand Object is retained for historical traceability. |

## Deprecated Fields

| Field / Use | Replacement | Reason |
|---|---|---|
| Brand name as primary identity | Brand ID (Canonical) + Brand Name | Brand identity must remain stable when display names change. |
| Unstructured logo file path | Logo + Logo Version | Visual identity references must be controlled and versioned. |
| Free-text color note | Brand Color System | Brand colors must be structured and reusable. |
| Channel account as brand authority | Marketplace channel fields + Brand Governance | Channel metadata must not replace official brand governance. |
| Campaign slogan as Brand Slogan | Brand Slogan with approval status | Temporary campaign language must not become official brand metadata by default. |

## Acceptance Coverage

This standard supports:

- Brand Repository
- Official Website
- Brand Center
- Amazon Brand Store
- Future Digital Platform

## Boundary

This file establishes Brand Metadata Standard V1 only. It does not modify AIOS Core, Platform, Governance, Repository, Layer, Framework, or Engine.
