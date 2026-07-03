# Label Generator Output

## Purpose
Define the required Markdown + YAML output structure for Label Generator.

## Output Format
```yaml
label_generator_output:
  schema_version: V0.1
  project_id: string
  status: Ready | Needs Review | Blocked
  references:
    knowledge:
      - string
    schema:
      - string
    designer_engine:
      - string
    cases:
      - string
  pending_information:
    - string
  label_information_architecture:
    front_panel:
      purpose: string
      content:
        - string
      notes:
        - string
    left_panel:
      purpose: string
      content:
        - string
      notes:
        - string
    right_panel:
      purpose: string
      content:
        - string
      notes:
        - string
    bottom_footer_area:
      purpose: string
      content:
        - string
      notes:
        - string
  required_content_blocks:
    ingredients: string | Pending
    net_contents: string | Pending
    feeding_guide: string | Pending
    guaranteed_analysis:
      crude_protein: string | Pending
      crude_fat: string | Pending
      crude_fiber: string | Pending
      moisture: string | Pending
      ash: string | Pending
    warnings:
      - string
    storage:
      - string
    upc_placeholder: string | Pending | Not Applicable
    transparency_placeholder: string | Pending | Not Applicable
    lot_best_before_placeholder: string
    made_in_china: string | Pending
  ai_image_prompt_brief:
    purpose: string
    prompt_direction: string
    restrictions:
      - string
  print_precheck_notes:
    - string
  quality_check:
    brand_consistency: pass | needs_review | fail
    knowledge_reference: pass | needs_review | fail
    case_reference: pass | needs_review | fail
    compliance_ready: pass | needs_review | fail
    print_ready: pass | needs_review | fail
    final_result: Ready | Needs Review | Blocked
```

## Required Output Fields
- `Front Panel`
- `Left Panel`
- `Right Panel`
- `Bottom / Footer Area`
- `Ingredients`
- `Net Contents`
- `Feeding Guide`
- `Guaranteed Analysis`
- `Warnings`
- `Storage`
- `UPC Placeholder`
- `Transparency Placeholder`
- `LOT / Best Before Placeholder`
- `Made in China`
- `AI Image Prompt Brief`
- `Print Precheck Notes`

## Markdown Sections
The YAML output should be followed by concise Markdown sections:

1. Label Summary
2. Panel Layout
3. Content Blocks
4. Pending Information
5. AI Image Prompt Brief
6. Print Precheck Notes
7. Quality Check

## Output Rules
- Do not output uncertain nutrition data.
- Do not invent UPC or Transparency values.
- Do not invent certifications or testing claims.
- Keep unknown information marked as `Pending`.
- If UPC or Transparency belongs to outer packaging, mark it as `Not Applicable - outer packaging`.

## Version
V0.1 Draft
