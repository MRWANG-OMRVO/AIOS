# Label Generator Workflow

## Purpose
Define the standard workflow for generating a structured label proposal.

## Workflow
```text
1. Load Product Input
2. Read Knowledge
3. Reference Output Schema
4. Reference Designer Engine
5. Reference Relevant Cases
6. Identify Pending Information
7. Build Label Information Architecture
8. Build Panel Layout
9. Build Content Blocks
10. Build AI Image Prompt Brief
11. Build Print Precheck Notes
12. Run Label Quality Check
13. Output Markdown + YAML Label Proposal
```

## Step Rules

### 1. Load Product Input
Read only provided product information. Do not infer missing nutrition, certification, UPC, Transparency, or compliance values.

### 2. Read Knowledge
Read relevant files from `12_KNOWLEDGE/` before making label decisions.

### 3. Reference Output Schema
Use `11_OUTPUT_SCHEMA/label-information-schema.md` as the structural base for label information architecture.

### 4. Reference Designer Engine
Follow `17_DESIGNER_ENGINE/designer-execution-rules.md` and `17_DESIGNER_ENGINE/designer-quality-standard.md`.

### 5. Reference Relevant Cases
Check `13_CASES/` before generating proposal logic. For freeze-dried chicken work, check `13_CASES/ACTIVE/CASE-0001-OMRVO-CHICKEN-FREEZE-DRIED/`.

### 6. Identify Pending Information
List missing or uncertain information before generating panel content.

### 7. Build Label Information Architecture
Assign product identity, trust information, usage information, and required information to label panels.

### 8. Build Panel Layout
Create Front Panel, Left Panel, Right Panel, and Bottom / Footer Area.

### 9. Build Content Blocks
Create Ingredients, Net Contents, Feeding Guide, Guaranteed Analysis, Warnings, Storage, code placeholders, LOT / Best Before, and Made in China fields.

### 10. Build AI Image Prompt Brief
Create a short prompt brief for future image generation. Do not generate images.

### 11. Build Print Precheck Notes
List print risks, safe margins, barcode area needs, small text risks, and placeholder risks.

### 12. Run Label Quality Check
Check brand consistency, knowledge reference, case reference, compliance readiness, and print readiness.

### 13. Output Markdown + YAML Label Proposal
Return a structured, reviewable proposal.

## Version
V0.1 Draft
