# Routing Architecture

## Purpose

Define Official Website routing architecture.

This document defines routing concepts only. It does not define URL implementation, router code, framework behavior, or deployment configuration.

## Routing Types

| Routing Type | Purpose | Source |
|---|---|---|
| Application Routing | Routes the Official Website as an application inside Digital Platform. | Digital Platform application catalog. |
| Page Routing | Routes between website pages. | Page Routing and Navigation Map. |
| SEO Routing | Supports indexable pages and search-discoverable paths. | Website IA, Content Architecture, SEO Rendering Strategy. |
| Internal Linking Routing | Connects related content, products, support, downloads, and trust pages. | Internal Link Rule. |
| External Routing | Routes users to approved external destinations such as Amazon Purchase. | Product Detail and CTA Banner references. |

## Application Routing

```text
Digital Platform
-> Official Website
-> Website Page
```

Application Routing establishes Official Website as one Digital Platform application.

It does not create a new Platform, Layer, Framework, or Engine.

## Page Routing

Page Routing follows the page relationships already defined in Website Navigation & User Journey Architecture V1.

Core page routes include:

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
19. Search Results, reserved.

## SEO Routing

SEO Routing must support stable indexable routes for:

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

SEO routes must render from approved Repository / Library references only.

## Internal Linking Routing

Internal Linking Routing supports:

1. Blog / News Detail to Product Detail.
2. Technology to Product Detail.
3. FAQ to Product Detail.
4. Help Article to Product Detail.
5. Product Detail to Downloads.
6. Product Detail to FAQ.
7. Product Detail to Amazon Purchase.
8. Support pages to Contact.

## Amazon Ref Traffic Routing

Amazon referral routing is supported through:

```text
SEO Page
-> Related Product
-> Product Detail
-> Amazon Purchase
```

Amazon Purchase is an external route only.

It is not a website checkout, transaction system, customer portal, data source, workflow, automation, or agent.

## Reserved Routing

Search Results and Knowledge Page routing remain reserved.

Reserved routing does not authorize search engine implementation, AI Knowledge implementation, database indexing, automation, or agent behavior.

## Boundary

Routing Architecture does not modify Website Navigation. It restates technical routing concepts based on approved navigation architecture.

It does not add Layer, Framework, Engine, Workflow, Capability, Automation, or Agent.

