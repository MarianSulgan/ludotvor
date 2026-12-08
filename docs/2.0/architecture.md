# Ľudotvor 2.0 architecture

This is the architecture baseline for discovery and a controlled pilot.

Product scope agreed on 2026-12-08. Provider, deployment, and print specifications require evidence recorded in the [decision and evidence log](decisions-and-evidence.md).

## Product and constraints

Ľudotvor lets a shopper compose a Slovak folk-inspired pattern and order it on a garment printed on demand. Launch scope is Slovakia, EUR, one T-shirt model, a single front print, approved catalogue motifs, guest checkout, and operator approval of early supplier drafts. Narrow size and color options are subject to sample quality and supplier availability. Printful is the first supplier candidate. Additional garments, customer uploads, digital downloads, and accounts are later product decisions.

## System boundaries

```mermaid
flowchart LR
    U[Shopper] --> S[Next.js storefront]
    S --> M[Medusa API and private generator]
    M --> D[(Postgres)]
    M --> F[(Private object storage)]
    M <-->|Payment and signed events| P[Stripe]
    D --> W[Medusa worker]
    W --> F
    W <-->|Drafts and shipment status| V[Print-on-demand supplier]
    O[Operator] --> A[Medusa Admin]
    A --> M
    W --> N[Transactional email]
```

| Component | Source of truth and responsibilities |
|---|---|
| Next.js storefront | Editor controls, preview, guest cart and checkout UI, order confirmation and protected order lookup. |
| Medusa backend and Admin | Market, variants, prices, shipping rules, carts, orders, financial and refund state. The operator uses Admin for review and exceptions. |
| Ľudotvor module | Approved motif catalogue, generation rules, versioned print templates, immutable design revisions, supplier mappings, and fulfillment records. Runs within Medusa initially. |
| Postgres, Redis, object storage | Postgres stores durable application state and fulfillment work. Redis supports Medusa's production event, workflow, and locking configuration. Private object storage holds master motifs, mockups and print artifacts. |
| Stripe and supplier | Stripe processes payments. The supplier owns physical production, package status, and tracking. Its operational status is reconciled into Medusa. |

