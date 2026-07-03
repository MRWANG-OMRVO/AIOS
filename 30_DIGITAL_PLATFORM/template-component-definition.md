# Template Component Definition

## Purpose

Define component responsibilities used by Official Website page templates.

Components in this document are page composition responsibilities only.

They are not an independent Framework, Layer, Engine, Workflow, Capability, Automation, or Agent.

## Component Responsibility Catalog

| Component | Responsibility | Reference Requirement | Boundary |
|---|---|---|---|
| Header | Provide consistent page identity and access to navigation areas. | Brand Library, Digital Asset Library. | Does not define visual style or implementation code. |
| Navigation | Provide primary, secondary, footer, and utility routes. | Page routing and navigation references. | Does not create new IA, workflow, or data ownership. |
| Hero | Present the main page message and page context. | Brand Library, Product Library, Digital Asset Library, according to template. | Does not create unapproved claims or visual design. |
| Content Block | Present approved text, explanations, articles, legal notices, or support content. | Brand Library, Product Library, Digital Asset Library. | Does not store Website Data or source text independently. |
| Product Block | Present product category, product summary, related product, or product evidence. | Product Repository, Product Library, Digital Asset Library. | Does not maintain product master data or SKU truth. |
| Brand Block | Present brand story, brand positioning, brand trust, or brand language. | Brand Repository, Brand Library, Digital Asset Library. | Does not create independent brand rules. |
| Media Block | Present approved images, video, documents, or visual assets. | Digital Asset Repository, Digital Asset Library. | Does not copy media resources as independent assets. |
| Download Block | Provide approved download references and file access routes. | Digital Asset Repository, Digital Asset Library, Product Library. | Does not rename, duplicate, or own asset records. |
| FAQ Block | Present structured questions and answers. | Product Library, Brand Library, Digital Asset Library. | Does not create independent product, support, or compliance truth. |
| CTA Block | Route to approved next actions such as Product Detail, Amazon Purchase, Downloads, Help Center, or Contact. | Navigation rules, Product Library, Brand Library, Digital Asset Library. | Does not create transaction data, workflow, or automation. |
| Footer | Provide persistent company, product, trust, support, content, and legal routes. | Brand Library, Product Library, Digital Asset Library. | Does not create independent navigation hierarchy or legal source records. |

## Component Composition Rule

Templates may include one or more component responsibilities.

Component order and visual presentation are implementation concerns and are not defined in this task.

## Component Reference Rule

Every component that displays business content must reference approved Repository or Library sources.

Components must not create Website Data, copy business data, or directly reference databases.

## Component Boundary

Component definitions must remain subordinate to page templates.

Component definitions must not become a component library, design system, framework, engine, workflow, capability, automation, or agent.

