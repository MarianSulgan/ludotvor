# Merchant operations and fulfillment backlog

[Master plan](../master-plan.md) · [Architecture](../architecture.md) · [Decision and evidence log](../decisions-and-evidence.md)

### OPS-01

**Qualify the garment and supplier**

M0 · Ready · Merchant Operations

**Depends on** None

Identify one garment and candidate colors and sizes. Verify Slovakia delivery, fulfillment origin, actual quotes and supplier limits. Arrange the API sample with ENG-01 after spend approval.

**Acceptance evidence** Record supplier variant IDs, print template and ship method. Attach approval and received-sample observations or state why the supplier remains unqualified.

### OPS-02

**Model the first order's economics**

M0 · Planned · Product + Merchant Operations

**Depends on** [OPS-01](operations.md#ops-01)

Model delivered pricing, unit costs, fees, tax treatment assumptions, reprints and shipping exposure.

**Acceptance evidence** Record the offer price, per-order contribution, downside case, and the margin assumption that the pilot will test.

### OPS-03

**Define the support and order exception workflow**

M1 · Ready · Merchant Operations

**Depends on** None

Define operator actions for unavailable stock, invalid address, rejected print files, cancellation, refund, lost parcels and reprints.

**Acceptance evidence** A walkthrough names the actor, customer message and next step in each scenario. Engineering can implement the necessary Admin actions from it.

### OPS-04

**Rehearse the operator workflow**

M2 · Planned · Merchant Operations

**Depends on** [ENG-09](engineering.md#eng-09), [OPS-03](operations.md#ops-03), [LEG-02](legal.md#leg-02)

Run a dry run for approval, cancellation, refunds and a reprint. Set review hours, escalation ownership and supplier status checks.

**Acceptance evidence** A named operator completes the scenarios and signs off the runbook. Any unhandled outcome has a clear hold or escalation step.

### OPS-05

**Assign pilot limits and daily reconciliation**

M2 · Planned · Merchant Operations + Product

**Depends on** [OPS-02](operations.md#ops-02), [OPS-04](operations.md#ops-04), [ENG-10](engineering.md#eng-10)

Set an order cap and approval cadence. Reconcile Medusa captures, supplier drafts and shipments daily during the pilot.

**Acceptance evidence** Publish the caps and operator checklist. Show how to pause dispatch and leave each order in a recoverable state if the pilot stops.
