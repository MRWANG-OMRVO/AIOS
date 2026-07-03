# Compliance Review

## Output Schema
Reference: `11_OUTPUT_SCHEMA/compliance-review-schema.md`

## Responsible Agent
Reference: `10_AGENTS/COMPLIANCE_REVIEW_AGENT/`

## Runtime Stage
Reference: `14_PROJECT_RUNTIME/review-gates.md`

## Compliance Status
- Project Status: Draft
- Review Result: not_pass
- Handoff Status: blocked
- Manager Gate: Gate 3 Compliance Review not passed

## Current Review Position
Compliance cannot pass at this stage because required product, label, and marketplace information is not yet available.

## Required Field Check Summary
- UPC: unknown
- Transparency: unknown
- Made in China: unknown
- Net Contents: unknown
- Target User: unknown
- Warnings: unknown
- Ingredient statement: unknown
- Company information: unknown
- Batch or lot requirement: unknown

## Why Compliance Is Not Passed
The case is real, but the source information needed for compliance review has not been supplied. Keeping this as `not_pass` prevents the Manager from generating a Final Packaging Work Package too early.

## Required Next Inputs
- Final product specification
- Final ingredient or composition statement
- Net contents
- Intended user and use context
- Warning requirements
- Origin and company information
- Amazon code requirements if applicable
- Marketplace or channel requirements

## Related Knowledge
- `12_KNOWLEDGE/packaging-compliance-knowledge.md`
- `12_KNOWLEDGE/amazon-packaging-guidelines.md`
- `12_KNOWLEDGE/packaging-materials.md`

## Related Runtime
- `14_PROJECT_RUNTIME/review-gates.md`
- `14_PROJECT_RUNTIME/handoff-rules.md`
