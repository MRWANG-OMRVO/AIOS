# Packaging AI Organization V0.1

## Purpose
Define the Packaging AI Organization entry point and route packaging projects through the standard agent collaboration protocol.

## Scope
This organization belongs to 04 Packaging Design. It defines how the Packaging Manager Agent coordinates specialist agents for packaging planning, label architecture, visual direction, AI image prompts, compliance review, and print precheck.

## Agent Collaboration Order
1. PACKAGING_MANAGER_AGENT receives the packaging project request, checks startup readiness, and assigns work.
2. PACKAGING_PLANNER_AGENT outputs the Packaging Brief.
3. PACKAGING_MANAGER_AGENT reviews the Packaging Brief and either returns it to Planner or sends it into the Label stage.
4. LABEL_INFORMATION_AGENT outputs the Label Information Architecture.
5. VISUAL_DIRECTION_AGENT outputs the Visual Direction.
6. AI_IMAGE_PROMPT_AGENT outputs the AI Image Prompt Package.
7. COMPLIANCE_REVIEW_AGENT outputs the Compliance Review Report.
8. PRINT_PRECHECK_AGENT outputs the Print Precheck Report.
9. PACKAGING_MANAGER_AGENT integrates all results into the Final Packaging Work Package.

## Manager Control Rules
- The Manager Agent decides whether the project can start.
- The Manager Agent reviews whether each agent output is complete.
- The Manager Agent decides whether to continue, return, pause, or close the workflow.
- Compliance Review cannot be skipped.
- Print Precheck cannot be skipped.
- Visual design cannot start when the Packaging Brief is incomplete.
- Final Packaging Work Package cannot be generated when Compliance Review has not passed.

## Standard Project Status
- Draft
- Briefing
- Label Architecture
- Visual Direction
- Prompt Generation
- Compliance Review
- Print Precheck
- Manager Review
- Ready for Design
- Archived

## Related Protocol
See [agent-collaboration-protocol.md](agent-collaboration-protocol.md) for full input contracts, output contracts, exit criteria, return conditions, and manager review rules.

## Limitations
- Does not add new agents.
- Does not create product cases.
- Does not generate images.
- Does not implement automation.
- Does not modify AIOS Core or AI Factory.

## Status
Draft
