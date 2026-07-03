# Capability Routing

## Purpose
Define how Packaging Studio routes work through capabilities and future execution layers.

## Routing Model
```text
Studio
↓
Capability
↓
Engine (Future)
↓
Agent (Future)
↓
Automation (Future)
```

## Routing Rules
- Studio identifies the required capability.
- Capability defines responsibility, input, output, dependency, and quality standard.
- Engine is a future execution layer and is not created by this library.
- Agent is a future role or worker layer and is not created by this library.
- Automation is a future operational layer and is not created by this library.

## Studio Routing Examples
- Creative Director routes to Visual Direction Capability.
- Packaging Designer routes to Label Architecture Capability and Packaging Proposal Capability.
- Graphic Designer routes to Graphic Layout Capability.
- Production Designer routes to Print Review Capability.
- Compliance Review routes to Compliance Review Capability.
- Packaging Manager routes to Packaging Approval Capability.

## Boundary
Capability Routing does not execute, automate, approve, or generate images.

## Version
V1 Draft
