# Designer Output

## Purpose
Define required outputs for Packaging Designer.

## Required Outputs
- Packaging Proposal
- Visual Direction
- AI Prompt Package
- Compliance Checklist
- Print Checklist

## Packaging Proposal
The top-level design proposal produced by Designer.

Must include:
- Design concept
- Why this direction is proposed
- Packaging role split
- Key design decisions
- Case references
- Knowledge references
- Open risks

## Visual Direction
Defines the proposed visual system.

Must include:
- Brand tone
- Color direction
- Typography direction
- Layout direction
- Icon direction
- Material or finish direction

Schema reference:
- `11_OUTPUT_SCHEMA/visual-direction-schema.md`

## AI Prompt Package
Defines prompt-ready image generation instructions.

Must include:
- Packaging rendering prompt direction
- Amazon main image prompt direction
- A+ image prompt direction
- Scene image prompt direction
- Detail image prompt direction
- Negative prompt rules

Schema reference:
- `11_OUTPUT_SCHEMA/ai-image-prompt-schema.md`

## Compliance Checklist
Defines packaging information readiness for compliance review.

Must include:
- UPC status
- Transparency status
- Made in China status
- Net contents status
- Target user status
- Warning status
- Missing information
- Risk notes

Schema reference:
- `11_OUTPUT_SCHEMA/compliance-review-schema.md`

## Print Checklist
Defines print readiness checks.

Must include:
- Bleed
- Safety margin
- Barcode position
- QR code position
- Font readability
- Color consistency
- Dieline fit
- Unresolved issues

Schema reference:
- `11_OUTPUT_SCHEMA/print-precheck-schema.md`

## Output Rules
- Outputs must cite Knowledge references.
- Outputs must cite Case references when relevant.
- Outputs must preserve unknown or pending information.
- Outputs must not claim Compliance Ready unless compliance conditions are met.
- Outputs must not claim Print Ready unless print conditions are met.

## Version
V1.0 Draft
