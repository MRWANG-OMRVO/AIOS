# Root Cause Classification

## Purpose
Define standard Root Cause categories for Packaging Replay deviations.

## Classification List
- Knowledge Change
- Brand Change
- Compliance Change
- Material Change
- Prompt Change
- Model Change
- Human Decision
- Missing Information
- Supplier Change
- Printing Change

## Category Definitions

### Knowledge Change
The deviation is caused by a change in shared Packaging Knowledge or by the replay using a different Knowledge reference than the original Case.

### Brand Change
The deviation is caused by a changed brand language, visual standard, tone, hierarchy, or style principle.

### Compliance Change
The deviation is caused by changed compliance interpretation, marketplace requirement, required field, warning expectation, or code requirement.

### Material Change
The deviation is caused by a changed packaging material assumption, material availability, container choice, surface behavior, or structural property.

### Prompt Change
The deviation is caused by changed AI prompt structure, image intent, channel image requirement, or unsupported prompt interpretation.

### Model Change
The deviation is caused by a different AI model behavior, generation logic, reasoning pattern, or model version.

### Human Decision
The deviation is caused by Manager, designer, supplier, founder, customer, or reviewer preference rather than system rule change.

### Missing Information
The deviation is caused by absent source data, missing historical context, incomplete Case records, or unknown fields.

### Supplier Change
The deviation is caused by supplier capability, production constraint, material substitution, MOQ, lead time, proofing, or manufacturing feedback.

### Printing Change
The deviation is caused by print process, color management, barcode readability, finishing, dieline fit, bleed, safety margin, or print proof differences.

## Classification Rules
- Choose one primary category.
- Add secondary categories only when evidence supports them.
- Use Missing Information when evidence is insufficient.
- Use Human Decision when the difference was intentional but not rule-driven.
- Use Model Change only when inputs are stable but generated reasoning or output differs.

## Version
V0.1 Draft
