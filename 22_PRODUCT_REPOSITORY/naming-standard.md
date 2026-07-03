# Naming Standard

## Purpose
Define long-term scalable naming standards for Product Repository objects.

## Naming Principles
- Stable
- Unique
- Human-readable
- Type-specific
- Version-compatible
- Long-term scalable
- Never reused after archive
- Marketplace IDs must not replace Canonical IDs

## ID Format
Recommended base format:

```text
PREFIX-YYYY-NNNN
```

Recommended brand / family product format:

```text
PRD-BRAND-FAMILY-NNNN
```

Recommended versioned format:

```text
ObjectID-MAJOR.MINOR.PATCH
```

Recommended revision format:

```text
ObjectID-REV-X
```

## Canonical Object ID Standards

| Canonical Object | ID Name | Prefix | Example |
|---|---|---|---|
| Product | Product ID | `PRD` | `PRD-OMR-FDT-0001` |
| SKU | SKU ID | `SKU` | `SKU-2026-0001` |
| Formula | Formula ID | `FOR` | `FOR-PRD-OMR-FDT-0001-REV-A` |
| Supplier | Supplier ID | `SUP` | `SUP-2026-0001` |
| Packaging | Packaging ID | `PKG` | `PKG-2026-0001` |
| Compliance | Compliance ID | `COMP` | `COMP-2026-0001` |
| Media | Media ID | `MED` | `MED-2026-0001` |

## Supporting Object ID Standards

| Supporting Object | ID Name | Prefix | Example |
|---|---|---|---|
| Raw Material | Material ID | `MAT` | `MAT-2026-0001` |
| BOM | BOM ID | `BOM` | `BOM-2026-0001` |
| Specification | Specification ID | `SPEC` | `SPEC-2026-0001` |
| Packaging Input | Packaging Input ID | `PKG-IN` | `PKG-IN-2026-0001` |
| Listing Input | Listing ID | `LST-IN` | `LST-IN-2026-0001` |
| Lab Test | Lab Test ID | `LAB` | `LAB-2026-0001` |
| Certification | Certification ID | `CERT` | `CERT-2026-0001` |
| Cost Structure | Cost ID | `COST` | `COST-2026-0001` |
| Version | Version ID | `VER` | `VER-2026-0001` |
| Release | Release ID | `REL` | `REL-2026-0001` |

## Required Canonical IDs
The following naming standards are mandatory for canonical Repository governance:
- Product ID
- SKU ID
- Formula ID / Formula Revision
- Supplier ID
- Packaging ID
- Compliance ID
- Media ID

## Required Supporting IDs
The following supporting IDs remain mandatory where the object applies:
- Material ID
- BOM ID
- Specification ID
- Version ID
- Release ID

## Media Naming Rule
Media ID must identify the Media metadata record, not the file itself.

Recommended format:
```text
MED-YYYY-NNNN
```

Recommended versioned format:
```text
MED-YYYY-NNNN-MAJOR.MINOR.PATCH
```

Examples:
```text
MED-2026-0001
MED-2026-0001-1.0.0
```

## Media Version Rule
Media Version is independent from Product Version, SKU Version, Packaging Version, Compliance Version, and Listing Version.

Media Version changes when:
- asset metadata changes,
- usage rights change,
- channel readiness changes,
- reference path changes,
- approved media output changes.

## Media Reference Rule
Media must be referenced by Media ID.

Media file paths, CDN links, object storage keys, and generated asset IDs must be treated as references, not canonical identities.

Prohibited:
- using file name as Media ID,
- using image path as Media ID,
- using CDN URL as Media ID,
- using Amazon image slot as Media ID.

## Version Naming
```text
ObjectID-MAJOR.MINOR.PATCH
```

Example:

```text
PRD-OMR-FDT-0001-1.0.0
FOR-PRD-OMR-FDT-0001-REV-A-1.0.0
MED-2026-0001-1.0.0
```

## Naming Rules
- Prefix must identify object type.
- Year supports long-term sorting and growth where the object does not use brand / family format.
- Sequence number must be unique within prefix and year.
- Product ID may use brand / family format for enterprise product governance.
- ID must not change when name changes.
- Archived IDs must not be reused.
- Deprecated IDs must remain traceable.
- Marketplace IDs, file paths, URLs, and channel IDs must not replace Canonical IDs.

## Version
V1.1 Final Alignment Patch
