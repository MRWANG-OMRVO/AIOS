# Branch Strategy

## Purpose

Define AIOS Git branch strategy.

## Branches

| Branch | Purpose | Rule |
|---|---|---|
| `main` | Stable released state. | Only approved releases and hotfixes enter main. |
| `dev` | Integrated development state. | Unit branches merge here before release. |
| `kernel` | Kernel unit changes. | Kernel changes only. |
| `runtime` | Runtime unit changes. | Runtime and runtime binding changes only. |
| `service` | Service unit changes. | Service-level changes only. |
| `application` | Application unit changes. | Application-level changes only. |

## Branch Flow

```text
unit branch
-> dev
-> release review
-> main
```

## Unit Branch Rules

1. Kernel changes must use `kernel`.
2. Runtime changes must use `runtime`.
3. Service changes must use `service`.
4. Application changes must use `application`.
5. Integrated testing and review must happen through `dev`.
6. Stable release state must be represented by `main`.

## Merge Rule

Merges must follow dependency order:

```text
kernel
-> runtime
-> service
-> application
-> dev
-> main
```

If the change does not affect upstream units, only the relevant unit branch is required.

## Prohibited Branch Behavior

AIOS does not allow:

1. Direct random file commits to `main`.
2. Mixing Kernel, Runtime, Service, and Application changes without release plan.
3. Unreviewed Framework changes.
4. Releasing from unstructured branches.

## Boundary Confirmation

Branch Strategy defines branch policy only.

It does not create branches, run Git commands, or modify Kernel, Runtime, or Capability.

