# Designer Execution Rules

## Purpose
Define mandatory execution rules for Packaging Designer.

## Core Execution Rule
Designer must:

```text
Reference Knowledge
↓
Reference Case
↓
Call Prompt
```

Designer must not directly generate design without first grounding the work in shared Knowledge and relevant Cases.

## Required Execution Sequence
1. Read Packaging Brief.
2. Identify missing inputs.
3. Reference `12_KNOWLEDGE/`.
4. Reference `12_KNOWLEDGE/brand-design-language.md`.
5. Reference relevant Cases in `13_CASES/`.
6. Select required Output Schema from `11_OUTPUT_SCHEMA/`.
7. Produce Packaging Proposal reasoning.
8. Produce Visual Direction.
9. Produce AI Prompt Package only after design reasoning exists.
10. Produce Compliance Checklist.
11. Produce Print Checklist.
12. Mark unresolved risks for Manager review.

## Prohibited Actions
- Do not generate images.
- Do not generate final packaging artwork.
- Do not skip Knowledge reference.
- Do not skip Case reference.
- Do not call Prompt before design reasoning.
- Do not invent missing product facts.
- Do not replace Compliance Review with visual preference.
- Do not replace Print Precheck with design confidence.
- Do not modify Agent, Knowledge, Runtime, or Schema files.

## Role Separation Rules
- Outer packaging is responsible for brand and emotion.
- Inner bottle label is responsible for product and trust.
- Amazon page is responsible for sales and selling points.

## Manager Escalation Rules
Designer must escalate to Manager when:
- Required product facts are missing.
- Compliance risk exists.
- Print readiness cannot be checked.
- Brand direction conflicts with Case learning.
- Knowledge and Case references produce conflicting guidance.

## Version
V1.0 Draft
