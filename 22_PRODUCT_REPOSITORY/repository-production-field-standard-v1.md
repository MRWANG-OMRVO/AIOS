# Repository Production Field Standard V1

## Purpose
Define production-calibrated field groups for Product Repository records so the Repository can serve as the Single Source of Truth for website, marketplace, packaging, brand center, and AI Factory use cases.

This file standardizes fields only. It does not change Repository architecture hierarchy.

## Field Group Standard

### 1. Identity Fields
| Field | Required | Description |
|---|---|---|
| Canonical Product ID | Yes | V1.1 product identity, for example `PRD-OMR-FDT-0001`. |
| Legacy Product ID | Yes when migrated | Historical ID, for example `Product-000001`. |
| Product Family ID | Yes | Product Family reference. |
| Product Family Name | Yes | Human-readable family. |
| Product Series | Yes | Product range or line for site navigation and portfolio grouping. |
| Product Status | Yes | Commercial state such as Draft, Active, Paused, Discontinued. |
| Product Version | Yes | Product-level version. |

### 2. Commercial Fields
| Field | Required | Description |
|---|---|---|
| Internal Name | Yes | Internal operational product name. |
| Marketing Name | Yes | Customer-facing product name. |
| SEO Name | Yes | Search-optimized product name. |
| Short Description | Yes | Short product summary for cards and above-the-fold PDP use. |
| Long Description | Yes | Full product description for website and brand content. |
| Tagline | Recommended | Short brand-facing line. |
| Key Benefits | Yes | Structured benefit list. |
| Use Cases | Yes | Structured usage scenarios. |
| Claim Boundary | Yes | Claim limitations from Compliance. |

### 3. Technical Fields
| Field | Required | Description |
|---|---|---|
| Formula Revision | Yes when formula exists | Release-bound formula revision. |
| BOM ID | Yes | BOM reference. |
| Specification ID | Yes | Product specification reference. |
| Packaging Input ID | Yes | Packaging handoff data. |
| Compliance ID | Yes | Compliance record. |
| Cost Model ID | Required for release | Cost structure or model reference. |

### 4. Digital Asset Fields
| Field | Required | Description |
|---|---|---|
| Primary Image Asset ID | Required for website / marketplace | Main product image. |
| Secondary Image Asset IDs | Required for website / marketplace | Gallery images. |
| Video Asset IDs | Optional / channel-dependent | Product or usage videos. |
| Packaging Artwork ID | Required for packaging | Final artwork reference. |
| Document Asset IDs | Required when documents exist | Documents and downloads. |
| COA Document ID | Required when COA applies | Certificate of analysis. |
| SDS Document ID | Required when SDS applies | Safety data sheet. |
| Test Report IDs | Required when claims need evidence | Lab reports and test files. |
| Download Visibility | Yes for public docs | Public, internal, regulatory-only. |

### 5. Marketplace Fields
| Field | Required | Description |
|---|---|---|
| Amazon Seller SKU | Required when Amazon applies | Amazon channel SKU. |
| ASIN | Required after Amazon listing exists | Amazon catalog ID. |
| FNSKU | Required for FBA | Fulfillment SKU. |
| UPC / GTIN | Required unless exempt | External product ID. |
| Official Website Slug | Required for website | Product page URL slug. |
| Website Collection | Required for website | Site collection/category. |
| Walmart SKU | Reserved | Future Walmart SKU. |
| Shopify Handle | Reserved | Future Shopify handle. |
| TikTok Shop SKU | Reserved | Future TikTok Shop SKU. |
| Channel Status | Yes | Draft, Ready, Published, Paused, Archived. |

### 6. Lifecycle Fields
| Field | Required | Description |
|---|---|---|
| Lifecycle | Yes | Draft, Review, Approved, Released, Deprecated, Archived. |
| Review Status | Yes | Review state and owner. |
| Release Status | Yes | Release readiness state. |
| Deprecated Reason | Required when deprecated | Reason and replacement reference. |
| Archive Reference | Required when archived | Archive record link. |

## Field Standardization Rules
- Product Status and Lifecycle must be separate fields.
- Marketing Name and Internal Name must be separate fields.
- Marketplace SKU must always map to Internal SKU.
- Digital assets must be referenced by Asset ID, not embedded as unstructured text.
- COA, SDS, and Test Reports must bind to Product, Material, Supplier, Compliance, and Release where applicable.
- Website and marketplace fields must derive from Repository data, not from ad hoc channel documents.

## Production Calibration Status
Status: Proposed field standard for Product Repository production calibration.

## Boundary
This file standardizes fields only. It does not add a Layer, Framework, Engine, Runtime, Capability, or modify AIOS Core, Platform, Governance, or Repository architecture hierarchy.
