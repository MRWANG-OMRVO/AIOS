# Directory Convention

## Purpose

Define directory responsibilities for future Official Website development.

This document is a convention only. It does not create folders or code.

## Directory Rules

| Directory | Responsibility | Must Not |
|---|---|---|
| `source/` | Contains future website application source. | Must not contain business source-of-truth data. |
| `components/` | Contains reusable components aligned to Component Catalog. | Must not contain page-specific business data. |
| `pages/` | Contains page entries aligned to Page Template Catalog and Routing Architecture. | Must not duplicate Repository or Library content. |
| `layouts/` | Contains shared structural wrappers and page composition helpers. | Must not define new IA or navigation rules. |
| `assets/` | Contains implementation-local asset references when required. | Must not copy Digital Asset Repository as an independent asset store. |
| `public/` | Contains public static delivery files required by implementation. | Must not become a business data store. |
| `content/` | Contains reference adapters, fixtures for development, or structured content maps. | Must not become Website Data or copied Repository data. |
| `utilities/` | Contains shared helpers for formatting, rendering, references, SEO, and accessibility. | Must not contain business logic that changes source truth. |
| `configuration/` | Contains build, route, SEO, environment, and project configuration. | Must not contain secrets or business records. |
| `documentation/` | Contains implementation notes, decisions, and project documentation. | Must not replace architecture documents. |

## Directory Naming Rule

Directory names should be lowercase English words.

Use clear plural nouns for collections:

1. `components`.
2. `pages`.
3. `layouts`.
4. `assets`.
5. `utilities`.
6. `documentation`.

Avoid unclear abbreviations.

## Directory Boundary

Directories organize implementation.

Directories do not create new Digital Platform architecture, Repository, Library, Layer, Framework, Engine, Workflow, Capability, Automation, or Agent.

