# Data Source Map

## Purpose

Define the official data source rules for Digital Platform.

## Official Data Sources

Digital Platform must reference:

1. Product Repository.
2. Brand Repository.
3. Digital Asset Repository.

## Official Master Data

Digital Platform must reference:

1. Product Library.
2. Brand Library.
3. Digital Asset Library.

## Page Data Rule

All pages must not store business data.

Pages may contain layout, navigation, display rules, and presentation references, but business facts must come from official repositories and libraries.

## Source Mapping

| Data Type | Source |
|---|---|
| Product profile | Product Repository / Product Library |
| Product category | Product Repository / Product Library |
| SKU reference | Product Repository / Product Library |
| Brand identity | Brand Repository / Brand Library |
| Brand copy and standards | Brand Repository / Brand Library |
| Image, media, document, download | Digital Asset Repository / Digital Asset Library |
| Website content references | Brand Library, Product Library, Digital Asset Library |
| Help article source material | Product Library and Digital Asset Library |
| AI assistant knowledge source | Official repositories and libraries only |

## No Independent Source Rule

Digital Platform must not create a new independent source of truth.

Official Website, Help Center, Brand Center, Product Center, Download Center, future portals, and future AI Assistant must reference official repositories and libraries.

## Boundary Confirmation

Data Source Map defines reference rules only. It does not modify Repository, Library, or Digital Asset modules.

