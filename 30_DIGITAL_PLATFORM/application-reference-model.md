# Application Reference Model

## Purpose

Define how Digital Platform applications reference official data and assets.

## Reference Only Rule

All Digital Platform applications must follow Reference Only.

They must not:

1. Maintain their own product data.
2. Maintain their own brand data.
3. Copy media resources as independent assets.
4. Directly reference a database.
5. Become a source of truth.

## Official Reference Sources

Applications may reference:

| Reference Source | Use |
|---|---|
| Product Repository | Official product records and product structure references. |
| Brand Repository | Official brand records and brand structure references. |
| Digital Asset Repository | Official asset records and asset identity references. |
| Product Library | Approved product content and product-facing reusable information. |
| Brand Library | Approved brand content, copy, rules, and brand-facing reusable information. |
| Digital Asset Library | Approved asset usage, media access, documents, and downloadable resources. |

## Reference Relationship

```text
Repository / Library
-> Repository Reference
-> Component, reserved
-> Page
-> Application
-> Digital Platform
```

## Application Consumption Model

Applications consume referenced information through page and component structures.

Component is reserved as a future application structure term. It does not create implementation scope in this task.

## Data Ownership Rule

| Information Type | Owner Source | Application Role |
|---|---|---|
| Product profile | Product Repository / Product Library | Reference and present. |
| Product category | Product Repository / Product Library | Reference and organize. |
| SKU reference | Product Repository / Product Library | Reference and present. |
| Brand identity | Brand Repository / Brand Library | Reference and present. |
| Brand copy | Brand Repository / Brand Library | Reference and publish. |
| Media asset | Digital Asset Repository / Digital Asset Library | Reference and display or provide access. |
| Download file | Digital Asset Repository / Digital Asset Library | Reference and provide access. |
| Help content | Product Library / Brand Library / Digital Asset Library | Reference and publish. |
| Blog content | Brand Library / Product Library / Digital Asset Library | Reference and publish. |
| Contact information | Brand Library and approved contact policy references | Reference and route. |

## Database Rule

Applications do not directly reference databases.

Any data displayed by an application must pass through Repository or Library reference.