Use the Medusa storefront starter selectively for commerce UI. Keep storefront and backend in one private production repository with separate deployable applications. Use a single versioned backend image for API and worker processes. Pin dependencies and provider API versions after the integration checks. [Medusa self-hosting](https://docs.medusajs.com/learn/deployment/general) · [Medusa Stripe provider](https://docs.medusajs.com/resources/commerce-modules/payment/payment-provider/stripe)

## Design and print contract

1. **Preview.** A guest session submits allowed motif IDs and bounded layout, color, and variant controls. The backend resolves the composition and returns an opaque preview ID and a size-capped raster mockup. The UI shows the selected garment and the printable area. Latest-request handling keeps a slow preview response from replacing a newer result.
2. **Approve.** The server creates an immutable revision of the approved preview. Save resolved placements, generator and motif versions, print-template version, variant, and the mockup used for approval. Validate and rasterize the art at supplier-required dimensions and format. Record the private object key and checksum when the file is available. Preview and print use the same coordinates.
3. **Cart and checkout.** Store only `designRevisionId` in Medusa line metadata. Validate session or cart ownership, variant compatibility, and print readiness through the commerce workflows at add-to-cart and before completion. Show the frozen mockup and size/color in cart and confirmation. A changed design or variant requires a fresh approval. Repeated add requests use a request key. Separate designs on the same variant stay separate. Medusa calculates totals and available shipping server-side. [Medusa personalization](https://docs.medusajs.com/resources/recipes/personalized-products/example) · [Cart completion](https://docs.medusajs.com/resources/storefront-development/checkout/complete-cart)

| Record | Minimum durable fields |
|---|---|
| Motif version | Stable motif ID, version, original object key, display thumbnail, provenance and approval state. |
| Print template | Version, supplier variant key, garment/placement, output dimensions and format, safe area and preview mapping. |
| Design revision | ID, cart/session binding, selected variant, template and motif versions, resolved placements, approved mockup key, print key/checksum and readiness. |
| Fulfillment job and shipment | Medusa order and line IDs, approved revision IDs, supplier and external IDs, state, attempts, timestamps and last error. Shipments record supplier package ID, affected quantities and tracking. |

Master SVGs, layout rules, placement data and print-ready files stay server-side. Display raster thumbnails and mockups. Serve privileged previews through authorized access and use scoped, expiring supplier file URLs valid until ingestion is confirmed. Fetch files through immutable keys. Bound rendering time, size, concurrency and request rate. Guard admin actions by role and keep raw payment data, addresses and signed URLs out of logs. Anyone who can view a mockup can copy its visible pixels. Existing copies of the prototype remain usable. [Legacy generator](../../src/service/generator/index.js)

## Payment to shipment

1. **Captured payment.** Use Medusa's Stripe provider. A browser redirect may show a pending confirmation. Reconcile from signed provider events and Medusa's persisted state. Dispatch becomes eligible only when the order exists, payment is fully captured, and eligible lines have valid frozen files.
2. **Durable dispatch.** Upsert one fulfillment job for the supplier order group and enforce a unique key in Postgres. Process it with bounded retries. Use a stable supplier external ID and look it up before retrying an ambiguous create. Model event delivery as repeatable and out of order. A scheduled reconciliation sweep finds eligible orders without jobs and stale jobs. [Medusa payment events](https://docs.medusajs.com/resources/references/events) · [Printful Orders API](https://developers.printful.com/docs/)
3. **Draft and approval.** Submit the mapped variants, per-line files, quantity, and required delivery details. Validate artwork ingestion, availability and quoted cost. An operator approves the draft after checking the latest payment and cancellation state. Record who approved and when. A rejected file, ambiguous charge, unavailable blank or cost exception moves the job to a review queue. Never silently substitute a garment or re-render an approved file.
4. **Shipping and exceptions.** Reconcile supplier updates against stored IDs, including partial shipments. Send customer updates once per event or shipment. A refund and a supplier cancellation are separate operations. Check supplier state before promising a cancellation. Expose order age, exceptions and reprocessing in Admin.

Track payment, production and shipment separately. The fulfillment flow is `queued → draft → approved → in production → partially shipped / shipped`. Any stage can enter review when the next operation is uncertain. Only confirmed supplier cancellation closes a previously submitted job as canceled.

## Release and recovery

- Separate test and production credentials, buckets, payment accounts or modes, and supplier configuration. Use CI for dependency locks, migrations, renderer fixtures and integration tests.
- Alert on slow preview generation, render failures, paid orders without progress, and supplier exceptions. Correlate IDs across Medusa, Stripe and the supplier without logging customer details.
- Back up Postgres and version or back up private artifacts. Test restoration and replay before taking live payments. A restored worker reconciles provider state before submission can resume.
- Quantify the preview latency and operating budget from a mobile/staging test and a priced deployment. Publish retention settings for abandoned drafts and purchased artwork after the privacy and support review.

## Verification gates

| Gate | Required evidence |
|---|---|
| Print feasibility | A supplier API sample is delivered to Slovakia. Approved preview and received shirt match on placement, contrast and detail within written acceptance criteria. |
| Order integrity | Two designs on one variant remain distinct through checkout and supplier draft. Wrong-owner and wrong-variant revisions are rejected. File rejection, duplicate events, an ambiguous supplier response, and partial shipment are exercised. |
| Operational readiness | Operator rehearses approval, cancellation, refund and reprint. Alerts, recovery, customer communications, storefront policies, and order economics have named owners and review evidence. |

Proceed through the [master plan](master-plan.md). The [engineering backlog](backlogs/engineering.md) and [merchant operations backlog](backlogs/operations.md) own delivery and verification.
