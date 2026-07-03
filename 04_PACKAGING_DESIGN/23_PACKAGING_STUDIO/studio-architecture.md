# Studio Architecture

## Purpose
Define the Packaging Studio V2 organizational architecture.

## Architecture
```text
Packaging Manager
↓
Creative Director
↓
Packaging Designer
↓
Graphic Designer
↓
Production Designer
↓
Compliance Review
↓
Print Review
↓
Packaging Manager Approval
```

## Role Boundaries

### Packaging Manager
Owns project control, final approval, role routing, and unresolved risk decisions.

### Creative Director
Owns brand tone, visual philosophy, design direction, and design decisions. Does not directly design.

### Packaging Designer
Owns packaging structure, information hierarchy, layout, and packaging proposal. Does not directly generate images.

### Graphic Designer
Owns color, typography, icons, image proportion, whitespace, and visual hierarchy. Does not modify product facts.

### Production Designer
Owns dieline, materials, printing, processes, QR code, UPC, Transparency, and safety margins.

### Compliance Review
Checks required information, risk, claims, operational information, and missing fields.

### Print Review
Checks print readiness, dieline fit, safe margins, barcode readability, color, material, and production risks.

## Reference Boundary
Packaging Studio may reference existing systems but must not modify them:
- `10_AGENTS/`
- `11_OUTPUT_SCHEMA/`
- `12_KNOWLEDGE/`
- `13_CASES/`
- `14_PROJECT_RUNTIME/`
- `17_DESIGNER_ENGINE/`
- `18_LABEL_GENERATOR/`
- `19_PROJECT_GENERATOR/`

## Version
V2.0 Draft
