# Packaging Agent Handoff Rules

## Purpose
Define the runtime handoff rules between Packaging Agents.

## Handoff Order
```text
Planner
↓
Label
↓
Visual
↓
Prompt
↓
Compliance
↓
Print
↓
Manager
```

## Planner to Label

### Allowed Handoff Conditions
- Packaging Brief exists.
- Brief follows `11_OUTPUT_SCHEMA/packaging-brief-schema.md`.
- Manager has approved the brief for label work.

### Prohibited Handoff Conditions
- Product, specification, sales channel, or packaging goal is missing.
- Brief has unresolved startup blockers.
- Manager has not reviewed the brief.

### Manager Approval Rules
- Manager confirms Brief Ready before assigning LABEL_INFORMATION_AGENT.

## Label to Visual

### Allowed Handoff Conditions
- Label Information Architecture exists.
- Label output follows `11_OUTPUT_SCHEMA/label-information-schema.md`.
- Required surfaces and information hierarchy are mapped.

### Prohibited Handoff Conditions
- Front, back, side, or bottom information zones are missing.
- Required content areas are unknown without being documented.
- Label output has not been reviewed by Manager.

### Manager Approval Rules
- Manager confirms Label Ready before assigning VISUAL_DIRECTION_AGENT.

## Visual to Prompt

### Allowed Handoff Conditions
- Visual Direction exists.
- Visual output follows `11_OUTPUT_SCHEMA/visual-direction-schema.md`.
- Visual direction is clear enough to support structured prompts.

### Prohibited Handoff Conditions
- Packaging Brief is incomplete.
- Label Information Architecture is unavailable.
- Visual direction conflicts with OMRVO brand design language.
- Visual output has not been reviewed by Manager.

### Manager Approval Rules
- Manager confirms Visual Ready before assigning AI_IMAGE_PROMPT_AGENT.

## Prompt to Compliance

### Allowed Handoff Conditions
- AI Image Prompt Package exists when prompts are in scope.
- Prompt output follows `11_OUTPUT_SCHEMA/ai-image-prompt-schema.md`.
- Prompt content does not introduce unsupported product claims.

### Prohibited Handoff Conditions
- Prompts are based on unapproved brief or visual direction.
- Prompts contain unsupported claims.
- Prompt package is treated as final artwork approval.

### Manager Approval Rules
- Manager confirms Prompt Ready when prompt generation is in scope.
- Manager may route compliance review from Label Ready if prompts are not in scope.

## Compliance to Print

### Allowed Handoff Conditions
- Compliance Review exists.
- Compliance output follows `11_OUTPUT_SCHEMA/compliance-review-schema.md`.
- Compliance Review has passed or conditional issues are documented for Manager decision.

### Prohibited Handoff Conditions
- Compliance Review is missing.
- Compliance result is not pass and no resolution path exists.
- Required compliance information is missing without being tracked.

### Manager Approval Rules
- Manager must not skip Compliance Review.
- Manager confirms Compliance Passed before final print approval work can close.

## Print to Manager

### Allowed Handoff Conditions
- Print Precheck exists.
- Print output follows `11_OUTPUT_SCHEMA/print-precheck-schema.md`.
- Blocking print risks are resolved or documented.

### Prohibited Handoff Conditions
- Print Precheck is missing.
- Artwork, dieline, barcode, QR code, or supplier requirements needed for review are missing.
- Print risks remain unresolved without Manager decision.

### Manager Approval Rules
- Manager must not skip Print Precheck.
- Manager confirms Print Approved before final package completion.

## Manager Final Handoff

### Allowed Handoff Conditions
- Final package follows `11_OUTPUT_SCHEMA/manager-final-package-schema.md`.
- Required gate outputs are included or explicitly marked not applicable.
- Compliance and print requirements are complete according to Manager review.

### Prohibited Handoff Conditions
- Brief is incomplete.
- Compliance has not passed.
- Print Precheck is incomplete.
- Blocking issues remain unresolved.

### Manager Approval Rules
- Manager decides Completed, Revision Required, or Archived.
- Manager considers whether the project should become a Case in `13_CASES/`.

## Required References
- Agents: `10_AGENTS/`
- Schemas: `11_OUTPUT_SCHEMA/`
- Knowledge: `12_KNOWLEDGE/`
- Cases: `13_CASES/`

## Version
V0.1 Draft
