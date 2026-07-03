# Project Structure

## Purpose

Define the future Official Website project structure specification.

This document defines structure rules only. It does not create directories, write code, or implement a website.

## Recommended Project Structure

```text
website/
-> source/
-> components/
-> pages/
-> layouts/
-> assets/
-> public/
-> content/
-> utilities/
-> configuration/
-> documentation/
```

## Structure Rule

The structure must support:

1. Component reuse.
2. Page template assembly.
3. Repository and Library references.
4. SEO rendering.
5. Asset delivery.
6. Performance optimization.
7. Accessibility consistency.
8. Documentation traceability.

## Directory Responsibility Summary

| Directory | Responsibility |
|---|---|
| `source/` | Root for website source implementation when future development is approved. |
| `components/` | Reusable pure rendering components from Component Catalog. |
| `pages/` | Page implementations based on Page Template Catalog. |
| `layouts/` | Shared structural layouts for pages and templates. |
| `assets/` | Local implementation references for approved assets only when needed. |
| `public/` | Public static files required for website delivery. |
| `content/` | Reference mapping or structured content adapters only; not Website Data. |
| `utilities/` | Shared helper functions for rendering, formatting, and references. |
| `configuration/` | Website configuration, routing configuration, SEO defaults, and build settings. |
| `documentation/` | Project-level implementation documentation and change records. |

## Source-of-Truth Rule

Project structure must not become a source of truth.

Product, brand, asset, legal, compliance, help, and article truth remains in Repository and Library sources.

## Boundary

Project Structure does not select framework, package manager, hosting setup, deployment workflow, or code implementation.

It does not add Layer, Framework, Engine, Workflow, Capability, Automation, or Agent.

