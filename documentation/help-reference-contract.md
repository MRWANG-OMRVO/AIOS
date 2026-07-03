# Help Reference Contract

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0014  
Status: Active

## Contract

Help Center content follows:

`Repository Reference -> Repository Adapter -> Help Content Mapping -> Mapping Result -> Component`

## Sources

| Source | Use |
|---|---|
| Brand Repository | Hero, categories, usage guides, support entry, CTA |
| Product Repository | FAQ, orders and shipping, returns and warranty |
| Digital Asset Library | Hero media and downloads quick access |

## Reference Rule

Help components render Mapping Result only. They must not import Repository Adapter, Repository Reference helpers, read JSON, or know canonical object IDs.

## Help Content Rule

No help article, policy, warranty, shipping promise, or support instruction may be hard-coded. Missing support fields are represented as Help Mapping Placeholder until official repository fields exist.

## Update Strategy

Repository object or field changes are isolated in `config/help-content.mapping.mjs`.
