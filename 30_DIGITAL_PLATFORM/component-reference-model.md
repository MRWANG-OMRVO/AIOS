# Component Reference Model

## Purpose

Define how Official Website components reference Repository and Library sources.

## Reference Only Rule

Components follow Reference Only.

Components must not:

1. Save business data.
2. Copy Repository data.
3. Copy Library data as independent truth.
4. Copy media assets as independent resources.
5. Form a Component Database.
6. Directly connect to databases.
7. Produce Website Data.
8. Become a source of truth.

## Reference Flow

```text
Repository / Library
-> Reference Object
-> Component Input
-> Component Display / Composition
-> Page Template Output
```

## Component Source Map

| Component Group | Components | Reference Sources |
|---|---|---|
| Navigation components | Header, Top Navigation, Mega Menu reserved, Breadcrumb, Footer, Language Switcher. | Brand Library, Product Library, Digital Asset Library, with Product Repository or Brand Repository when route content requires it. |
| Content components | Hero Banner, Content Section, Feature Card, CTA Banner, 404 Message. | Brand Library, Product Library, Digital Asset Library. |
| Product components | Product Card, Product Grid. | Product Repository, Product Library, Digital Asset Library. |
| Brand components | Brand Card. | Brand Repository, Brand Library, Digital Asset Library. |
| Technical components | Technology Block. | Product Library, Digital Asset Library. |
| Compliance components | Compliance Block. | Product Library, Digital Asset Repository, Digital Asset Library. |
| Media components | Image Gallery, Media Gallery. | Digital Asset Repository, Digital Asset Library. |
| Download components | Download List. | Digital Asset Repository, Digital Asset Library, Product Library. |
| Support components | FAQ Accordion. | Product Library, Brand Library, Digital Asset Library. |
| Utility components | Search Box, Pagination, Cookie Banner, Newsletter Block reserved. | Brand Library, Product Library, Digital Asset Library, with Digital Asset Repository when assets are displayed. |

## Reference Object Map

| Reference Object | Source | Component Usage |
|---|---|---|
| Brand identity | Brand Repository / Brand Library | Header, Brand Card, Hero Banner, Footer. |
| Brand copy | Brand Library | Content Section, Hero Banner, CTA Banner, Footer. |
| Product category | Product Repository / Product Library | Product Grid, Product Card, Breadcrumb, Mega Menu reserved. |
| Product profile | Product Repository / Product Library | Product Card, Product Grid, CTA Banner. |
| Product media | Digital Asset Repository / Digital Asset Library | Product Card, Product Grid, Image Gallery, Media Gallery. |
| Technical explanation | Product Library | Technology Block, Content Section, Feature Card. |
| Compliance reference | Product Library / Digital Asset Library | Compliance Block, Download List, FAQ Accordion. |
| Certificate or document | Digital Asset Repository / Digital Asset Library | Compliance Block, Download List, Media Gallery. |
| Download file | Digital Asset Repository / Digital Asset Library | Download List, CTA Banner. |
| FAQ item | Product Library / Brand Library | FAQ Accordion. |
| Support route | Brand Library / Product Library | CTA Banner, Footer, 404 Message. |
| Legal notice | Brand Library / Digital Asset Library | Cookie Banner, Footer, Content Section. |
| Language reference | Brand Library / Product Library | Language Switcher. |

## Search Reference Rule

Search Box may reference approved website page content scope only.

Search Box does not create a search engine, index database, AI Knowledge system, automation, or agent.

## Reserved Component Rule

Mega Menu and Newsletter Block are reserved.

Reserved status does not authorize implementation, data collection, subscription management, marketing automation, or new business process.

