# SEO Rendering Strategy

## Purpose

Define how Official Website rendering supports SEO, Google indexing, and Amazon referral traffic.

This document defines SEO rendering architecture only. It does not write code, implement metadata, create content, or run SEO automation.

## SEO Rendering Rule

SEO pages should use Static Rendering or Hybrid Rendering with static output for indexable content.

SEO content must reference approved sources:

1. Product Repository.
2. Brand Repository.
3. Digital Asset Repository.
4. Product Library.
5. Brand Library.
6. Digital Asset Library.

SEO must not create unapproved product claims, brand claims, compliance claims, or Website Data.

## SSR / SSG Strategy

The terms SSR and SSG are used as rendering concepts only and do not select a framework.

| Page Type | Rendering Strategy | Google Index | Amazon Ref Traffic |
|---|---|---|---|
| Home | SSG / Static preferred | Yes | Indirect. |
| About OMRVO | SSG / Static preferred | Yes | Indirect trust support. |
| Brand Story | SSG / Static preferred | Yes | Indirect trust support. |
| Products | SSG / Static preferred | Yes | Product discovery support. |
| Product Detail | SSG / Hybrid preferred | Yes | Primary Amazon referral support. |
| Technology | SSG / Static preferred | Yes | Supports product education and referral routing. |
| Quality & Compliance | SSG / Static preferred | Yes | Supports trust and referral routing. |
| Blog / News | SSG / Static preferred | Yes | Topic discovery support. |
| Blog / News Detail | SSG / Hybrid preferred | Yes | Strong Amazon referral support through related product links. |
| Help Center | SSG / Static preferred | Yes | Support discovery. |
| Help Article | SSG / Hybrid preferred | Yes | Product support and referral support. |
| FAQ | SSG / Static preferred | Yes | Product and support discovery. |
| Downloads | SSG / Static preferred | Yes | Asset discovery and trust support. |
| Download Detail | SSG / Hybrid optional | Optional | Product support only. |
| Contact | SSG / Static preferred | Optional | No direct Amazon role. |
| Privacy Policy | SSG / Static preferred | No primary SEO role. | No. |
| Terms of Service | SSG / Static preferred | No primary SEO role. | No. |
| 404 | Static | No index. | No. |
| Search Results, reserved | Dynamic / Hybrid reserved | No index by default. | No direct role. |

## Google Index Pages

Pages intended for Google indexing:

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
14. Download Detail, optional.

## Amazon Referral Pages

Pages that may support Amazon referral traffic:

1. Product Detail.
2. Products.
3. Blog / News Detail.
4. Technology.
5. Quality & Compliance.
6. FAQ.
7. Help Article.
8. Downloads.

## Amazon Referral Path

```text
Google Index Page
-> Related Product
-> Product Detail
-> Amazon Purchase
```

Amazon Purchase is an external conversion route only.

The website must not store transaction data or customer purchase data.

## SEO Cache Rule

SEO pages must be cacheable.

Cache refresh may occur when approved Repository or Library references change.

Cache is a delivery concept only and must not become source of truth, automation, or database.

## Boundary

SEO Rendering Strategy does not create SEO automation, content workflow, indexing engine, search engine, or agent.

It does not add Layer, Framework, Engine, Workflow, Capability, Automation, or Agent.

