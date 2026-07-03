# Reference Rule

## Purpose

Define Digital Asset Repository reference rules and reference integrity requirements.

## Reference Principles

- Digital Asset Repository stores metadata and references only.
- Actual files remain in file system, object storage, future CDN, or future DAM.
- Each asset must have a Canonical Asset ID.
- Cross-object usage must happen through Canonical Asset ID, Version, Reference Path, Storage Location Reference, or related object reference.
- File paths, URLs, CDN links, object storage keys, DAM IDs, and marketplace slots must not replace Canonical Asset ID.
- Asset files must be referenced, not embedded.
- Asset fields must not be copied into Brand Repository, Product Repository, Packaging, or marketplace records.

## Reference Model

```text
Asset Object
  references storage location, reference path, owner, usage, copyright, approval status

Image Asset
  references Asset Object and image-specific metadata

Video Asset
  references Asset Object and video-specific metadata

Document Asset
  references Asset Object and document-specific metadata

Artwork Asset
  references Asset Object, Packaging, Brand, and compliance requirements

Brand Asset
  references Asset Object and Brand Repository objects

Product Asset
  references Asset Object and Product Repository or Product Library objects

Download Asset
  references Asset Object, document source, channel usage, and release status
```

## Reference Integrity Rules

| Check | Required Control |
|---|---|
| Canonical Asset ID exists | Every asset record must have a stable Canonical Asset ID. |
| Asset Version exists | Every asset record must define Asset Version. |
| Storage reference exists | Every release-ready asset must have Reference Path and Storage Location Reference. |
| Related object exists | Every Brand, Product, Packaging, Compliance, or Marketplace reference must point to an approved object or approved placeholder. |
| No copied assets | Assets must be referenced instead of copied. |
| No embedded files | Asset files must remain outside Repository records. |
| No channel ID replacement | Marketplace image slots, URLs, and storage keys must not replace Canonical Asset ID. |
| Lifecycle valid | Deprecated and Archived references must be explicitly historical. |

## Storage Reference Rule

Allowed reference fields:

- Reference Path
- Storage Location Reference
- File System Reference
- Object Storage Reference
- CDN Reference
- DAM Reference
- Source File Reference
- Derived Asset Reference

Not allowed:

- Embedded image files
- Embedded video files
- Embedded document files
- Embedded artwork source files
- File name as Canonical Asset ID
- URL as Canonical Asset ID
- Marketplace slot as Canonical Asset ID

## Boundary

This file defines reference rules only. It does not create file storage, CDN, DAM, platform services, engines, or business workflows.

## Version

V1.0 Draft
