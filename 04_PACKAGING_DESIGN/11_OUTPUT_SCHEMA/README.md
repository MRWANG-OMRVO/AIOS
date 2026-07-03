# Packaging Output Schema Library V0.1

## Purpose
Define the shared output data structures used by Packaging AI Organization agents.

## Scope
This library defines agent-to-agent exchange schemas for packaging brief, label information architecture, visual direction, AI image prompts, compliance review, print precheck, and final manager package outputs.

## Format Standard
All schema files use Markdown with a YAML header for machine-readable metadata, followed by consistent sections:

- Purpose
- Required Fields
- Optional Fields
- Data Structure
- Validation Rules
- Example Output

## Schema List
- `packaging-brief-schema.md`
- `label-information-schema.md`
- `visual-direction-schema.md`
- `ai-image-prompt-schema.md`
- `compliance-review-schema.md`
- `print-precheck-schema.md`
- `manager-final-package-schema.md`

## Agent Mapping
- PACKAGING_PLANNER_AGENT uses `packaging-brief-schema.md`
- LABEL_INFORMATION_AGENT uses `label-information-schema.md`
- VISUAL_DIRECTION_AGENT uses `visual-direction-schema.md`
- AI_IMAGE_PROMPT_AGENT uses `ai-image-prompt-schema.md`
- COMPLIANCE_REVIEW_AGENT uses `compliance-review-schema.md`
- PRINT_PRECHECK_AGENT uses `print-precheck-schema.md`
- PACKAGING_MANAGER_AGENT uses `manager-final-package-schema.md`

## Limitations
- This library defines schemas only.
- It does not modify agents or workflow.
- It does not create product cases.
- It does not generate images.
- It does not implement automation.

## Status
Draft
