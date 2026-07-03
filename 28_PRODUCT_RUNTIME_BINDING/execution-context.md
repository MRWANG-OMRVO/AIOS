# Execution Context

## Execution Context Definition
Execution Context is the runtime envelope passed through Hook, Validation, Gate, Action, Log, and State Update.

## Required Context Fields

| Field | Description |
|---|---|
| Execution Context ID | Unique runtime context identifier. |
| Trigger Source | Source that triggered the hook. |
| Product ID | Canonical or legacy Product ID. |
| Product Family ID | Product Family reference where available. |
| Internal SKU | Internal SKU where applicable. |
| Marketplace SKU | Marketplace SKU where applicable. |
| Formula Revision | Formula Revision where applicable. |
| BOM ID | BOM reference where applicable. |
| Specification ID | Specification reference where applicable. |
| Deliverable ID | Packaging, Listing, Compliance, or Release deliverable reference. |
| Hook ID | Enforcement Hook ID. |
| Validation ID | Enforcement Validation ID. |
| Current State | Product runtime state before validation. |
| Requested Transition | Target state or pipeline movement. |
| Actor / Owner | Responsible user or role. |
| Timestamp | Runtime event timestamp. |

## Context Rules
- Execution Context must be immutable during a single validation pass.
- Corrections must create a new retry context.
- Context must be logged with validation and gate results.
