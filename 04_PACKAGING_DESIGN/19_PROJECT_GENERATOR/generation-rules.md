# Generation Rules

## Purpose
Define what Packaging Project Generator may and may not do.

## Core Rule
Project Generator does not re-implement existing capabilities. It only orchestrates them.

## Allowed Calls
Project Generator may call:
- `17_DESIGNER_ENGINE/`
- `18_LABEL_GENERATOR/`
- `12_KNOWLEDGE/`
- `13_CASES/`
- `14_PROJECT_RUNTIME/`

## Prohibited Actions
- Do not create new Agents.
- Do not copy existing Workflow.
- Do not re-implement Label Generator.
- Do not re-implement Designer Engine.
- Do not generate images.
- Do not implement automation.
- Do not invent product facts.
- Do not invent UPC, Transparency, testing data, certification data, or nutrition data.

## Role Separation Rules
- Amazon page is responsible for sales.
- Packaging box is responsible for brand and emotion.
- Bottle label is responsible for product and trust.
- Internal seal is responsible for quality experience.

## Reference Order
```text
1. Runtime
2. Knowledge
3. Case
4. Designer Engine
5. Label Generator
6. Project Output
```

## Pending Rules
- Missing inputs must become Pending Items.
- Pending compliance information blocks Compliance Ready.
- Pending print information blocks Print Ready.
- Pending Manager decisions block Manager Ready.

## Version
V1.0 Draft
