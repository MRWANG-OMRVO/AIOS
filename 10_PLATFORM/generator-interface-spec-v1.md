---
id: AIOS-PLATFORM-0001-GENERATOR-INTERFACE
title: Generator Interface Spec V1
version: V1.0
status: Draft
owner: AIOS Platform
reviewer: AIOS Platform Governance
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - AIOS-PLATFORM-0001-RUNTIME-ENGINE
related:
  - contract-system-v1.md
tags:
  - generator-interface
  - channel-generator
---

# Generator Interface Spec V1

## Purpose

Generator Interface defines the standard interface that every AI Generator must follow.

It allows channel-specific generators to be added without bypassing Context Engine, Runtime Engine, or Contract System.

## Required Generator Interfaces

V1 defines:

1. Amazon Generator Interface.
2. Website Generator Interface.
3. Packaging Generator Interface.
4. Compliance Generator Interface.
5. Marketing Generator Interface.

## Unified Input

All Generator Interfaces must receive:

1. Context Object.
2. Channel Type.

## Unified Output

All Generator Interfaces must return:

1. Structured JSON.
2. Render-ready Content.

## Interface Shape

```json
{
  "input": {
    "context_object": {},
    "channel_type": "amazon | website | packaging | compliance | marketing"
  },
  "output": {
    "structured_json": {},
    "render_ready_content": {},
    "contract_version": "V1.0",
    "traceability": {
      "context_id": "CTX-0000",
      "session_id": "AI-SESSION-0000"
    }
  }
}
```

## Channel Interfaces

| Interface | Channel Type | Output Boundary |
|---|---|---|
| Amazon Generator Interface | amazon | Produces contract-compliant Amazon-ready structured content only. |
| Website Generator Interface | website | Produces contract-compliant Website-ready structured content only. |
| Packaging Generator Interface | packaging | Produces contract-compliant Packaging-ready structured content only. |
| Compliance Generator Interface | compliance | Produces contract-compliant compliance review content only. |
| Marketing Generator Interface | marketing | Produces contract-compliant marketing content only. |

## Interface Rules

1. Generator must not directly read Repository.
2. Generator must not run without Context Object.
3. Generator must not accept unstructured Prompt as its primary input.
4. Generator must return Structured JSON.
5. Generator must return render-ready content only after Contract validation.

## Extension Rule

New channel generators must implement this interface and declare:

1. Channel Type.
2. Input Contract.
3. Output Contract.
4. Field Mapping Contract.
5. Channel Contract.
