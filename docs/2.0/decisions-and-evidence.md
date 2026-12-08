# Ľudotvor 2.0 decisions and evidence

[Architecture](architecture.md) · [Master plan](master-plan.md)

## Decisions

| ID | Status | Decision and rationale | Revisit when |
|---|---|---|---|
| D-01 | Agreed | Pilot in Slovakia using EUR, one T-shirt model and front print, catalogue-only personalization, and guest checkout. This limits the variants and delivery promises we must validate. | Pilot evidence points to another market, garment, or customer need. |
| D-02 | Agreed | Build a custom storefront with self-hosted Medusa. Reuse commerce workflows and order administration while retaining control of the editor and avoiding a required commerce-platform subscription. | Hosting and maintenance costs or an integration blocker change the case for self-hosting. |
| D-03 | Agreed | Keep generation, master motifs and production artifacts server-side. An approved revision is immutable and the customer receives a raster mockup. | Preview latency or rendering load justifies moving the module behind its own service boundary. The client contract should stay the same. |
| D-04 | Agreed | The operator manually approves supplier drafts during the pilot. Confirm payment and the frozen design before dispatch. | [PD-05](backlogs/product.md#pd-05) reviews exception rate and support effort. |
| D-05 | Candidate | Try Printful first. Qualify the exact garment, print method and delivery path to Slovakia before committing. | [ENG-01](backlogs/engineering.md#eng-01) and [OPS-01](backlogs/operations.md#ops-01) produce sample evidence. |
| D-06 | Proposed | Use Next.js, Medusa's Stripe provider, Postgres, Redis, and private object storage. Run Medusa API and worker from one codebase. | [ENG-02](backlogs/engineering.md#eng-02), [ENG-09](backlogs/engineering.md#eng-09), and [ENG-10](backlogs/engineering.md#eng-10) verify deployment, payment and checkout behavior. |

## Evidence register

| ID | State | Evidence or open question | Owner and follow-up |
|---|---|---|---|
| E-01 | Observed | The prototype includes motifs, three layout modes and browser-side previews. Orders and generated art use local storage in the existing flow. | Engineering · [generator](../../src/service/generator/index.js) · [legacy checkout](../../src/scenes/Export/index.js) |
| E-02 | Reproduced during repository review | Reversing motif fetch completion order reversed returned SVG order, while placements referenced selection order. The three layout paths returned placements in an isolated Node check. | Engineering · [loading code](../../src/service/generator/index.js#L227) · [ENG-03](backlogs/engineering.md#eng-03) |
| E-03 | Open | What garment, output spec, delivery time and landed cost does the supplier actually deliver to Slovakia? | Operations · [OPS-01](backlogs/operations.md#ops-01) · [OPS-02](backlogs/operations.md#ops-02) |
| E-04 | Open | Who wants the shirt at the quoted price, and can they approve a design on mobile without help? | Product and Design · [PD-01](backlogs/product.md#pd-01) · [PD-02](backlogs/product.md#pd-02) |
| E-05 | Open | Which asset versions can be sold, and what merchant, tax, consumer and retention obligations apply to the actual offer? | Merchant and reviewers · [legal backlog](backlogs/legal.md) |
| E-06 | Open | Can the deployed system recover a paid order safely and can the operator handle its exceptions? | Engineering and Operations · [ENG-09](backlogs/engineering.md#eng-09) · [ENG-10](backlogs/engineering.md#eng-10) · [OPS-04](backlogs/operations.md#ops-04) |
| E-07 | Verified locally | The storefront home and product page, image, and Admin returned HTTP 200. An authenticated Admin query found the same eight-variant Slovakia/EUR shirt as the storefront API. A guest order using Medusa's manual test payment provider appeared in Admin as order #1. | Engineering · [ENG-02](backlogs/engineering.md#eng-02) · [local shop guide](../../shop/README.md) |
| E-08 | Verified locally | The MUI storefront preserves the original creation flow. On a narrow browser viewport, a shirt design could be created, previewed, saved, and taken to the local order preview. HTTP checks returned raster previews for all three layouts. | Product and Engineering · [migration notes](storefront-migration.md) · [ENG-03](backlogs/engineering.md#eng-03) |
| E-09 | Verified locally | Order #2 retained two different designs on the same white M shirt variant. Both mockups matched the preview bytes and Admin returned two distinct artwork checksums. Repeating approval did not duplicate the line. The cart rejected missing or foreign approvals, and the approval endpoint rejected a foreign preview and an unsupported color. Order #3 exercised the guest address, shipping, review and confirmation screens in the browser. Both used manual test payment. | Engineering · [ENG-05](backlogs/engineering.md#eng-05) · [local shop guide](../../shop/README.md) |

## How to record new evidence

Record the date, owner, related ticket, question, method, result, and a link to the artifact. Include counts and limitations for customer discovery. Use redacted screenshots, fixture IDs, or links to approved private storage for order and interview evidence. State which decision changed and which ticket follows. Keep qualified merchant reviews and participant records in the appropriate access-controlled location.
