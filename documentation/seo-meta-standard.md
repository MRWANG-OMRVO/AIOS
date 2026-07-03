# SEO Meta Standard

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0015  
Status: Active

## Standard

All registered pages must output:

- `<title>`
- `<meta name="description">`
- `<meta name="robots">`
- `<link rel="canonical">`
- UTF-8 charset
- Responsive viewport

## Title Rule

Title format:

`{Route Title} | OMRVO`

Fallback title:

`OMRVO Official Website`

## Meta Description Rule

Meta descriptions are defined in `config/route-registry.mjs`.

No page should hard-code meta descriptions locally.

## Robots Rule

Production release uses `index,follow` through the global Meta Provider after official Repository / Library content replacement.

## SEO Coverage Report

| Area | Coverage |
|---|---:|
| Registered route title | 100% |
| Registered route description | 100% |
| Canonical tag | 100% |
| Global meta provider usage | 100% |
| Page-local SEO hardcoding avoided | 100% |
