# Label Generator Input

## Purpose
Define the input fields required to generate a structured packaging label proposal.

## Input Format
```yaml
label_generator_input:
  project_id: string
  product:
    product_name: string
    product_category: string
    intended_user: string
    product_form: string
    net_contents: string | Pending
  brand:
    brand_name: string
    brand_tone:
      - string
    required_brand_elements:
      - string
  packaging:
    label_type: wrap_around | front_back | sticker | sleeve | other
    label_size: string | Pending
    container_type: string | Pending
    container_size: string | Pending
    surface_constraints:
      - string
  channel:
    primary_channel: string | Pending
    outer_packaging_present: true | false | Pending
    amazon_requirements_applicable: true | false | Pending
  content:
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
    made_in_china: true | false | Pending
    company_information: string | Pending
  codes:
    upc_required: true | false | Pending
    upc_value: string | Pending
    transparency_required: true | false | Pending
    transparency_value: string | Pending
    qr_required: true | false | Pending
  references:
    case_references:
      - string
    knowledge_references:
      - string
    visual_references:
      - string
  constraints:
    compliance_constraints:
      - string
    print_constraints:
      - string
    design_constraints:
      - string
```

## Required Input Fields
- `project_id`
- `product.product_name`
- `brand.brand_name`
- `packaging.label_type`
- `content.ingredients`
- `content.net_contents`
- `content.guaranteed_analysis`
- `content.warnings`
- `content.storage`
- `codes.upc_required`
- `codes.transparency_required`

## Pending Rules
- If net contents are unknown, mark `Pending`.
- If nutrition or guaranteed analysis values are not source-confirmed, mark `Pending`.
- If UPC or Transparency values are unknown, mark `Pending`.
- If outer packaging carries UPC or Transparency instead of label, mark the label placeholder as `Not Applicable - outer packaging`.

## Required References
- `11_OUTPUT_SCHEMA/label-information-schema.md`
- `12_KNOWLEDGE/packaging-compliance-knowledge.md`
- `17_DESIGNER_ENGINE/designer-input.md`

## Version
V0.1 Draft
