# Repository Reference Integrity V1

## Purpose
Validate whether Repository objects use references rather than copied fields or redundant object ownership.

## Reference Integrity Principles
- Each object must own only its own canonical data.
- Cross-object usage must happen through Object ID, Version, Revision, or Evidence Reference.
- Marketplace IDs must not replace canonical IDs.
- Files must be referenced, not embedded.
- Supplier must map through Raw Material, Packaging Material, or Service Scope, not directly to Product or BOM.

## Reference Model

```text
Product
  references Product Family, SKU, Formula Revision, BOM, Specification, Packaging, Compliance, Media

SKU
  references Product, Formula Revision, BOM Revision, Specification Revision, Packaging Revision

Formula Revision
  references Product, SKU when applicable, Raw Material, Compliance, COA, Test Report

BOM
  references SKU, Formula Revision, Raw Material, Packaging Material, Specification

Raw Material
  references Supplier, Compliance, Lab Test, Certification

Supplier
  references Material Scope, Packaging Material Scope, Service Scope, and qualification evidence

Packaging
  references Product, SKU, Packaging Supplier through material or service scope, Artwork references, Marketplace identifiers, Compliance

Compliance
  references Product, SKU, Evidence, Packaging, Marketplace rules

Media
  references Product, Related Object, Packaging, Compliance, Repository Path

Release
  references Product, SKU, Formula Revision, BOM, Specification, Packaging, Compliance, Media, Version
```

## Integrity Findings

| Check | Result | Finding | Resolution |
|---|---|---|---|
| Product uses references for formula, BOM, packaging, compliance, media | PASS | Product metadata defines reference fields. | Aligned. |
| SKU uses references for formula, BOM, specification, packaging | PASS | SKU metadata defines revision references. | Aligned. |
| Formula uses Material ID instead of free-text ingredients | PASS | Formula standard deprecates free-text ingredient list. | Aligned. |
| Supplier maps to Material Scope | PASS | Supplier standard deprecates direct Product binding. | Aligned. |
| Packaging references Artwork instead of storing files | PASS | Packaging standard separates Artwork. | Aligned. |
| Compliance references evidence instead of storing files | PASS | Compliance standard references COA, SDS, Test Report, Certificate. | Aligned. |
| Media stores metadata and references only | PASS | Media standard decouples files from Repository. | Aligned. |
| Dependency map includes BOM -> Supplier | PASS | Direct dependency removed. | BOM now routes to Supplier through Raw Material / Packaging Material. |
| Relationship model includes Media | PASS | Media is now in final relationship chain and relationship rules. | Aligned. |

## Redundancy Control

| Redundancy Risk | Status | Control |
|---|---|---|
| Marketplace SKU used as canonical SKU | Controlled | SKU standard explicitly prohibits Amazon SKU replacing Internal SKU. |
| Amazon SKU used as Product ID | Controlled | Product standard deprecates Amazon SKU as product identity. |
| Free-text image path | Controlled | Media standard requires Media ID + Repository Path. |
| COA note copied across objects | Controlled | Compliance / Formula / Product standards require evidence references. |
| Artwork stored in Packaging metadata | Controlled | Packaging and Media standards require reference-only storage. |
| Supplier directly bound to Product | Controlled | Supplier standard deprecates direct Product binding. |
| BOM directly bound to Supplier | Controlled | dependency-map.md and relationship-model.md prohibit direct BOM -> Supplier dependency. |

## Reference Integrity Score

| Area | Score |
|---|---:|
| Object ID Reference Discipline | 20 / 20 |
| Version / Revision Reference Discipline | 20 / 20 |
| Evidence / Document Reference Discipline | 20 / 20 |
| File Decoupling | 20 / 20 |
| Legacy Document Alignment | 20 / 20 |
| Total | 100 / 100 |

## Verdict
PASS

The metadata standards and Repository support documents enforce reference integrity.

## Boundary
This report validates reference integrity only and does not modify Repository architecture.
