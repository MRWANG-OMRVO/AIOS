# Print Review

## Output Schema
Reference: `11_OUTPUT_SCHEMA/print-precheck-schema.md`

## Responsible Agent
Reference: `10_AGENTS/PRINT_PRECHECK_AGENT/`

## Runtime Stage
Reference: `14_PROJECT_RUNTIME/review-gates.md`

## Print Status
- Project Status: Draft
- Precheck Result: not_pass
- Handoff Status: blocked
- Manager Gate: Gate 4 Print Review not passed

## Current Review Position
Print Precheck cannot pass because artwork, dieline, barcode files, QR code files, and supplier print requirements are not yet available.

## Print Check Summary
- Bleed: not_checked
- Safety Margin: not_checked
- Barcode Position: not_checked
- QR Code Position: not_checked
- Font Readability: not_checked
- Color Consistency: not_checked
- Dieline Fit: not_checked

## Why Print Approval Is Blocked
Runtime requires Print Precheck before final completion. Without artwork and dieline files, any print approval would be speculative and unsafe for production.

## Required Next Inputs
- Final or near-final artwork
- Dieline
- Supplier print specifications
- Barcode assets
- QR code assets if used
- Color references
- Material and finish decisions

## Related Knowledge
- `12_KNOWLEDGE/printing-process.md`
- `12_KNOWLEDGE/typography-guidelines.md`
- `12_KNOWLEDGE/color-system.md`
- `12_KNOWLEDGE/iconography-guidelines.md`
- `12_KNOWLEDGE/packaging-materials.md`

## Related Runtime
- `14_PROJECT_RUNTIME/review-gates.md`
- `14_PROJECT_RUNTIME/handoff-rules.md`
