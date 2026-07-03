# Reference Rule

## Purpose

Define Brand Repository reference rules and reference integrity requirements.

## Reference Principles

- Each object must own only its own canonical data.
- Cross-object usage must happen through Canonical ID, Version, Revision, or Evidence Reference.
- Marketplace IDs must not replace Canonical IDs.
- Website URLs, domains, email accounts, social handles, and file paths must not replace Canonical IDs.
- Files must be referenced, not embedded.
- Fields must not be copied between Brand Repository objects.

## Reference Model

```text
Brand Object
  references Brand Strategy, Brand Governance, Brand Media Reference

Brand Strategy
  references Brand Object and approved Strategy Version

Brand Visual Identity
  references Brand Object, Brand Strategy, Design Guideline Version

Brand Digital Assets
  references Brand Object, Brand Visual Identity, Brand Governance where applicable

Brand Marketplace
  references Brand Object, Brand Digital Assets, Brand Governance, channel metadata

Brand Governance
  references Brand Object, Trademark, Registration Status, Territory, Guideline Version, Approval Status

Brand Media Reference
  references Brand Object, related Brand Repository object, external asset location, usage rights, and approval status
```

## Reference Integrity Rules

| Check | Required Control |
|---|---|
| Canonical ID exists | Every object must have a stable Canonical ID. |
| Related object exists | Every reference must point to an existing Brand Repository object or approved external reference. |
| Version exists | Release-bound references must include version. |
| No copied fields | Objects must reference related objects instead of duplicating their fields. |
| No embedded media | Media files must remain outside Repository and be referenced through Brand Media Reference. |
| No channel ID replacement | Marketplace IDs, URLs, and social handles must not replace Brand ID. |
| Lifecycle valid | Deprecated and Archived references must be explicitly historical. |

## Media Reference Rule

Brand Repository stores media reference metadata only.

Allowed:

- Brand Media Reference ID
- Related Object ID
- Asset source reference
- Repository path reference
- CDN reference
- DAM reference
- Usage rights reference
- Approval status
- Version

Not allowed:

- Embedded image files
- Embedded video files
- Embedded design source files
- File name as Canonical ID
- URL as Canonical ID
- Marketplace image slot as Canonical ID

## Boundary

This file defines reference rules only. It does not create storage systems, engines, automations, or platform services.

## Version

V1.0 Draft
