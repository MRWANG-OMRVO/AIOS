# Label Content Rules

## Purpose
Define content rules for packaging label generation.

## Core Rules
- Do not invent product facts.
- Do not invent nutrition or guaranteed analysis data.
- Do not invent UPC or Transparency values.
- Do not invent certifications, testing claims, or guarantees.
- Mark unknown information as `Pending`.
- Keep label content factual and trust-centered.

## Ingredients
Ingredients must use source-confirmed wording. If ingredient wording is not confirmed, output `Pending`.

## Net Contents
Net contents must use source-confirmed quantity, weight, volume, or count. If unknown, output `Pending`.

## Feeding Guide
Feeding guide must be source-confirmed or marked `Pending`. Do not create dosage values without source data.

## Guaranteed Analysis
Guaranteed Analysis values must be source-confirmed. If any value is missing, mark that value `Pending`.

## Warnings
Warnings should be based on source data, product category needs, and compliance review. If uncertain, mark as `Pending Review`.

## Storage
Storage instructions should be source-confirmed or conservative. If not confirmed, mark as `Pending Review`.

## UPC Placeholder
Use only:
- `Pending`
- `Not Applicable - outer packaging`
- `Placeholder only - value not provided`

Never output a fabricated UPC.

## Transparency Placeholder
Use only:
- `Pending`
- `Not Applicable - outer packaging`
- `Placeholder only - value not provided`

Never output a fabricated Transparency code.

## LOT / Best Before Placeholder
Use a placeholder area when batch, MFG, EXP, or Best Before marking is required but values are production-specific.

## Made in China
Use only when source-confirmed or project instruction confirms it. Otherwise mark `Pending`.

## AI Image Prompt Brief
Prompt brief may describe label visual direction, but must not generate an image or include unsupported claims.

## Print Precheck Notes
Always include notes for:
- Bleed
- Safety margin
- Small text readability
- Barcode or code placeholder if applicable
- Seam or wrap overlap risk
- Material and finish assumptions

## Required References
- `12_KNOWLEDGE/packaging-compliance-knowledge.md`
- `12_KNOWLEDGE/amazon-packaging-guidelines.md`
- `12_KNOWLEDGE/typography-guidelines.md`
- `17_DESIGNER_ENGINE/designer-execution-rules.md`

## Version
V0.1 Draft
