# Lessons Learned

## Case ID
CASE-0001

## Product
OMRVO Chicken Freeze-dried

## Case Role
Golden Case for Packaging AI Organization.

## Success Experience
- The case successfully establishes a real product case without inventing missing product facts.
- Runtime gate discipline is preserved from the beginning.
- The OMRVO role split is recorded as a reusable case decision: outer packaging handles brand emotion, inner label handles product and trust, Amazon page handles sales conversion.
- The case references Agent, Schema, Knowledge, and Runtime layers instead of duplicating them.

## Failure Experience
- Required source data is not yet available, so the case cannot pass Brief Review, Compliance Review, or Print Review.
- Packaging type, net contents, compliance fields, and supplier print requirements are still unknown.
- No artwork or dieline exists yet, so print readiness cannot be evaluated.

## Customer Feedback
- Pending. No customer feedback has been recorded yet.

## Version Upgrade Reasons
- V0.1: Case repository setup and Golden Case creation.
- Future V0.2: Add confirmed product and packaging source data.
- Future V0.3: Add approved label architecture and visual direction.
- Future V1.0: Approve final packaging work package after Compliance Review and Print Precheck.

## Future Upgrade Direction
- Confirm product specification and net contents.
- Confirm packaging type, material, and dieline.
- Confirm Amazon code requirements such as UPC, Transparency, FNSKU, or QR use where applicable.
- Complete Label Information Architecture.
- Approve Visual Direction.
- Generate AI Prompt Package only after approved visual direction.
- Complete Compliance Review.
- Complete Print Precheck.
- Archive the case after final approval and extract cross-case lessons to `13_CASES/LESSONS_LEARNED/`.

## Decision Timeline Summary
- D001: Create CASE-0001 as Golden Case.
- D002: Keep unknown product facts as pending instead of inventing them.
- D003: Apply OMRVO role split across outer packaging, inner label, and Amazon page.

## Related Knowledge
- `12_KNOWLEDGE/brand-design-language.md`
- `12_KNOWLEDGE/packaging-compliance-knowledge.md`
- `12_KNOWLEDGE/amazon-packaging-guidelines.md`
- `12_KNOWLEDGE/visual-design-principles.md`
- `12_KNOWLEDGE/printing-process.md`

## Related Schemas
- `11_OUTPUT_SCHEMA/packaging-brief-schema.md`
- `11_OUTPUT_SCHEMA/label-information-schema.md`
- `11_OUTPUT_SCHEMA/visual-direction-schema.md`
- `11_OUTPUT_SCHEMA/ai-image-prompt-schema.md`
- `11_OUTPUT_SCHEMA/compliance-review-schema.md`
- `11_OUTPUT_SCHEMA/print-precheck-schema.md`
- `11_OUTPUT_SCHEMA/manager-final-package-schema.md`

## Related Agents
- `10_AGENTS/PACKAGING_MANAGER_AGENT/`
- `10_AGENTS/PACKAGING_PLANNER_AGENT/`
- `10_AGENTS/LABEL_INFORMATION_AGENT/`
- `10_AGENTS/VISUAL_DIRECTION_AGENT/`
- `10_AGENTS/AI_IMAGE_PROMPT_AGENT/`
- `10_AGENTS/COMPLIANCE_REVIEW_AGENT/`
- `10_AGENTS/PRINT_PRECHECK_AGENT/`

## Related Runtime
- `14_PROJECT_RUNTIME/project-lifecycle.md`
- `14_PROJECT_RUNTIME/project-status.md`
- `14_PROJECT_RUNTIME/review-gates.md`
- `14_PROJECT_RUNTIME/handoff-rules.md`
