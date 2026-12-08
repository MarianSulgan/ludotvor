# Engineering backlog

[Master plan](../master-plan.md) · [Architecture](../architecture.md) · [Decision and evidence log](../decisions-and-evidence.md)

### ENG-01

**Prove the supplier print path**

M0 · Ready · Engineering

**Depends on** None

Create one supplier-format file from existing motifs and generate its matching mockup. Exercise the candidate catalogue, draft and file-ingestion API. Coordinate sample approval with OPS-01.

**Acceptance evidence** Record the mapped garment and print specifications, preview, API identifiers with secrets removed, and sample comparison. Flag any incompatibility before committing to the provider.

### ENG-02

**Bootstrap the private commerce stack**

M1 · In progress · Engineering

**Depends on** None

Set up Next.js and Medusa v2 with reproducible dependencies, Postgres, Redis, worker mode, private storage, and Stripe test configuration.

**Acceptance evidence** A documented local command starts the stack. CI builds it with locked dependencies and test secrets. One Slovakia/EUR variant is purchasable in test mode.

**Local milestone** The [shop guide](../../../shop/README.md) covers the running storefront and Admin. The local checkout uses Medusa's manual test payment provider. Production Redis, worker deployment, private storage, Stripe test integration, and CI still need verification.

### ENG-03

**Extract the server-only generator**

M1 · Planned · Engineering

**Depends on** [ENG-02](engineering.md#eng-02)

Extract the renderer from browser globals and storage. Resolve motif files by ID and fix response-order swaps. Add versioned composition and print-template types.

**Acceptance evidence** Fixtures cover grid, rows and free layout. Delayed asset responses preserve motif identity. The browser build contains neither generator code nor master SVGs.

### ENG-04

**Build the preview and approval flow**

M1 · Planned · Engineering + Design

**Depends on** [ENG-03](engineering.md#eng-03), [PD-02](product.md#pd-02)

Build the mobile editor, guest session, bounded preview route, and approval action. Store the frozen mockup and raster print under immutable keys.

**Acceptance evidence** Approved artwork and print share coordinates. Stale responses cannot overwrite newer previews. Storage failure leaves checkout unavailable with a recoverable UI.

### ENG-05

**Attach personalized lines to Medusa checkout**

M1 · Planned · Engineering

**Depends on** [ENG-04](engineering.md#eng-04), [LEG-03](legal.md#leg-03)

Add an approved revision to cart and validate ownership, variant, and file readiness through supported commerce workflows. Show approved artwork in checkout and confirmation.

**Acceptance evidence** Two designs stay distinct on one variant. Standard cart entry points reject missing or foreign revisions. Test payment and totals use Medusa's server state.

**Local milestone** Order #2 has two distinct design revisions on the same shirt variant. Order #3 completed through the themed guest checkout. Supplier print templates, storage retention, and Stripe are further work. See [E-09](../decisions-and-evidence.md).

### ENG-06

**Process paid orders into supplier drafts**

M1 · Planned · Engineering

**Depends on** [ENG-01](engineering.md#eng-01), [ENG-05](engineering.md#eng-05), [OPS-01](operations.md#ops-01)

Implement the supplier adapter, durable dispatch jobs, payment eligibility, external IDs, retry classification, and reconciliation.

**Acceptance evidence** Captured orders produce the correct per-line supplier files. Capture/order arrival in either order converges. Duplicate events and ambiguous create responses produce one supplier draft.

### ENG-07

**Expose review, shipments and tracking**

M1 · Planned · Engineering + Operations

**Depends on** [ENG-06](engineering.md#eng-06), [OPS-03](operations.md#ops-03)

Add an Admin view of the approved mockup, supplier draft and exceptions. Record approval and reconcile shipment events into line quantities and customer email.

**Acceptance evidence** An operator can review and approve one draft. Partial shipments report only the shipped quantities. Repeated shipment events send one notification.

### ENG-08

**Add funnel and service instrumentation**

M1 · Planned · Engineering

**Depends on** [ENG-04](engineering.md#eng-04), [PD-03](product.md#pd-03), [LEG-03](legal.md#leg-03)

Implement the pilot event dictionary, render timing, paid-order age, and supplier exception logging.

**Acceptance evidence** Test events deduplicate, counters match a sample checkout, and analytics and application logs exclude addresses, motif payloads, and signed URLs.

### ENG-09

**Verify purchase integrity in staging**

M1 · Planned · Engineering + Operations

**Depends on** [ENG-05](engineering.md#eng-05), [ENG-06](engineering.md#eng-06), [ENG-07](engineering.md#eng-07), [ENG-08](engineering.md#eng-08)

Run the end-to-end and failure matrix against the pinned stack. Include wrong-owner references, missing files, duplicate events, ambiguous supplier create and one partial shipment.

**Acceptance evidence** Attach test report with order and provider IDs redacted. Two lines reach one supplier draft as different frozen files. Each failure leaves a known recoverable state.

### ENG-10

**Deploy and rehearse production recovery**

M2 · Planned · Engineering

**Depends on** [ENG-09](engineering.md#eng-09), [LEG-03](legal.md#leg-03)

Deploy the pinned stack with environment isolation, alerts, backups, and an operator control to pause supplier dispatch. Rehearse restore and reconciliation.

**Acceptance evidence** A restored environment can recover an order and matching print file without reprinting. Verify alert routing, access controls, release rollback and safe dispatch resumption.

### ENG-11

**Evaluate automatic supplier confirmation**

M3 · Planned · Engineering + Operations

**Depends on** [PD-05](product.md#pd-05)

Use pilot exception rates to decide whether to automate approved cases. Keep an operator hold path for uncertain orders.

**Acceptance evidence** Record a decision with eligibility rules, cost guards, rollback and evidence. Implement only if selected in the milestone review.
