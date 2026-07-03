# Products Reference Contract

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0009  
Status: Active

## Purpose

Defines Product Center reference rules.

## Contract

Product Center content follows:

`Product Repository / Product Library Reference -> Repository Adapter -> Products Content Mapping -> Mapping Result -> Component`

## Reference Rule

- Product pages do not read Repository or JSON files directly.
- Product components do not import Repository Adapter or Repository Reference helpers.
- Product data is not copied into page or component code.
- Reserved sections may display only reserved status and mapped reference label.

## Sources

| Source | Use |
|---|---|
| Product Repository | Page meta, CTA, reserved contexts, product center scope |
| Product Library | Product cards, categories, grid display objects |

## Required Fields

Product Grid requires `category`, `title`, and `description`. `mediaLabel` is optional.

## Update Strategy

Repository field changes are isolated in `config/products-content.mapping.mjs`. Component rendering remains stable.
