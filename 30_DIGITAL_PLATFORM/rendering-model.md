# Rendering Model

## Purpose

Define Official Website rendering models and page rendering responsibilities.

This document is architecture only. It does not select a framework, write code, or implement rendering.

## Rendering Models

| Model | Status | Definition | Boundary |
|---|---|---|---|
| Static Rendering | Required | Page output is generated from approved Repository / Library references before user request or as a static publish artifact. | Does not create Website Data. |
| Dynamic Rendering | Reserved | Page output is generated at request time from approved references. | Reserved and not implemented in this task. |
| Hybrid Rendering | Preferred | Stable pages use static rendering, while reserved or frequently refreshed views may use controlled dynamic generation and cache refresh in future implementation. | Does not create a new Framework, Engine, or Automation. |

## Required Static Pages

The following pages must support static rendering for SEO, trust, and performance:

1. Home.
2. About OMRVO.
3. Brand Story.
4. Products.
5. Product Detail.
6. Technology.
7. Quality & Compliance.
8. Blog / News.
9. Blog / News Detail.
10. Help Center.
11. Help Article.
12. FAQ.
13. Downloads.
14. Download Detail.
15. Contact.
16. Privacy Policy.
17. Terms of Service.
18. 404.

## Dynamic Rendering, Reserved

Dynamic Rendering is reserved for:

1. Search Result Template, reserved.
2. Future query-based views.
3. Future language or market-specific routing when separately approved.

Dynamic Rendering must still consume only approved Repository / Library references.

## Hybrid Rendering, Preferred

Hybrid Rendering is preferred for Official Website because it supports:

1. Static SEO pages.
2. Controlled refresh when Repository or Library references change.
3. Cached product, content, help, download, and media pages.
4. Reserved future dynamic search without changing the source-of-truth rule.

## Cache Requirement by Page Type

| Page Type | Rendering Model | Cache Requirement |
|---|---|---|
| Home | Static / Hybrid | Must cache. |
| Brand and company pages | Static / Hybrid | Must cache. |
| Product category pages | Static / Hybrid | Must cache. |
| Product detail pages | Static / Hybrid | Must cache. |
| Technology pages | Static / Hybrid | Must cache. |
| Compliance pages | Static / Hybrid | Must cache. |
| Blog / News pages | Static / Hybrid | Must cache. |
| Help and FAQ pages | Static / Hybrid | Must cache. |
| Download pages | Static / Hybrid | Must cache page output; asset delivery follows asset cache rules. |
| Contact page | Static / Hybrid | Should cache. |
| Legal pages | Static / Hybrid | Must cache. |
| 404 page | Static | Must cache. |
| Search Results, reserved | Dynamic / Hybrid reserved | Must use controlled cache if implemented later. |

## Component Rendering Model

Component rendering is pure rendering.

Component input is a reference object from Repository or Library.

Component output is page-ready display content.

Component rendering must not save, mutate, own, or duplicate business data.

