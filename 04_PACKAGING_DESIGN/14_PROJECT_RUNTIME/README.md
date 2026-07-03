# Packaging Project Runtime V0.1

## Purpose
Define the operating rules for how Packaging Manager runs a real packaging project from creation to completion.

## Scope
Project Runtime describes lifecycle, status, review gates, and handoff rules. It is not Workflow, not Automation, and not a product case.

## Runtime References
Runtime must reference, not copy:
- `10_AGENTS/`
- `11_OUTPUT_SCHEMA/`
- `12_KNOWLEDGE/`
- `13_CASES/`

## Runtime Files
- `project-lifecycle.md`
- `project-status.md`
- `review-gates.md`
- `handoff-rules.md`

## Manager Responsibility
Packaging Manager uses Runtime rules to decide whether a packaging project can move forward, return for revision, pause, complete, or archive.

## Limitations
- Does not create real products.
- Does not create a Decision Log.
- Does not modify Agents.
- Does not modify Schemas.
- Does not implement automation.

## Version
V0.1 Draft
