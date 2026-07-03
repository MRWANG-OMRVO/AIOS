# Website Technical Architecture V1

## Purpose

Define the technical architecture for the Official Website application.

This document defines architecture only. It does not design UI, write code, implement the website, select a frontend framework, or create deployment automation.

## Technical Architecture Scope

Website Technical Architecture V1 defines:

1. Rendering Architecture.
2. Data Consumption View.
3. Component Rendering Model.
4. Page Assembly Model.
5. Routing Architecture.
6. SEO Rendering Strategy.
7. Asset Delivery Strategy.
8. Caching Strategy, concept only.

The term Data Consumption View is used to avoid creating a new AIOS Layer.

## Technical Path

```text
Component
-> Render
-> Page
-> Application
-> Digital Platform
```

## Page Assembly Rule

```text
Page = Template + Components + Repository References
Component = Pure Rendering Unit
Template = Structural Composition View
```

Components render approved referenced content.

Templates compose components into page structure.

Pages are generated from templates, components, and Repository / Library references.

The Official Website is the application that publishes pages inside Digital Platform.

## Rendering Architecture

| Rendering Model | Status | Use |
|---|---|---|
| Static Rendering | Required for stable SEO and trust pages. | Home, About OMRVO, Brand Story, Products, Product Detail, Technology, Quality & Compliance, Blog / News, Blog / News Detail, Help Center, FAQ, Downloads, Privacy Policy, Terms of Service, 404. |
| Dynamic Rendering | Reserved. | Search Result Template, reserved; future personalized or query-based views only after separate approval. |
| Hybrid Rendering | Preferred. | Static page generation for core content with controlled refresh and conceptual cache renewal for approved reference updates. |

## Data Consumption View

Website does not hold data.

Website consumes approved references from:

1. Product Repository.
2. Brand Repository.
3. Digital Asset Repository.
4. Product Library.
5. Brand Library.
6. Digital Asset Library.

Website must not create Website Data, Component Database, page database, search database, or direct database connections.

## Rendering Responsibility

| Unit | Responsibility |
|---|---|
| Component | Pure rendering unit for display, reference, and composition. |
| Template | Structural composition view for arranging components. |
| Page | Generated output from template, component, and official references. |
| Application | Official Website route and publication surface. |
| Platform | Digital Platform container for applications and reference rules. |

## Caching Concept

Caching is a delivery and performance concept only.

Caching must not become a data source, source of truth, workflow, automation, or database.

Static SEO pages, product pages, media assets, and downloads should be cacheable.

Dynamic or reserved search outputs must use controlled cache rules if implemented in a future approved task.

## Boundary

Website Technical Architecture V1 does not modify AIOS Foundation, Repository, Library, Digital Platform IA, Content, Navigation, Template, or Component architecture.

It does not add Layer, Framework, Engine, Workflow, Capability, Automation, or Agent.

