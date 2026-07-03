---
schema_name: ai-image-prompt-schema
schema_version: v0.1
owner: OMRVO Packaging & Visual System
primary_agent: AI_IMAGE_PROMPT_AGENT
status: Draft
---

# AI Image Prompt Schema

## Purpose
Define the standard output structure for AI image prompt packages created by AI_IMAGE_PROMPT_AGENT.

## Required Fields
- `schema_name`
- `schema_version`
- `project_status`
- `packaging_project_id`
- `source_brief_id`
- `source_visual_direction_id`
- `prompt_package`
- `negative_prompt_rules`
- `usage_notes`
- `handoff_status`

## Optional Fields
- `source_label_architecture_id`
- `reference_assets`
- `tool_notes`
- `version_notes`

## Data Structure
```yaml
schema_name: ai-image-prompt-schema
schema_version: v0.1
project_status: Prompt Generation
packaging_project_id: string
source_brief_id: string
source_visual_direction_id: string
source_label_architecture_id: string
prompt_package:
  packaging_rendering:
    objective: string
    prompt: string
    output_notes:
      - string
  amazon_main_image:
    objective: string
    prompt: string
    output_notes:
      - string
  amazon_a_plus:
    objective: string
    prompt: string
    output_notes:
      - string
  scene_image:
    objective: string
    prompt: string
    output_notes:
      - string
  detail_image:
    objective: string
    prompt: string
    output_notes:
      - string
negative_prompt_rules:
  - string
usage_notes:
  - string
reference_assets:
  - string
tool_notes:
  - string
version_notes: string
handoff_status: ready | blocked | needs_review
```

## Validation Rules
- `project_status` must be `Prompt Generation`.
- `source_brief_id` and `source_visual_direction_id` must be present.
- Each prompt item must include `objective`, `prompt`, and `output_notes`.
- Prompt text must not introduce unsupported product claims.
- Prompt package must not represent generated images as approved artwork.
- `handoff_status` must be one of `ready`, `blocked`, or `needs_review`.

## Example Output
```yaml
schema_name: ai-image-prompt-schema
schema_version: v0.1
project_status: Prompt Generation
packaging_project_id: PROJECT-ID
source_brief_id: BRIEF-ID
source_visual_direction_id: VISUAL-DIRECTION-ID
prompt_package:
  packaging_rendering:
    objective: TBD
    prompt: TBD
    output_notes: []
  amazon_main_image:
    objective: TBD
    prompt: TBD
    output_notes: []
  amazon_a_plus:
    objective: TBD
    prompt: TBD
    output_notes: []
  scene_image:
    objective: TBD
    prompt: TBD
    output_notes: []
  detail_image:
    objective: TBD
    prompt: TBD
    output_notes: []
negative_prompt_rules: []
usage_notes: []
handoff_status: needs_review
```
