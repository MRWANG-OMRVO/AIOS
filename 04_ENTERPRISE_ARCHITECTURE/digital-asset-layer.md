# Digital Asset Layer

## Purpose

Describe the digital asset system area of AIOS Enterprise V2.0.

This is a descriptive area. It does not create a new Layer.

## Modules

| Module | Responsibility |
|---|---|
| Digital Asset Repository | Official source records for images, files, documents, creative assets, references, and asset metadata. |
| Digital Asset Library | Official approved digital asset master data and reusable asset references. |

## Digital Asset Data Rule

Digital Asset Repository is the official digital asset data source.

Digital Asset Library is the official digital asset master data.

External systems must reference approved assets instead of creating independent asset sources.

## Digital Asset Flow

```text
Digital Asset Repository
-> Digital Asset Library
-> Product / Brand Reference
-> Runtime Binding / External Publication
```

## Boundary Confirmation

This file describes existing digital asset modules only. It does not modify Digital Asset Repository or Digital Asset Library.

