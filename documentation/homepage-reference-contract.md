# Homepage Reference Contract

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0005  
Status: Active

## Purpose

This contract defines how Homepage references AIOS Repository / Library objects without storing business data inside page or component code.

## Contract

Homepage content follows this path:

`Repository Reference -> Repository Adapter -> Homepage Content Mapping -> Mapping Result -> Component`

## Reference Object

Each reference object must include:

| Field | Purpose |
|---|---|
| `source` | Repository or Library source key |
| `referenceId` | Canonical object identifier |
| `usage` | Homepage usage context |

## Official Source Keys

| Source Key | Meaning |
|---|---|
| `brandLibrary` | Brand Library display-ready brand object |
| `brandRepository` | Brand Repository canonical brand knowledge object |
| `productLibrary` | Product Library display-ready product object |
| `productRepository` | Product Repository canonical product object |
| `digitalAssetLibrary` | Digital Asset Library display-ready media or download object |
| `complianceReference` | Compliance metadata reference object |

## Component Boundary

Components may:

- Render Mapping Result fields.
- Escape and format text for display.
- Compose links, cards, and section layout.

Components may not:

- Import Repository Adapter.
- Import Repository Reference helpers.
- Read Markdown or JSON directly.
- Know canonical Repository object IDs.
- Copy Product, Brand, Compliance, or Asset data into component code.

## Page Boundary

The homepage may:

- Request a resolved Homepage Mapping Result.
- Compose sections in the approved section order.

The homepage may not:

- Hard-code product fields, brand fields, compliance claims, or media paths.
- Directly read Repository / Library data files.
- Transform Repository fields outside the Mapping file.

## Update Strategy

- If a Repository field name changes, update `config/homepage-content.mapping.mjs`.
- If a Repository object ID changes, update `config/homepage-content.mapping.mjs`.
- If a component visual structure changes, update the component only.
- If a real Repository Adapter replaces the mock adapter, preserve the Mapping Result contract.

## Reserved Sections

Announcement Bar, Newsletter, Blog Preview, and FAQ Preview remain reserved. They are not part of the active Homepage Content Mapping V1.
