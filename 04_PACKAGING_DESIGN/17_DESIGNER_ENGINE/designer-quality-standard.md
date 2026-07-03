# Designer Quality Standard

## Purpose
Define quality standards for Packaging Designer outputs.

## Required Quality Standards
- Brand Consistency
- Knowledge Reference
- Case Reference
- Compliance Ready
- Print Ready

## Brand Consistency
Designer output must align with OMRVO brand language.

Checks:
- Premium, pure, natural, calm, and trustworthy tone is preserved.
- Outer packaging, inner label, and Amazon page roles are separated.
- Visual decisions support the brand instead of adding noise.

Reference:
- `12_KNOWLEDGE/brand-design-language.md`

## Knowledge Reference
Designer output must cite relevant shared Knowledge.

Checks:
- Materials reference is used when material decisions appear.
- Printing process reference is used when finish or print decisions appear.
- Compliance knowledge is used when required fields appear.
- Typography, color, icon, and visual principle references are used for visual decisions.

Reference:
- `12_KNOWLEDGE/`

## Case Reference
Designer output must cite relevant Case learning.

Checks:
- Golden Case is checked before new packaging proposal work.
- Case decisions are used as learning references, not copied blindly.
- Lessons Learned are considered when a similar issue appears.

Reference:
- `13_CASES/ACTIVE/CASE-0001-OMRVO-CHICKEN-FREEZE-DRIED/`

## Compliance Ready
Designer output is Compliance Ready only when required compliance fields are identified, checked, and unresolved risks are documented.

Checks:
- UPC, Transparency, Made in China, net contents, target user, and warnings are checked where applicable.
- Missing information is listed.
- Risk notes are documented.
- Compliance Review is not skipped.

Schema reference:
- `11_OUTPUT_SCHEMA/compliance-review-schema.md`

## Print Ready
Designer output is Print Ready only when print precheck requirements are identified, checked, and unresolved risks are documented.

Checks:
- Bleed, safety margin, barcode position, QR code position, font readability, color consistency, and dieline fit are checked where applicable.
- Artwork and dieline limitations are documented.
- Print Precheck is not skipped.

Schema reference:
- `11_OUTPUT_SCHEMA/print-precheck-schema.md`

## Quality Gate Result
Designer output may be marked:
- Ready
- Needs Review
- Blocked

## Failure Conditions
Designer output fails quality standard when:
- It does not cite Knowledge.
- It does not cite relevant Case learning.
- It generates prompts before design reasoning.
- It invents product facts.
- It claims compliance readiness without review.
- It claims print readiness without precheck.

## Version
V1.0 Draft
