# Packaging Label Generator V0.1

## Purpose
Generate structured, reviewable packaging label proposals that can later be converted into visual design work.

## Positioning
Label Generator is not an image generator and does not create final artwork. It creates Markdown + YAML structured label plans for review, compliance checking, prompt preparation, and print precheck.

## Required References
Label Generator must reference:
- Knowledge: `12_KNOWLEDGE/`
- Output Schema: `11_OUTPUT_SCHEMA/`
- Designer Engine: `17_DESIGNER_ENGINE/`
- Case Repository: `13_CASES/`

## Output Capability
Label Generator must support:
1. Front Panel
2. Left Panel
3. Right Panel
4. Bottom / Footer Area
5. Ingredients
6. Net Contents
7. Feeding Guide
8. Guaranteed Analysis
9. Warnings
10. Storage
11. UPC Placeholder
12. Transparency Placeholder
13. LOT / Best Before Placeholder
14. Made in China
15. AI Image Prompt Brief
16. Print Precheck Notes

## Execution Rules
- Read `12_KNOWLEDGE/` first.
- Cite `11_OUTPUT_SCHEMA/`.
- Follow `17_DESIGNER_ENGINE/`.
- Prioritize relevant cases in `13_CASES/`.
- Do not generate images.
- Do not output uncertain nutrition data.
- Mark uncertain information as `Pending`.
- Do not invent UPC, Transparency, testing data, or certification information.

## Files
- `label-generator-input.md`
- `label-generator-workflow.md`
- `label-generator-output.md`
- `label-layout-rules.md`
- `label-content-rules.md`
- `label-quality-check.md`

## Version
V0.1 Draft
