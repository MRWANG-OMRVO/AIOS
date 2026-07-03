# Project Generator Workflow

## Purpose
Define the orchestration workflow for generating a complete packaging project proposal.

## Workflow
```text
Product Input
↓
Designer Engine
↓
Label Generator
↓
Packaging Proposal
↓
AI Prompt Package
↓
Compliance Checklist
↓
Print Checklist
↓
Project Review
```

## Step 1: Product Input
Collect Brand, Product, SKU, Packaging Type, Target Channel, Dimensions, Content, Reference, and Constraints.

## Step 2: Designer Engine
Call `17_DESIGNER_ENGINE/` to establish packaging proposal reasoning, visual direction, quality standards, and execution rules.

## Step 3: Label Generator
Call `18_LABEL_GENERATOR/` to generate a structured label proposal when label output is in scope.

## Step 4: Packaging Proposal
Compile the design proposal from Designer Engine outputs, label proposal outputs, and project-specific packaging requirements.

## Step 5: AI Prompt Package
Prepare prompt-ready package direction without generating images.

## Step 6: Compliance Checklist
Compile compliance readiness using existing Knowledge and label output fields.

## Step 7: Print Checklist
Compile print precheck notes and production risks.

## Step 8: Project Review
Run Quality Gates:
- Brand Ready
- Packaging Ready
- Compliance Ready
- Print Ready
- Manager Ready

## Required References
- Designer Engine: `17_DESIGNER_ENGINE/`
- Label Generator: `18_LABEL_GENERATOR/`
- Knowledge: `12_KNOWLEDGE/`
- Cases: `13_CASES/`
- Runtime: `14_PROJECT_RUNTIME/`

## Workflow Rules
- Do not duplicate Designer Engine logic.
- Do not duplicate Label Generator logic.
- Do not generate images.
- Do not invent missing product, compliance, UPC, Transparency, certification, or nutrition information.
- Preserve all uncertain information as Pending.

## Version
V1.0 Draft
