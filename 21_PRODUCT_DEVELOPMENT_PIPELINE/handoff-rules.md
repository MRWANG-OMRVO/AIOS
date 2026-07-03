# Handoff Rules

## Purpose
Define department handoff rules for Product Development Pipeline V1.

## Product R&D to Packaging Design

### Trigger
Stage 10 Packaging Input is ready and Gate 10 is approved.

### Required Package
- Product Information for Packaging
- Packaging Constraints
- Label Requirements
- Required Claims and Warnings
- Compliance Spec
- SKU facts
- Net content and physical spec
- Handoff Notes

### Rules
- Product R&D provides facts and constraints.
- Packaging Design owns packaging design execution after handoff.
- Product R&D must not perform packaging design in this pipeline.
- Missing facts must be returned before design execution.

## Product R&D to E-commerce Operation

### Trigger
Stage 11 Operation Input is ready and Gate 11 is approved.

### Required Package
- Listing Input
- Key Selling Points
- Product Facts
- Channel Constraints
- Compliance Restrictions
- SKU Plan
- Release timing note

### Rules
- Product R&D provides product facts and constraints.
- E-commerce Operation owns listing and operation execution after handoff.
- Product R&D must not publish listings or run operation actions in this pipeline.
- Claims must stay within evidence and compliance restrictions.

## Product R&D to Supply Chain

### Trigger
Supplier, material, packaging component, MOQ, lead time, cost, or availability dependency requires supply chain action.

### Required Package
- Supplier Candidate List
- Material Dependency
- Packaging Dependency
- Supplier Mapping
- MOQ / Lead Time / Cost Note
- Document Status
- Risk Note

### Rules
- Product R&D provides requirements and dependency context.
- Supply Chain owns sourcing execution, supplier communication, purchase execution, and supplier follow-up.
- Product R&D must not execute purchase or supplier operation actions in this pipeline.

## General Handoff Rules
- Handoff must identify receiving department.
- Handoff must identify owner.
- Handoff must include version and date.
- Handoff must list open risks.
- Handoff must not skip Review Gate.

## Version
V1.0 Draft
