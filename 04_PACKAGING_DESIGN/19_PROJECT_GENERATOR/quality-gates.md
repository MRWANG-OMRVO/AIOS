# Quality Gates

## Purpose
Define quality gates for Packaging Project Generator output.

## Quality Gates
- Brand Ready
- Packaging Ready
- Compliance Ready
- Print Ready
- Manager Ready

## Brand Ready
Pass when:
- Brand language is referenced.
- Output follows OMRVO tone: warm, premium, natural, minimal, restrained, trustworthy.
- Role separation is preserved.
- Case learning is considered.

Fail when:
- Packaging repeats Amazon sales copy.
- Box and label duplicate the same role.
- Brand emotion is replaced by cluttered selling points.

## Packaging Ready
Pass when:
- Packaging type is defined.
- Label Proposal is produced when inner label is required.
- Box Proposal is produced when outer box is required.
- Dimensions and structural assumptions are listed.
- Pending structural items are documented.

Fail when:
- Packaging format is unclear.
- Required label or box output is missing.
- Critical dimensions are missing without Pending status.

## Compliance Ready
Pass when:
- Ingredients, net contents, warnings, storage, Made in China, UPC, Transparency, and required operational fields are present, not applicable, or Pending with clear reason.
- No nutrition, UPC, Transparency, certification, or testing data is fabricated.
- Compliance risks are documented.

Fail when:
- Uncertain values are presented as confirmed.
- Compliance fields are skipped.
- Unsupported claims appear.

## Print Ready
Pass when:
- Print Checklist is present.
- Bleed, safety margin, small text, code placement, dieline, material, and finish risks are documented where applicable.
- Supplier questions are listed.

Fail when:
- Print risks are ignored.
- Dieline or size uncertainty is hidden.
- Barcode or code placement is unsafe or unspecified when required.

## Manager Ready
Pass when:
- Brand Ready, Packaging Ready, Compliance Ready, and Print Ready are pass or acceptable needs_review with documented Manager decision.
- Pending Items are listed.
- Final project decision is clear.

Fail when:
- Compliance Ready fails.
- Print Ready fails without Manager escalation.
- Pending Items are not visible.

## Gate Result Values
Use:
- `pass`
- `needs_review`
- `fail`

## References
- `17_DESIGNER_ENGINE/designer-quality-standard.md`
- `18_LABEL_GENERATOR/label-quality-check.md`
- `14_PROJECT_RUNTIME/review-gates.md`

## Version
V1.0 Draft
