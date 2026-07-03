# App UI Definition

## Purpose
Define the Product Development App UI structure at definition level only.

This file does not develop UI, design visuals, implement frontend code, create components, or generate images.

## UI Principle
The UI is an Enterprise Application control surface.

It must organize existing Runtime, Workflow, Service, Repository, Capability, Context, Organization, and Project references into a usable product development process.

## Primary Views

| View | Purpose | Primary Data Source |
|---|---|---|
| Product Intake View | Capture product development request and product intent. | Business request / Product Repository reference |
| Project Setup View | Create or bind project reference. | Project Center |
| Workflow Selection View | Select approved workflow template. | Business Workflow Center |
| Repository Reference View | Show required object references. | Product Repository / Product Objects |
| Task Generation View | Generate R&D, Packaging, and Compliance tasks. | Service / Workflow / Capability references |
| Checklist View | Show launch checklist. | Workflow / Project / Repository references |
| Milestone View | Show milestones by stage. | Project Center |
| Release Plan View | Show release plan and readiness state. | Product Repository / Project Center |
| Runtime Status View | Show runtime state, gates, validation, and blocking reasons. | Runtime Center |

## Required Actions

| Action | Description |
|---|---|
| Create Product | Starts product reference creation. |
| Create Project | Starts or binds project reference. |
| Select Workflow | Selects approved workflow. |
| Create Repository References | Creates reference request package. |
| Generate R&D Tasks | Generates R&D task package. |
| Generate Packaging Tasks | Generates packaging task package. |
| Generate Compliance Tasks | Generates compliance task package. |
| Generate Launch Checklist | Generates checklist. |
| Generate Milestones | Generates milestone package. |
| Generate Release Plan | Generates release plan. |

## UI State Model

| UI State | Runtime State |
|---|---|
| Draft | Draft |
| Ready to Start | Context Ready |
| Workflow Selected | Workflow Selected |
| References Ready | References Ready |
| Tasks Ready | Tasks Generated |
| Launch Ready Draft | Checklist Generated |
| Release Plan Ready | Release Plan Generated |
| Validated | Validated |
| Complete | Completed |
| Blocked | Blocked |

## UI Boundary
This file defines UI only at application-definition level.

It does not:

- Develop frontend UI.
- Design visual screens.
- Create components.
- Create pages.
- Create code.
- Generate images.
- Add UI framework.
- Add Workflow, Runtime, Capability, or Service.
