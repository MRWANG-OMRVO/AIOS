# Packaging Project Lifecycle

## Purpose
Define the lifecycle of a Packaging Project from idea to archive.

## Lifecycle
```text
Idea
↓
Planning
↓
Brief Ready
↓
Label Ready
↓
Visual Ready
↓
Prompt Ready
↓
Compliance Passed
↓
Print Approved
↓
Completed
↓
Archived
```

## Lifecycle Definitions

### Idea
The packaging need has been identified, but project inputs are not yet structured.

### Planning
PACKAGING_PLANNER_AGENT is preparing the Packaging Brief using the required schema.

### Brief Ready
Packaging Brief is complete enough for Manager review and downstream label work.

### Label Ready
Label Information Architecture is complete enough to support visual direction and compliance review.

### Visual Ready
Visual Direction is complete enough to support prompt generation and design execution.

### Prompt Ready
AI Image Prompt Package is complete when prompt generation is in scope.

### Compliance Passed
Compliance Review has passed or has been cleared according to Manager review rules.

### Print Approved
Print Precheck has been completed and blocking production risks are resolved.

### Completed
Final Packaging Work Package is complete and approved by Manager.

### Archived
The project has been closed and, when useful, recorded into the Case Repository.

## Required References
- Agents: `10_AGENTS/`
- Schemas: `11_OUTPUT_SCHEMA/`
- Knowledge: `12_KNOWLEDGE/`
- Cases: `13_CASES/`

## Runtime Rules
- A project cannot move to Visual Ready before Brief Ready.
- A project cannot move to Completed before Compliance Passed.
- A project cannot move to Completed before Print Approved.
- Archived projects should preserve reusable experience in `13_CASES/` when appropriate.

## Version
V0.1 Draft
