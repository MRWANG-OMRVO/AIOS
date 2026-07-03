# Relationship Model

## Purpose

Define Digital Asset Repository object relationships.

## Official Relationship Graph

```text
Asset
-> Brand
-> Product
-> Packaging
-> Compliance
-> Marketplace
```

## Relationship Types

- One-to-One
- One-to-Many
- Many-to-One
- Many-to-Many

## Relationship Rules

| Source Object | Target Object | Relationship Type | Rule |
|---|---|---|---|
| Asset Object | Brand | Many-to-Many | One Asset may support one or more Brands. One Brand may reference many Assets. |
| Asset Object | Product | Many-to-Many | One Asset may support one or more Products. One Product may reference many Assets. |
| Asset Object | Packaging | Many-to-Many | One Asset may support packaging artwork, label, dieline, or preview contexts. Packaging references Asset IDs only. |
| Asset Object | Compliance | Many-to-Many | One Asset may require compliance review or contain controlled claims, warnings, or regulatory content. |
| Asset Object | Marketplace | Many-to-Many | One Asset may be approved for Amazon or future marketplace use. Marketplace records reference Asset IDs only. |
| Brand Asset | Brand | Many-to-One or Many-to-Many | Brand Asset references Brand Repository objects and may support multiple brand surfaces. |
| Product Asset | Product | Many-to-One or Many-to-Many | Product Asset references Product Repository or Product Library objects. |
| Artwork Asset | Packaging | Many-to-One or Many-to-Many | Artwork Asset references packaging objects but does not store design files. |
| Download Asset | Marketplace | Many-to-Many | Download Asset may be exposed through website, Amazon, Brand Center, or future platforms. |

## Relationship Integrity Rules

- Object relationships must use Canonical Asset IDs and related object IDs.
- Asset relationships must not copy asset files.
- Asset relationships must not embed file content.
- Marketplace image slots, website paths, CDN URLs, and storage keys must not replace Canonical Asset ID.
- Relationship changes must trigger version review.
- Deprecated assets may be referenced for history but must not be used for new release unless explicitly approved.
- Archived assets are read-only.

## Official Chain Rule

Digital Asset Repository uses the following reference chain:

```text
Canonical Asset ID
-> Brand Reference
-> Product Reference
-> Packaging Reference
-> Compliance Reference
-> Marketplace Reference
```

## Version

V1.0 Draft
