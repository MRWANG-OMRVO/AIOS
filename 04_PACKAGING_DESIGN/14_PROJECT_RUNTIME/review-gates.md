# Packaging Review Gates

## Purpose
Define Review Gates used by Packaging Manager to control project progression.

## Gate Overview
- Gate 1: Brief Review
- Gate 2: Visual Review
- Gate 3: Compliance Review
- Gate 4: Print Review
- Gate 5: Manager Final Review

## Gate 1: Brief Review

### Entry Conditions
- Project has a Packaging Brief output from PACKAGING_PLANNER_AGENT.
- Brief follows `11_OUTPUT_SCHEMA/packaging-brief-schema.md`.
- Required project inputs have been identified.

### Exit Conditions
- Product, brand, packaging type, channel, goal, constraints, and open questions are clear enough for label work.
- Manager approves movement to Label Ready.

### Allowed Return Conditions
- Product or specification is unclear.
- Sales channel is missing.
- Packaging goal is undefined.
- Brief output does not follow the schema.

## Gate 2: Visual Review

### Entry Conditions
- Packaging Brief has passed Gate 1.
- Label Information Architecture is available.
- Visual Direction output has been created by VISUAL_DIRECTION_AGENT.
- Visual Direction follows `11_OUTPUT_SCHEMA/visual-direction-schema.md`.

### Exit Conditions
- Visual Direction aligns with OMRVO brand design language.
- Color, typography, layout, icon, material, and finish direction are clear enough for prompt generation or design execution.
- Manager approves movement to Visual Ready.

### Allowed Return Conditions
- Brief or label architecture is incomplete.
- Visual direction conflicts with OMRVO brand language.
- Direction is too vague for prompt generation or design execution.
- Required Knowledge references are missing.

## Gate 3: Compliance Review

### Entry Conditions
- Label Information Architecture is available.
- Compliance Review output has been created by COMPLIANCE_REVIEW_AGENT.
- Compliance Review follows `11_OUTPUT_SCHEMA/compliance-review-schema.md`.

### Exit Conditions
- Compliance Review result is pass, or Manager records why a conditional pass can move forward.
- Missing information and risks are resolved or explicitly tracked.
- Manager approves movement to Compliance Passed.

### Allowed Return Conditions
- Required compliance information is missing.
- UPC, Transparency, Made in China, net contents, target user, warnings, or other required fields cannot be verified where applicable.
- Review result is not pass and no resolution path is documented.

## Gate 4: Print Review

### Entry Conditions
- Artwork or design handoff files are available when print review is in scope.
- Dieline and supplier print requirements are available when required.
- Print Precheck output has been created by PRINT_PRECHECK_AGENT.
- Print Precheck follows `11_OUTPUT_SCHEMA/print-precheck-schema.md`.

### Exit Conditions
- Bleed, safety margin, barcode position, QR code position, font readability, color consistency, and dieline fit are checked where applicable.
- Blocking production risks are resolved or explicitly tracked.
- Manager approves movement to Print Approved.

### Allowed Return Conditions
- Required artwork, dieline, barcode, QR code, or supplier requirements are missing.
- Text readability, safe margin, barcode placement, color, or dieline issues remain unresolved.
- Print Precheck output does not follow the schema.

## Gate 5: Manager Final Review

### Entry Conditions
- Brief Review has passed.
- Visual Review has passed.
- Compliance Review has passed or is cleared by documented Manager decision.
- Print Review has passed or is cleared by documented Manager decision.
- Manager final package follows `11_OUTPUT_SCHEMA/manager-final-package-schema.md`.

### Exit Conditions
- Final Packaging Work Package is complete.
- No blocking issues remain.
- Project can move to Completed.
- Case capture is considered for `13_CASES/`.

### Allowed Return Conditions
- Any required output is incomplete.
- Compliance Review has not passed.
- Print Precheck is incomplete.
- Manager final package contains unresolved blocking issues.

## Required References
- Agents: `10_AGENTS/`
- Schemas: `11_OUTPUT_SCHEMA/`
- Knowledge: `12_KNOWLEDGE/`
- Cases: `13_CASES/`

## Version
V0.1 Draft
