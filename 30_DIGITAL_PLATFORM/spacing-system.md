# Spacing System

## Purpose

Define spacing scale and usage rules for Website Design System V1.

This document defines spacing constraints only. It does not create UI mockups, CSS, or page implementation.

## Spacing Scale

| Token | Value | Primary Use |
|---|---|---|
| `space.4` | 4pt | Fine spacing, icon-text gap, compact label spacing. |
| `space.8` | 8pt | Small component internal spacing. |
| `space.12` | 12pt | Compact group spacing and dense content rhythm. |
| `space.16` | 16pt | Standard component padding and item spacing. |
| `space.24` | 24pt | Card padding, section internal grouping, form grouping. |
| `space.32` | 32pt | Section sub-group spacing and grid gap. |
| `space.48` | 48pt | Major section spacing. |
| `space.64` | 64pt | Large page-section spacing on desktop. |

## Usage Rules

Use smaller spacing inside components and larger spacing between content sections.

Spacing must be consistent across related components.

Cards, lists, forms, FAQ groups, and download lists should use predictable internal spacing.

Page sections should use enough separation to support scanning.

Mobile spacing may reduce large spacing while preserving the same scale.

Do not create arbitrary one-off spacing values unless future implementation requires an approved extension.

## Component Spacing Mapping

| Component | Spacing Rule |
|---|---|
| Header | Use compact horizontal and vertical spacing. |
| Top Navigation | Use consistent item gap and active state spacing. |
| Breadcrumb | Use compact spacing between route items. |
| Hero Banner | Use large section spacing and clear title-body-action grouping. |
| Content Section | Use standard content rhythm between heading, body, media, and CTA. |
| Product Card / Brand Card / Feature Card | Use consistent card padding and internal grouping. |
| Product Grid | Use consistent grid gap. |
| Image Gallery / Media Gallery | Use consistent media gap. |
| Download List | Use list item spacing that supports scanning. |
| FAQ Accordion | Use compact question spacing and readable answer spacing. |
| CTA Banner | Use clear separation from surrounding content. |
| Footer | Use grouped spacing for columns and legal links. |

## Page Spacing Rule

Page templates must use the same spacing scale for:

1. Section separation.
2. Component padding.
3. Grid gaps.
4. Card spacing.
5. Form spacing.
6. Footer grouping.

## Boundary

Spacing System does not define final CSS spacing variables, page mockups, animation spacing, or implementation code.

It does not add Framework, Engine, Workflow, Automation, Agent, or Layer.

