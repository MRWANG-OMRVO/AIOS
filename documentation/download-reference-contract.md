# Download Reference Contract

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0013  
Status: Active

## Contract

Download Center content follows:

`Repository Reference -> Repository Adapter -> Download Content Mapping -> Mapping Result -> Component`

## Sources

| Source | Use |
|---|---|
| Digital Asset Library | Hero, document lists, media resources, version rows, CTA |
| Brand Repository | Brand asset context |
| Product Repository | Product document, marketing material, and FAQ context |
| Compliance Repository | Compliance document context |

## Reference Rule

Download components render Mapping Result only. They must not import Repository Adapter, Repository Reference helpers, read JSON, or know canonical object IDs.

## Version Strategy

No version number or release metadata may be hard-coded. Version rows are Reference Only and must be replaced by official Digital Asset Library version fields when available.

## Update Strategy

Repository object or field changes are isolated in `config/download-content.mapping.mjs`.
