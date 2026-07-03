# Project Output

## Purpose
Define the unified output structure for Packaging Project Generator.

## Unified Output
Project Generator outputs:
- Packaging Brief
- Label Proposal
- Box Proposal if needed
- AI Image Prompt Package
- Compliance Checklist
- Print Checklist
- Packaging Summary
- Pending Items

## Output Format
```yaml
project_generator_output:
  schema_version: V1.0
  project_id: string
  status: Ready | Needs Review | Blocked
  references:
    designer_engine:
      - string
    label_generator:
      - string
    knowledge:
      - string
    cases:
      - string
    runtime:
      - string
  packaging_brief:
    summary: string
    status: Ready | Needs Review | Blocked
    pending_items:
      - string
  label_proposal:
    required: true | false
    status: Ready | Needs Review | Blocked | Not Applicable
    source: string
    summary: string
    pending_items:
      - string
  box_proposal:
    required: true | false
    status: Ready | Needs Review | Blocked | Not Applicable
    summary: string
    pending_items:
      - string
  ai_image_prompt_package:
    status: Ready | Needs Review | Blocked
    prompt_brief: string
    restrictions:
      - string
  compliance_checklist:
    status: Ready | Needs Review | Blocked
    missing_information:
      - string
    risk_notes:
      - string
  print_checklist:
    status: Ready | Needs Review | Blocked
    print_risks:
      - string
    supplier_questions:
      - string
  packaging_summary:
    brand_role: string
    label_role: string
    box_role: string
    channel_role: string
  pending_items:
    - string
  quality_gates:
    brand_ready: pass | needs_review | fail
    packaging_ready: pass | needs_review | fail
    compliance_ready: pass | needs_review | fail
    print_ready: pass | needs_review | fail
    manager_ready: pass | needs_review | fail
```

## Output Rules
- Output must preserve role separation: packaging box carries brand, label carries product and trust, Amazon page carries sales.
- Output must not generate images.
- Output must not invent missing values.
- Output must clearly list Pending Items.
- Output must identify whether Box Proposal is required.

## References
- `17_DESIGNER_ENGINE/designer-output.md`
- `18_LABEL_GENERATOR/label-generator-output.md`
- `14_PROJECT_RUNTIME/review-gates.md`

## Version
V1.0 Draft
