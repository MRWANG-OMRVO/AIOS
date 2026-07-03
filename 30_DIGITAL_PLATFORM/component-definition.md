# Component Definition

## Purpose

Define every Official Website component with required architecture fields.

## Definition Table

| Component | Purpose | Input | Output | Reference Object | Repository Source | Reusable Scope | Version | Lifecycle | Boundary |
|---|---|---|---|---|---|---|---|---|---|
| Header | Provide site identity and access to core routes. | Approved brand identity and route references. | Header area with brand and route access. | Brand identity, logo asset, navigation reference. | Brand Library, Digital Asset Library. | All templates. | V1.0 | Planned | No visual style or code. |
| Top Navigation | Present primary website navigation. | Approved page route list. | Primary route links. | Navigation route, page name. | Brand Library, Product Library, Digital Asset Library as needed by routes. | All public templates. | V1.0 | Planned | Does not create IA or data. |
| Mega Menu | Reserved expanded navigation grouping. | Reserved route groups. | Reserved navigation panel. | Product group, content group, support group. | Product Library, Brand Library, Digital Asset Library. | Reserved. | V1.0 | Reserved | Does not authorize implementation. |
| Breadcrumb | Present page position. | Current page and parent route references. | Breadcrumb route trail. | Page hierarchy, category reference. | Product Repository, Product Library, Brand Library as needed. | Detail and nested pages. | V1.0 | Planned | Does not create data hierarchy. |
| Hero Banner | Present page message and context. | Approved page title, summary, media reference. | Page-level message area. | Brand message, product message, media asset. | Brand Library, Product Library, Digital Asset Library. | Most templates. | V1.0 | Planned | No visual design or claims. |
| Content Section | Present approved explanatory content. | Approved text, article, legal, support, or technical content. | Structured content section. | Brand copy, article, help text, legal reference. | Brand Library, Product Library, Digital Asset Library. | Most templates. | V1.0 | Planned | Does not store source content. |
| Image Gallery | Present approved image collection. | Approved image asset references. | Image collection display. | Image asset, product image, brand image. | Digital Asset Repository, Digital Asset Library. | Product, brand, blog, technology, compliance. | V1.0 | Planned | Does not copy media. |
| Product Card | Present one product summary. | Product reference and approved product content. | Product summary entry. | Product profile, category, media asset. | Product Repository, Product Library, Digital Asset Library. | Product grid, related product, search. | V1.0 | Planned | Does not own product data. |
| Product Grid | Present multiple product summaries. | Product Card references. | Product listing section. | Product category, product profile list. | Product Repository, Product Library, Digital Asset Library. | Category, home, search, related sections. | V1.0 | Planned | Does not create product list truth. |
| Brand Card | Present one brand summary or proof point. | Brand reference and approved brand content. | Brand summary entry. | Brand identity, brand story, brand asset. | Brand Repository, Brand Library, Digital Asset Library. | Home, About, Brand Story-related sections. | V1.0 | Planned | Does not create brand rules. |
| Feature Card | Present approved feature, benefit, or trust point. | Approved feature or benefit content. | Feature summary entry. | Product feature, brand proof, trust point. | Product Library, Brand Library, Digital Asset Library. | Home, product, technology, compliance, help. | V1.0 | Planned | Does not create unsupported claims. |
| Technology Block | Present approved technical explanation. | Technical content references. | Technical explanation section. | Technical explanation, mechanism, usage principle. | Product Library, Digital Asset Library. | Technology, product, blog, help. | V1.0 | Planned | Does not create technical truth. |
| Compliance Block | Present approved compliance evidence. | Compliance content and asset references. | Compliance evidence section. | Certificate, compliance statement, safety reference. | Product Library, Digital Asset Repository, Digital Asset Library. | Compliance, product, FAQ, download. | V1.0 | Planned | Does not create compliance records. |
| Media Gallery | Present approved media assets. | Media asset references. | Media display section. | Image, video, document preview. | Digital Asset Repository, Digital Asset Library. | Product, brand, technology, blog, download. | V1.0 | Planned | Does not duplicate assets. |
| Download List | Present approved downloadable references. | Download asset references. | Download entry list. | File, guide, document, product download. | Digital Asset Repository, Digital Asset Library, Product Library. | Downloads, product, compliance, help, FAQ. | V1.0 | Planned | Does not own file records. |
| FAQ Accordion | Present approved questions and answers. | FAQ references. | Structured FAQ display. | FAQ item, support answer, product usage answer. | Product Library, Brand Library, Digital Asset Library. | FAQ, product, help, compliance. | V1.0 | Planned | Does not create support truth. |
| CTA Banner | Present approved next-action routes. | Route and action references. | CTA route block. | Product route, contact route, download route, Amazon route. | Brand Library, Product Library, Digital Asset Library. | Home, product, blog, help, contact, 404. | V1.0 | Planned | Does not create workflow or transaction data. |
| Newsletter Block | Reserved newsletter presentation. | Reserved newsletter reference. | Reserved sign-up presentation. | Reserved consent and contact reference. | Brand Library, Digital Asset Library. | Reserved. | V1.0 | Reserved | Does not authorize collection or automation. |
| Search Box | Present website search entry. | Search scope reference. | Search entry point. | Approved page content reference. | Brand Library, Product Library, Digital Asset Library. | Header, utility, search result. | V1.0 | Planned | Does not create search engine or database. |
| Pagination | Present listing navigation. | Listing page references. | Previous, next, and page route controls. | Page list, article list, product list, download list. | Product Library, Brand Library, Digital Asset Library. | Blog, category, downloads, search. | V1.0 | Planned | Does not create list data. |
| Footer | Present persistent routes and legal/support access. | Approved route, brand, legal, and support references. | Footer route area. | Brand identity, legal reference, support route. | Brand Library, Product Library, Digital Asset Library. | All templates. | V1.0 | Planned | Does not create legal source records. |
| Cookie Banner | Present cookie notice reference. | Approved cookie notice reference. | Cookie notice presentation. | Cookie notice, legal notice. | Brand Library, Digital Asset Library. | All public templates when required. | V1.0 | Planned | Does not define tracking or consent system. |
| Language Switcher | Present language route selection. | Approved language route references. | Language selection route. | Language version reference. | Brand Library, Product Library, Digital Asset Library. | Header, footer, utility. | V1.0 | Planned | Does not create independent translations. |
| 404 Message | Present unavailable page recovery. | Recovery message and route references. | Recovery message with routes. | Brand message, product route, help route, contact route. | Brand Library, Product Library, Digital Asset Library. | 404 Template. | V1.0 | Planned | Does not create recommendation engine. |

## Definition Rule

Each component owns presentation responsibility only.

Source truth remains in Repository and Library modules.

