# Designer Workflow

## Purpose
Define the execution workflow for Packaging Designer.

## Workflow
```text
Packaging Designer
receives Packaging Brief
↓
references Knowledge
↓
references Schema
↓
references Brand Language
↓
references Packaging Case
↓
generates Packaging Proposal
```

## Step 1: Receive Packaging Brief
Designer starts only after receiving a Packaging Brief.

Required reference:
- `11_OUTPUT_SCHEMA/packaging-brief-schema.md`

## Step 2: Reference Knowledge
Designer must load shared Knowledge before proposing design direction.

Required reference:
- `12_KNOWLEDGE/`

## Step 3: Reference Schema
Designer must structure outputs according to Output Schema.

Required references:
- `11_OUTPUT_SCHEMA/visual-direction-schema.md`
- `11_OUTPUT_SCHEMA/ai-image-prompt-schema.md`
- `11_OUTPUT_SCHEMA/compliance-review-schema.md`
- `11_OUTPUT_SCHEMA/print-precheck-schema.md`

## Step 4: Reference Brand Language
Designer must apply OMRVO packaging design language.

Required reference:
- `12_KNOWLEDGE/brand-design-language.md`

## Step 5: Reference Packaging Case
Designer must check relevant Packaging Cases before generating a proposal.

Required reference:
- `13_CASES/`

Priority case:
- `13_CASES/ACTIVE/CASE-0001-OMRVO-CHICKEN-FREEZE-DRIED/`

## Step 6: Generate Packaging Proposal
Designer generates a Packaging Proposal containing visual direction, prompt package, compliance checklist, and print checklist.

## Workflow Rules
- Designer must not skip Knowledge reference.
- Designer must not skip Case reference.
- Designer must not call Prompt before design reasoning is complete.
- Designer must not generate images in V1.0 setup.
- Designer must keep outer packaging, inner label, and Amazon page roles separate.

## Version
V1.0 Draft
