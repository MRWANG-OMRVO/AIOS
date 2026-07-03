# Brand Field Mapping V1

## Purpose

Map Brand Metadata Standard V1 fields to systems and output surfaces.

## System Compatibility Matrix

| Field Group | Brand Repository | Official Website | Brand Center | Amazon Brand Store | Future Digital Platform |
|---|---|---|---|---|---|
| Identity | Source | Required | Required | Required | Required |
| Brand Strategy | Source | Required | Required | Required subset | Required |
| Visual Identity | Source | Required | Required | Required subset | Required |
| Digital Assets | Source | Required when applicable | Required | Required subset | Required |
| Brand Governance | Source | Display / hidden | Required | Required | Required |
| Marketplace | Source | Referenced | Required | Required | Reserved / optional |
| Lifecycle | Source | Publication control | Release control | Store eligibility | Release control |

## Field-to-System Mapping

| Standard Field | Brand Repository | Official Website | Brand Center | Amazon Brand Store | Future Digital Platform |
|---|---|---|---|---|---|
| Brand ID (Canonical) | Object key | Hidden / admin | Required | Hidden / admin | Required |
| Brand Name | Official source | Header / footer / SEO | Required | Store brand name source | Required |
| Legal Owner | Governance source | Hidden / legal if needed | Required | Brand Registry support | Governance reference |
| Brand Version | Version control | Hidden / admin | Required | Hidden / admin | Context version |
| Status | Brand state | Publish / hide control | Required | Store eligibility support | Eligibility |
| Mission | Strategy source | About / brand story | Required | Brand story support | Brand context |
| Vision | Strategy source | Optional story content | Recommended | Optional brand content | Long-term context |
| Core Values | Strategy source | About / brand content | Required | Brand story support | Brand behavior context |
| Brand Positioning | Strategy source | Brand story / SEO support | Required | Store positioning support | Positioning context |
| Target Audience | Strategy source | Content targeting | Required | Store content planning | Audience context |
| Brand Personality | Strategy source | Tone and style support | Recommended | Store creative support | Experience context |
| Brand Slogan | Controlled slogan source | Hero / tagline when approved | Recommended | Store headline when approved | Creative context |
| Logo | Asset source | Header / footer / favicon support | Required | Store logo source | Required |
| Logo Version | Version source | Hidden / admin | Required | Store asset version | Context version |
| Brand Color System | Identity source | CSS / design token source | Required | Store creative support | Design token source |
| Typography | Identity source | Web typography source | Recommended | Creative support | Design token source |
| Icon System | Identity source | Icon asset source | Recommended | Optional creative support | Icon token source |
| Design Guideline | Guideline source | Design reference | Required | Store creative reference | Design reference |
| Official Website | Channel source | Primary URL | Required | Optional brand link | Required |
| Domain | Domain source | Primary domain | Required | Optional brand link | Required |
| Brand Email | Contact source | Contact / support if public | Recommended | Optional support reference | Account reference |
| Social Media | Channel source | Social links | Recommended | Optional social proof | Account reference |
| Media Kit | Asset source | Press / download if public | Recommended | Optional media support | Asset package |
| Download Center | Asset source | Downloads / resources | Recommended | Optional resource support | Asset access point |
| Trademark | Governance source | Legal if needed | Required when applicable | Brand Registry support | Rights reference |
| Registration Status | Governance source | Hidden / legal if needed | Required when applicable | Brand Registry support | Rights status |
| Territory | Governance source | Hidden / legal if needed | Required when applicable | Marketplace territory support | Territory rules |
| Brand Guideline Version | Guideline source | Hidden / admin | Required | Store creative reference | Guideline context |
| Approval Status | Approval source | Publication eligibility | Required | Store eligibility support | Release eligibility |
| Amazon Brand | Channel object | Optional link / hidden | Required when applicable | Primary channel metadata | Channel context |
| Walmart Brand | Reserved | Reserved | Reserved | Not used | Future channel context |
| Shopify Brand | Reserved | Optional future commerce | Reserved | Not used | Future channel context |
| TikTok Brand | Reserved | Optional social commerce | Reserved | Not used | Future channel context |
| Lifecycle | Object state | Publication eligibility | Release control | Store eligibility | Release control |
| Review Status | Review source | Hidden / admin | Required | Hidden / admin | Review context |
| Release Status | Release source | Publication control | Required | Store release control | Release context |

## Requirement Output

### Required

Brand ID (Canonical), Brand Name, Legal Owner, Brand Version, Status, Mission, Core Values, Brand Positioning, Target Audience, Logo, Logo Version, Brand Color System, Design Guideline, Brand Guideline Version, Approval Status, Lifecycle, Review Status, Release Status.

### Required When Applicable

Official Website, Domain, Trademark, Registration Status, Territory, Amazon Brand.

### Recommended

Vision, Brand Personality, Brand Slogan, Typography, Icon System, Brand Email, Social Media, Media Kit, Download Center.

### Reserved

Walmart Brand, Shopify Brand, TikTok Brand.

### Deprecated

Brand name as primary identity, unstructured logo file path, free-text color note, channel account as brand authority, campaign slogan as Brand Slogan.

## Reserved Channel Mapping

| Reserved Channel | Required Future Fields |
|---|---|
| Walmart Brand | Walmart brand ID, brand name, store URL, registry status, channel status |
| Shopify Brand | Shopify brand handle, domain binding, theme reference, brand asset set, channel status |
| TikTok Brand | TikTok brand account, shop reference, content package, compliance flags, channel status |

## Deprecated Mapping

| Deprecated Field / Use | Replacement |
|---|---|
| Brand name used as primary identity | Brand ID (Canonical) + Brand Name |
| Free-text logo path | Logo + Logo Version |
| Free-text color note | Brand Color System |
| Channel account used as official brand authority | Marketplace channel fields + Brand Governance |
| Temporary campaign slogan used as official slogan | Brand Slogan + Approval Status + Lifecycle |

## Acceptance Statement

Brand Metadata Standard V1 can serve as the unified official Brand Object field standard for Brand Repository, Official Website, Brand Center, Amazon Brand Store, and future digital platforms.

## Boundary

This mapping only aligns Brand Object metadata fields. It does not modify AIOS Core, Platform, Governance, Repository, Layer, Framework, Engine, or system architecture.
