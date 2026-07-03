# Technology Reference Contract

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0011  
Status: Active

## Contract

Technology Center content follows:

`Repository Reference -> Repository Adapter -> Technology Content Mapping -> Mapping Result -> Component`

## Sources

| Source | Use |
|---|---|
| Brand Repository | Hero, overview, platform, process, timeline, CTA |
| Product Repository | Platform context and FAQ context |
| Compliance Reference | Quality assurance and laboratory testing |
| Digital Asset Library | Hero media and laboratory media |

## Component Boundary

Technology components render Mapping Result only. They must not import Repository Adapter, Repository Reference helpers, read JSON, or know canonical object IDs.

## Reference Rule

Technology content is Reference Only. Missing official technology fields are represented as mapping placeholders, not invented business facts.

## Update Strategy

Repository object or field changes are isolated in `config/technology-content.mapping.mjs`.
