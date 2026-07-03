# Naming Standard

## Purpose

Define long-term scalable naming standards for Brand Repository objects.

## Naming Principles

- Stable
- Unique
- Human-readable
- Type-specific
- Version-compatible
- Long-term scalable
- Never reused after archive
- Marketplace IDs must not replace Canonical IDs
- Domains, URLs, social handles, and file names must not replace Canonical IDs

## ID Format

Recommended base format:

```text
PREFIX-YYYY-NNNN
```

Recommended versioned format:

```text
ObjectID-MAJOR.MINOR.PATCH
```

## Canonical Object ID Standards

| Canonical Object | ID Name | Prefix | Example |
|---|---|---|---|
| Brand Object | Brand ID | `BRD` | `BRD-2026-0001` |
| Brand Strategy | Brand Strategy ID | `BRD-STR` | `BRD-STR-2026-0001` |
| Brand Visual Identity | Brand Visual Identity ID | `BRD-VI` | `BRD-VI-2026-0001` |
| Brand Digital Assets | Brand Digital Assets ID | `BRD-DA` | `BRD-DA-2026-0001` |
| Brand Governance | Brand Governance ID | `BRD-GOV` | `BRD-GOV-2026-0001` |
| Brand Marketplace | Brand Marketplace ID | `BRD-MKT` | `BRD-MKT-2026-0001` |
| Brand Media Reference | Brand Media Reference ID | `BRD-MED` | `BRD-MED-2026-0001` |

## Required Canonical IDs

The following naming standards are mandatory for canonical Brand Repository governance:

- Brand ID
- Brand Strategy ID
- Brand Visual Identity ID
- Brand Digital Assets ID
- Brand Governance ID
- Brand Marketplace ID
- Brand Media Reference ID

## Media Naming Rule

Brand Media Reference ID identifies the media metadata reference record, not the media file itself.

Recommended format:

```text
BRD-MED-YYYY-NNNN
```

Recommended versioned format:

```text
BRD-MED-YYYY-NNNN-MAJOR.MINOR.PATCH
```

Examples:

```text
BRD-MED-2026-0001
BRD-MED-2026-0001-1.0.0
```

## Naming Rules

- Prefix must identify object type.
- Year supports long-term sorting and growth.
- Sequence number must be unique within prefix and year.
- ID must not change when name, slogan, channel, domain, or marketplace account changes.
- Archived IDs must not be reused.
- Deprecated IDs must remain traceable.
- Marketplace IDs, file paths, URLs, domains, social handles, and channel IDs must not replace Canonical IDs.

## Version

V1.0 Draft
