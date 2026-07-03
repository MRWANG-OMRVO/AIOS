# Label Quality Check

## Purpose
Define the quality check required before Label Generator output is accepted.

## Quality Check Fields
- Brand Consistency
- Knowledge Reference
- Schema Reference
- Case Reference
- Compliance Readiness
- Print Readiness
- Pending Information
- Unsupported Claims

## Brand Consistency
Check whether the label follows OMRVO brand language:
- Premium
- Pure
- Natural
- Calm
- Trustworthy
- Restrained

Reference:
- `12_KNOWLEDGE/brand-design-language.md`

## Knowledge Reference
Check whether the output cites relevant Knowledge files:
- Compliance
- Typography
- Visual principles
- Color
- Printing
- Amazon packaging when applicable

Reference:
- `12_KNOWLEDGE/`

## Schema Reference
Check whether output follows:
- `11_OUTPUT_SCHEMA/label-information-schema.md`

## Case Reference
Check whether relevant cases are considered:
- `13_CASES/ACTIVE/CASE-0001-OMRVO-CHICKEN-FREEZE-DRIED/` when applicable

## Compliance Readiness
Pass only when:
- Required content blocks are present or explicitly marked Pending.
- UPC and Transparency are not fabricated.
- Nutrition and guaranteed analysis values are source-confirmed.
- Warnings and storage are present or marked Pending Review.

## Print Readiness
Pass only when:
- Print precheck notes are included.
- Safety margin, bleed, seam, wrap, and small text risks are documented.
- Barcode or code placement is addressed when applicable.
- No critical text is assigned to unsafe zones.

## Pending Information
Output must list all unknown required fields.

## Unsupported Claims
Fail if output includes:
- Unconfirmed nutrition claims
- Fake certifications
- Fabricated testing data
- Fabricated UPC
- Fabricated Transparency
- Unsupported benefits

## Quality Result
Use one result:
- `Ready`
- `Needs Review`
- `Blocked`

## Version
V0.1 Draft
