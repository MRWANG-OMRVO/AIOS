# Help Field Mapping

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0014  
Status: Active

## Purpose

Defines how Help Center fields map from Brand Repository, Product Repository, and Digital Asset Library into stable Mapping Results.

## Canonical Help Object

| Canonical Object | Source | Purpose |
|---|---|---|
| `help.hero.v1` | Brand Repository + Digital Asset Library | Help hero |
| `help.categories.v1` | Brand Repository + Product Repository + Digital Asset Library | Help category navigation |
| `help.faq.v1` | Product Repository | FAQ |
| `help.usage-guides.v1` | Brand Repository | Product usage guide placeholder mapping |
| `help.orders-shipping.v1` | Product Repository | Orders and shipping placeholder mapping |
| `help.returns-warranty.v1` | Product Repository | Returns and warranty placeholder mapping |
| `help.support-entry.v1` | Brand Repository | Contact support entry |
| `help.download-entry.v1` | Digital Asset Library | Downloads quick access |
| `help.cta.v1` | Brand Repository | CTA |

## Required Fields

| Mapping Result | Required Source Field |
|---|---|
| Hero | `brand.title`, `brand.description`, `media.label` |
| Categories | `brand.features`, `productScope.contextLabel`, `downloads.title` |
| FAQ | `productScope.contextLabel` |
| Usage Guides | `brand.features` |
| Orders & Shipping | `productScope.contextLabel` |
| Returns & Warranty | `productScope.contextLabel` |
| Support Entry | `brand.title` |
| Download Entry | `downloads.title`, `downloads.description`, `downloads.items` |
| CTA | `brand.title` |

## Update Strategy

If official help or support fields expand, update `config/help-content.mapping.mjs`. Components continue consuming Mapping Result only.
