# Website Navigation Architecture V1

## Purpose

Define the navigation architecture for the Official Website application.

This document establishes navigation structure only. It does not design UI, develop the website, or write code.

## Navigation Scope

Website Navigation Architecture V1 defines:

1. Primary Navigation.
2. Secondary Navigation.
3. Footer Navigation.
4. Utility Navigation.
5. Breadcrumb Rule.
6. Internal Link Rule.
7. Page Routing.

## Primary Navigation

Primary Navigation provides the main public route across the Official Website.

| Navigation Item | Target Page | Purpose |
|---|---|---|
| Home | Home | Public entry and route hub. |
| About | About OMRVO | Company and brand trust entry. |
| Brand Story | Brand Story | Brand narrative and identity route. |
| Products | Products | Product discovery route. |
| Technology | Technology | Technical explanation route. |
| Quality & Compliance | Quality & Compliance | Trust and compliance route. |
| Blog / News | Blog / News | News, article, education, and SEO route. |
| Help Center | Help Center | Support route. |
| Downloads | Downloads | Approved asset and document access route. |
| Contact | Contact | Inquiry and support routing route. |

## Secondary Navigation

Secondary Navigation provides contextual routes inside a page group.

| Page Group | Secondary Routes |
|---|---|
| About | About OMRVO, Brand Story, Quality & Compliance, Technology. |
| Products | Products, Product Detail, Technology, Quality & Compliance, Downloads, FAQ. |
| Blog / News | Blog / News, Blog / News Detail, Related Product, Related Download. |
| Help Center | Help Center, Help Article, FAQ, Downloads, Contact. |
| Downloads | Downloads, Download Detail, Related Product, Related Help Article. |
| Legal | Privacy Policy, Terms of Service, Contact. |

## Footer Navigation

Footer Navigation provides persistent reference, support, legal, and trust routes.

| Footer Group | Pages |
|---|---|
| Company | About OMRVO, Brand Story, Contact. |
| Products | Products, Product Detail, Technology. |
| Trust | Quality & Compliance, Downloads, FAQ. |
| Support | Help Center, FAQ, Downloads, Contact. |
| Content | Blog / News. |
| Legal | Privacy Policy, Terms of Service. |

## Utility Navigation

Utility Navigation supports access and orientation only.

| Utility Item | Target / Function | Boundary |
|---|---|---|
| Search | Search results across approved website pages. | Must reference page content only and must not create Website Data. |
| Language | Language selection, reserved. | Does not create independent translated source truth. |
| Contact | Contact. | Routes to approved contact references only. |
| Downloads | Downloads. | Routes to approved Digital Asset references only. |
| Amazon Purchase | External Amazon destination from Product Detail. | External conversion route only. Does not store transaction data. |

## Navigation Rule

Navigation may connect pages, orient users, and support discovery.

Navigation must not:

1. Create Website Data.
2. Copy product, brand, or asset data.
3. Directly reference databases.
4. Create isolated pages.
5. Add Layer.
6. Add Framework.
7. Add Engine.
8. Add Workflow.
9. Add Capability.
10. Add Automation.
11. Add Agent.

## Reference Rule

Every navigable page must reference approved Repository or Library sources as defined in Website Information Architecture V1 and Website Content Architecture V1.

Navigation does not change source ownership.

