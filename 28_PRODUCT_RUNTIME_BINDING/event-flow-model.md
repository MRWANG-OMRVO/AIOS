# Event Flow Model

## Event Flow
Runtime event flow defines the order of runtime binding operations.

## Standard Event Flow

```mermaid
sequenceDiagram
  participant P as Pipeline
  participant H as Runtime Hook
  participant V as Validation Runtime
  participant G as Gate Runtime
  participant L as Execution Log
  participant S as State Update

  P->>H: Trigger event
  H->>V: Create context and call validation
  V->>G: Return validation result
  G->>L: Record gate decision
  G->>S: Apply state update
  S->>P: Return Continue / Pause / Stop / Retry / Block
```

## Event Types
| Event Type | Meaning |
|---|---|
| Trigger Event | Pipeline or policy event starts runtime binding. |
| Validation Event | Runtime validation executes against context. |
| Gate Event | Validation result becomes a gate decision. |
| Log Event | Execution log is recorded. |
| State Event | Product runtime state is updated. |
| Feedback Event | Pipeline receives Continue, Pause, Stop, Retry, or Block. |

## Event Rule
Every runtime event must be traceable to Trigger Source, Hook ID, Validation Result, Gate Decision, State Change, and Timestamp.
