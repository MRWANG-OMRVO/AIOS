# Dependency Map

## Purpose
Define allowed and prohibited dependencies for Packaging Capability Chain V1.

## Allowed Dependencies

### AIOS Lifecycle Framework
May be referenced for lifecycle logic, review state, routing state, and phase discipline.

### Product Studio Rules
May be referenced for Product Studio boundaries, governance, quality standard, input handling, review requirements, and approval expectations.

### Packaging Studio Guidelines
May be referenced for packaging role boundaries, packaging information hierarchy, visual direction principles, print review principles, and packaging quality standards.

### Compliance Knowledge
May be referenced for regulatory requirements, claims risk, certification requirements, warning requirements, country requirements, and marketplace requirements.

## Prohibited Dependencies

### Engine
No Engine dependency is enabled in this phase.

### Agent
No Agent dependency is enabled in this phase.

### Automation
No Automation dependency is enabled in this phase.

## Dependency Rules
- Dependencies may inform capability definitions.
- Dependencies must not be modified by this capability chain.
- Dependency references must remain traceable.
- Capability modules must not require an Engine, Agent, or Automation to operate at this stage.

## Boundary Rules
- Do not modify AIOS Core.
- Do not modify Studio Architecture.
- Do not modify Packaging Studio.
- Do not create execution systems.
- Do not generate images.

## Version
V1.0 Draft
