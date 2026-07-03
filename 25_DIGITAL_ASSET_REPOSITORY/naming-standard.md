# Naming Standard

## Purpose

Define long-term scalable naming standards for Digital Asset Repository objects.

## Naming Principles

- Stable
- Unique
- Human-readable
- Type-specific
- Version-compatible
- Long-term scalable
- Never reused after archive
- Storage paths must not replace Canonical Asset IDs
- URLs, CDN links, object storage keys, DAM IDs, and marketplace slots must not replace Canonical Asset IDs

## ID Format

Recommended base format:

```text
PREFIX-YYYY-NNNN
```

Recommended versioned format:

```text
AssetID-MAJOR.MINOR.PATCH
```

## Canonical Asset ID Standards

| Asset Object | ID Name | Prefix | Example |
|---|---|---|---|
| Asset Object | Canonical Asset ID | `AST` | `AST-2026-0001` |
| Image Asset | Image Asset ID | `IMG` | `IMG-2026-0001` |
| Video Asset | Video Asset ID | `VID` | `VID-2026-0001` |
| Document Asset | Document Asset ID | `DOC` | `DOC-2026-0001` |
| Artwork Asset | Artwork Asset ID | `ART` | `ART-2026-0001` |
| Brand Asset | Brand Asset ID | `BRD-AST` | `BRD-AST-2026-0001` |
| Product Asset | Product Asset ID | `PRD-AST` | `PRD-AST-2026-0001` |
| Download Asset | Download Asset ID | `DWN` | `DWN-2026-0001` |

## Required Canonical IDs

The following naming standards are mandatory for Digital Asset Repository governance:

- Canonical Asset ID
- Image Asset ID
- Video Asset ID
- Document Asset ID
- Artwork Asset ID
- Brand Asset ID
- Product Asset ID
- Download Asset ID

## Asset Naming Rule

Canonical Asset ID identifies the asset metadata record, not the asset file.

Recommended format:

```text
AST-YYYY-NNNN
```

Recommended versioned format:

```text
AST-YYYY-NNNN-MAJOR.MINOR.PATCH
```

Examples:

```text
AST-2026-0001
AST-2026-0001-1.0.0
```

## Naming Rules

- Prefix must identify asset object type.
- Year supports long-term sorting and growth.
- Sequence number must be unique within prefix and year.
- ID must not change when file name, reference path, storage location, channel slot, or marketplace usage changes.
- Archived IDs must not be reused.
- Deprecated IDs must remain traceable.
- File paths, URLs, CDN links, object storage keys, DAM IDs, and marketplace slots must not replace Canonical Asset IDs.

## Version

V1.0 Draft
