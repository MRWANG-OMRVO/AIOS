# Template Reference Model

## Purpose

Define how Official Website page templates reference Repository and Library sources.

## Reference Only Rule

All templates follow Reference Only.

Templates must not:

1. Establish Website Data.
2. Copy product data.
3. Copy brand data.
4. Copy media resources as independent assets.
5. Directly reference databases.
6. Become a source of truth.

## Official Reference Sources

Templates may reference only:

1. Product Repository.
2. Brand Repository.
3. Digital Asset Repository.
4. Product Library.
5. Brand Library.
6. Digital Asset Library.

## Template Reference Flow

```text
Repository / Library
-> Reference Object
-> Template Content Region
-> Component Responsibility
-> Page Output
```

## Template to Source Map

| Template | Required Source |
|---|---|
| Home Template | Brand Library, Product Library, Digital Asset Library. |
| About Template | Brand Repository, Brand Library, Digital Asset Library. |
| Category Template | Product Repository, Product Library, Digital Asset Library. |
| Product Detail Template | Product Repository, Product Library, Digital Asset Repository, Digital Asset Library. |
| Technology Template | Product Library, Digital Asset Library. |
| Compliance Template | Product Library, Digital Asset Repository, Digital Asset Library. |
| Blog List Template | Brand Library, Product Library, Digital Asset Library. |
| Blog Detail Template | Brand Library, Product Library, Digital Asset Library. |
| Help Center Template | Product Library, Brand Library, Digital Asset Library. |
| FAQ Template | Product Library, Brand Library, Digital Asset Library. |
| Download Template | Digital Asset Repository, Digital Asset Library, Product Library. |
| Contact Template | Brand Library, Digital Asset Library, approved contact policy references. |
| Legal Template | Brand Library, Digital Asset Library, approved legal references for website use. |
| 404 Template | Brand Library, Product Library, Digital Asset Library. |
| Search Result Template, reserved | Product Repository, Brand Repository, Digital Asset Repository, Product Library, Brand Library, Digital Asset Library. |

## Reference Object Map

| Reference Object | Source | Template Usage |
|---|---|---|
| Brand identity | Brand Repository / Brand Library | Home, About, Brand Story-related content, Footer. |
| Brand copy | Brand Library | Home, About, Blog, Contact, Legal. |
| Product category | Product Repository / Product Library | Category, Product Detail, Search Result. |
| Product profile | Product Repository / Product Library | Product Detail, Category, Blog Detail, Help Center, FAQ. |
| SKU reference | Product Repository / Product Library | Product Detail only when approved. |
| Technical explanation | Product Library | Technology, Product Detail, Blog Detail, Help Center, FAQ. |
| Compliance statement | Product Library / Digital Asset Library | Compliance, Product Detail, FAQ, Downloads. |
| Media asset | Digital Asset Repository / Digital Asset Library | Any template that displays media. |
| Download file | Digital Asset Repository / Digital Asset Library | Product Detail, Compliance, Help Center, FAQ, Download. |
| Article or news item | Brand Library / Product Library | Blog List, Blog Detail, Home. |
| Support article or FAQ | Product Library / Brand Library | Help Center, FAQ, Product Detail. |
| Contact reference | Brand Library / Digital Asset Library | Contact, Footer, CTA Block. |
| Legal reference | Brand Library / Digital Asset Library | Legal Template. |

## SEO Reference Rule

SEO fields and SEO-oriented content must reference approved Brand Library, Product Library, or Digital Asset Library content.

SEO must not create unapproved product claims, brand claims, compliance claims, or duplicate business data.

## Future Extension Rule

Future templates may be added only when they follow the same Reference Only model and do not create new Repository, Library, Framework, Engine, Workflow, Capability, Automation, Agent, or Layer.

