# Breadcrumb Rule

## Purpose

Define breadcrumb rules for the Official Website application.

## Breadcrumb Purpose

Breadcrumbs help users understand page position and return to higher-level pages.

Breadcrumbs are navigation aids only. They do not create data hierarchy, Repository hierarchy, Library hierarchy, or business ownership.

## Breadcrumb Patterns

| Page | Breadcrumb Pattern |
|---|---|
| Home | Home |
| About OMRVO | Home -> About OMRVO |
| Brand Story | Home -> Brand Story |
| Products | Home -> Products |
| Product Detail | Home -> Products -> Product Detail |
| Technology | Home -> Technology |
| Quality & Compliance | Home -> Quality & Compliance |
| Blog / News | Home -> Blog / News |
| Blog / News Detail | Home -> Blog / News -> Blog / News Detail |
| Help Center | Home -> Help Center |
| Help Article | Home -> Help Center -> Help Article |
| FAQ | Home -> Help Center -> FAQ |
| Downloads | Home -> Downloads |
| Download Detail | Home -> Downloads -> Download Detail |
| Contact | Home -> Contact |
| Privacy Policy | Home -> Privacy Policy |
| Terms of Service | Home -> Terms of Service |
| Search Results | Home -> Search Results |
| Knowledge Page, reserved | Home -> Search Results -> Knowledge Page |

## Breadcrumb Rule

Breadcrumbs must:

1. Start with Home.
2. Use page names defined in the Official Website page catalog.
3. Follow page hierarchy from Website Information Architecture V1.
4. Support user return to parent or section pages.
5. Avoid implying source ownership or data ownership.

## Product Breadcrumb Rule

Product Detail breadcrumbs may include a product category when the category exists in Product Repository or Product Library.

Example:

```text
Home -> Products -> Product Category -> Product Detail
```

Product category breadcrumbs must reference Product Repository or Product Library and must not create Website Data.

## Article Breadcrumb Rule

Blog / News Detail breadcrumbs may include an article category when the category is approved through Brand Library or Product Library.

Example:

```text
Home -> Blog / News -> Article Category -> Blog / News Detail
```

Article category breadcrumbs must not create independent content taxonomy outside approved references.

## Boundary

Breadcrumbs do not create Layer, Framework, Engine, Workflow, Capability, Automation, or Agent.

