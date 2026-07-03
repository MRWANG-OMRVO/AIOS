# Compliance Reference Contract

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0012  
Status: Active

## Contract

Quality & Compliance Center content follows:

`Repository Reference -> Repository Adapter -> Compliance Content Mapping -> Mapping Result -> Component`

## Sources

| Source | Use |
|---|---|
| Compliance Repository Reference | Hero, QMS, testing, certification, regulatory, CTA |
| Product Repository | Product claims context and FAQ context |
| Brand Repository | Quality system context |
| Digital Asset Library | Hero media and SDS / COA / test report download references |

## Component Boundary

Compliance components render Mapping Result only. They must not import Repository Adapter, Repository Reference helpers, read JSON, or know canonical object IDs.

## Evidence Reference

Evidence is Reference Only. Missing certificate, test report, SDS, COA, or regulatory fields must be represented as mapping placeholders until official repository fields exist.

## Update Strategy

Repository object or field changes are isolated in `config/compliance-content.mapping.mjs`.
