---
id: AIOS-PLATFORM-0001-CONTEXT
title: Context Engine Spec V1
version: V1.0
status: Draft
owner: AIOS Platform
reviewer: AIOS Platform Governance
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - AIOS-PLATFORM-0001-RUNTIME
related:
  - contract-system-v1.md
tags:
  - context-engine
  - context-object
---

# Context Engine Spec V1

## Purpose

Context Engine standardizes repository-derived information into a Context Object before any AI generation is allowed.

It prevents AI generators from directly reading repositories.

## Responsibilities

Context Engine is responsible for:

1. Product Context Assembly.
2. Brand Context Injection.
3. Compliance Context Merge.
4. Asset Context Linking.
5. Channel Context Switch.

## Input

Context Engine accepts governed repository references and channel requirements.

Input must include:

1. Product reference.
2. Brand reference.
3. Compliance reference.
4. Asset reference.
5. Channel Type.
6. Request purpose.
7. Version reference.

## Output

Context Engine outputs a standard Context Object.

## Context Object Structure

```json
{
  "context_id": "CTX-0000",
  "context_version": "V1.0",
  "channel_type": "amazon | website | packaging | compliance | marketing",
  "product_context": {},
  "brand_context": {},
  "compliance_context": {},
  "asset_context": {},
  "channel_context": {},
  "source_references": [],
  "field_contract_version": "V1.0",
  "traceability": {
    "created_at": "YYYY-MM-DD",
    "owner": "AIOS Platform",
    "repository_refs": []
  }
}
```

## Context Assembly Rules

1. Product Context must be assembled before generation.
2. Brand Context must be injected before generator selection.
3. Compliance Context must be merged before output contract validation.
4. Asset Context must be linked by reference, not copied as unmanaged content.
5. Channel Context must switch the output requirements by Channel Type.

## Prohibited Behavior

1. Context Engine must not generate Amazon, Website, Packaging, Compliance, or Ads output.
2. Context Engine must not execute business changes.
3. Context Engine must not modify source repositories.
4. AI Generator must not bypass Context Engine.

## Validation

A Context Object is valid only when:

1. Required context sections exist.
2. Channel Type is declared.
3. Source references are traceable.
4. Contract version is declared.
5. No generator directly reads a repository.
