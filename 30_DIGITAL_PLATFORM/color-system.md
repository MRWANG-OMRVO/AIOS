# Color System

## Purpose

Define semantic color rules for Website Design System V1.

This document does not define final visual design, UI mockups, page artwork, or implementation code.

## Color Token Rule

Colors must be defined as semantic roles before concrete values are selected in a future approved implementation.

Future implementation may assign exact values to these roles, but must preserve the role structure.

## Core Color Roles

| Color Role | Purpose | Usage Rule |
|---|---|---|
| Primary Color | Main OMRVO brand action and emphasis color. | Used for primary CTA, active navigation, key links, and high-priority emphasis. |
| Secondary Color | Supporting brand or product emphasis color. | Used for secondary actions, supporting highlights, feature accents, and content emphasis. |
| Neutral Colors | Structural interface colors. | Used for borders, dividers, surfaces, muted text, disabled states, and layout separation. |
| Background Colors | Page and section backgrounds. | Used to distinguish page canvas, section bands, cards, and utility areas. |
| Text Colors | Readable content hierarchy. | Used for headings, body text, captions, muted text, inverse text, and link text. |
| Success Color | Positive state and completion feedback. | Used only for success, availability, completed, or confirmed states. |
| Warning Color | Caution or attention state. | Used only when user attention is required without hard failure. |
| Error Color | Error, invalid, or destructive state. | Used only for errors, failed states, invalid input, or critical warnings. |

## Semantic Token Set

| Token | Role |
|---|---|
| `color.primary` | Primary brand emphasis. |
| `color.primary.hover` | Primary interactive hover state. |
| `color.primary.active` | Primary active state. |
| `color.secondary` | Secondary emphasis. |
| `color.secondary.hover` | Secondary interactive hover state. |
| `color.neutral.strong` | Strong neutral text or border. |
| `color.neutral.medium` | Standard neutral border or secondary text. |
| `color.neutral.soft` | Soft divider or subtle background. |
| `color.background.page` | Main page background. |
| `color.background.section` | Section background. |
| `color.background.surface` | Card or component surface. |
| `color.text.primary` | Main text. |
| `color.text.secondary` | Supporting text. |
| `color.text.muted` | Muted text. |
| `color.text.inverse` | Text on dark or strong backgrounds. |
| `color.feedback.success` | Success state. |
| `color.feedback.warning` | Warning state. |
| `color.feedback.error` | Error state. |

## Usage Rules

Primary Color must be used sparingly so CTA and key actions remain clear.

Secondary Color must not compete with Primary Color.

Neutral Colors should carry most structural UI work.

Background Colors must support readable text and clear section separation.

Text Colors must preserve hierarchy and contrast.

Feedback colors must not be used as decoration.

## Component Mapping

| Component Type | Required Color Roles |
|---|---|
| Header / Top Navigation | Background, text, primary active state, neutral divider. |
| Button / CTA Banner | Primary, secondary, text inverse, hover, active. |
| Card | Surface background, text, neutral border, optional secondary accent. |
| Content Section | Page or section background, text primary, text secondary. |
| Product / Brand / Feature Card | Surface, neutral border, text hierarchy, optional primary or secondary accent. |
| Form / Search Box | Surface, border, text, focus state, feedback colors. |
| Footer | Background, inverse or primary text, neutral divider. |

## Boundary

Color System does not define final brand palette values, page mockups, CSS, design tokens file format, or frontend implementation.

It does not add Framework, Engine, Workflow, Automation, Agent, or Layer.

