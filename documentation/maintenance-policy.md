# Maintenance Policy

Version: V1  
Project: WEBSITE-RELEASE  
Task: WEBSITE-RELEASE-0002  
Status: Active

## Purpose

This policy defines the allowed and prohibited changes after Website V1.0.0 release closure.

Website V1.0.0 is now in Maintenance Mode.

## Allowed Maintenance Changes

| Change Type | Status | Rule |
|---|---|---|
| Content Update | Allowed | Must use Repository / Library references |
| Repository Data Update | Allowed | Data-only update; no structure change |
| Library Update | Allowed | Library content update; no structure change |
| Security Patch | Allowed | Must preserve current architecture |
| Bug Fix | Allowed | Must not introduce new pages or systems |
| SEO Content Update | Allowed | Must use existing SEO provider and route rules |
| Canonical Correction | Allowed | Must preserve canonical URL model |
| Accessibility Correction | Allowed | Must preserve component boundaries |

## Prohibited Maintenance Changes

| Change Type | Status |
|---|---|
| Architecture Change | Prohibited |
| Repository Structure Change | Prohibited |
| Library Structure Change | Prohibited |
| Global Layout Reconstruction | Prohibited |
| Routing Reconstruction | Prohibited |
| Design System Reconstruction | Prohibited |
| New Layer | Prohibited |
| New Framework | Prohibited |
| New Engine | Prohibited |
| New Workflow | Prohibited |
| New Capability | Prohibited |
| New Automation | Prohibited |
| New Agent | Prohibited |

## Maintenance Boundary

Maintenance Mode protects the V1.0.0 release baseline.

Any work that requires new architecture, new page systems, new routing models, new Repository structures, new Library structures, or a reconstructed layout must be moved to a future Website V2 task.

## Required Review For Maintenance

Every maintenance change must confirm:

- Website Version remains compatible with V1.0.0.
- Repository / Library relationship remains Reference Only.
- Components do not directly read Repository files.
- Pages continue to consume Mapping Result only.
- SEO, canonical, and JSON-LD output remain valid.
- No internal paths, debug endpoints, or mock data are exposed.

## Maintenance Status

Maintenance Mode: **Enabled**
