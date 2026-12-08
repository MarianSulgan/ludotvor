# Ľudotvor 2.0 master plan

[Architecture](architecture.md) · [Decision and evidence log](decisions-and-evidence.md)

## Product mission

Help a Slovak-speaking shopper make a folk-inspired T-shirt they’re proud to wear or give, then deliver the shirt they approved. Start with one garment and one market while learning whether the experience produces real purchases and can be operated profitably.

The launch customer and the buying occasion are hypotheses. Test buying for oneself and buying as a gift. Discovery and delivery run together. Product, design, engineering and operations review the same customer evidence and use it to pick the next experiment or slice. Treat the backlogs as options for achieving the outcomes below. [Marty Cagan, The Four Big Risks](https://www.svpg.com/four-big-risks/) · [Empowered Product Teams](https://www.svpg.com/empowered-product-teams/)

## Product risks

| Risk | Question | First evidence | Accountable role |
|---|---|---|---|
| Value | Will somebody pay the proposed delivered price for the design they made? | Observe shoppers reacting to a priced offer, then track purchases in a paid pilot. [PD-01](backlogs/product.md#pd-01) · [PD-04](backlogs/product.md#pd-04) | Product |
| Usability | Can a shopper make and approve a design without help, especially on mobile? | Observe the editor and checkout prototype with target shoppers. [PD-02](backlogs/product.md#pd-02) | Design |
| Feasibility | Does the garment match the approved art and can the order survive failures? | Physical API sample and a paid test order with two designs, retries, and tracking. [ENG-01](backlogs/engineering.md#eng-01) · [ENG-09](backlogs/engineering.md#eng-09) | Engineering |
| Viability | Is there a profitable product the merchant can support and sell? | Document sample economics, motif rights, payment and returns workflows, and paid-pilot operating effort. [OPS-02](backlogs/operations.md#ops-02) · [LEG-01](backlogs/legal.md#leg-01) · [LEG-02](backlogs/legal.md#leg-02) | Product with merchant operations |

## Milestones

| Milestone | Outcome and exit evidence | Backlog commitments |
|---|---|---|
| **M0 · Validate the offer and print path** | A sample ships to Slovakia and passes agreed print checks. The proposed delivered price and margin have a documented basis. Observed shoppers can make a design and explain what they would buy. Product records which assumptions survived and whether to build the pilot. | [PD-01](backlogs/product.md#pd-01), [PD-02](backlogs/product.md#pd-02), [ENG-01](backlogs/engineering.md#eng-01), [OPS-01](backlogs/operations.md#ops-01), [OPS-02](backlogs/operations.md#ops-02), [LEG-01](backlogs/legal.md#leg-01) |
| **M1 · Make one order work end to end** | In staging, a shopper previews, approves, adds two designs on the same variant, pays in test mode, and receives coherent order and shipment updates. A supplier draft contains the exact expected print files. Retry and access checks pass. | [ENG-02](backlogs/engineering.md#eng-02), [ENG-03](backlogs/engineering.md#eng-03), [ENG-04](backlogs/engineering.md#eng-04), [ENG-05](backlogs/engineering.md#eng-05), [ENG-06](backlogs/engineering.md#eng-06), [ENG-07](backlogs/engineering.md#eng-07), [ENG-08](backlogs/engineering.md#eng-08), [ENG-09](backlogs/engineering.md#eng-09), [PD-03](backlogs/product.md#pd-03), [GTM-01](backlogs/marketing.md#gtm-01), [OPS-03](backlogs/operations.md#ops-03), [LEG-03](backlogs/legal.md#leg-03) |
| **M2 · Run a controlled paid pilot** | Named operator, reviewed storefront terms, agreed pilot limits and stop conditions, tested restore, and support rehearsal. Invite a small cohort and manually approve drafts. Reconcile all paid orders and capture support and margin evidence. | [ENG-10](backlogs/engineering.md#eng-10), [LEG-02](backlogs/legal.md#leg-02), [LEG-04](backlogs/legal.md#leg-04), [OPS-04](backlogs/operations.md#ops-04), [OPS-05](backlogs/operations.md#ops-05), [GTM-02](backlogs/marketing.md#gtm-02), [PD-04](backlogs/product.md#pd-04) |
| **M3 · Decide what to scale** | Review purchases, margin, print fidelity, delivery reliability and support effort. Record a decision to continue, change, or stop. Fund automation, a new garment, or paid acquisition only where evidence supports it. | [PD-05](backlogs/product.md#pd-05), [ENG-11](backlogs/engineering.md#eng-11), [GTM-03](backlogs/marketing.md#gtm-03) |

## Pilot measures

| Measure | Definition |
|---|---|
| Preview activation | Guest editor sessions with a successful first preview ÷ editor sessions started. Report preview generation latency separately. |
| Intent and conversion | Report approved designs, checkout starts, and captured orders with their denominators. Count checkout conversion per cart and editor conversion per attributable guest session. Review gaps with session observations and support cases. |
| Delivery quality | Orders shipped within the customer promise ÷ orders due in the pilot. Report print defects, reprints and duplicate supplier orders separately. |
| Contribution and effort | Net revenue excluding applicable tax minus garment, printing, shipping, fees and reprint/refund impact. Record support and approval minutes per order separately. |

Product and operations set the pilot size, delivered price, target margins and minimum evidence for expansion after sample costing and before inviting customers. The pilot stops for unauthorized or duplicate dispatch, a confirmed artwork mismatch, or paid orders the operator cannot reconcile. For a small cohort, publish raw counts alongside rates.

## How the team works

- Start with the critical-path sample and interviews. Product and design plan shopper sessions while engineering and operations verify the supplier path. Legal/accounting reviews can proceed in parallel.
- Work from one backlog item per branch or change. Record the ticket ID, expected outcome, evidence, and dependencies in the change description. Roles indicate accountability and can be held by the same person. Agents can implement, research and draft artifacts. Live spend, public launch, merchant terms and policy sign-off belong to the named human owners.
- Use `Ready`, `Planned`, `Blocked`, `In progress`, and `Done` to reflect the actual state. `Ready` means the item has no prerequisite ticket. A planned item can be pulled once its dependencies are satisfied. `Done` requires the acceptance evidence linked from the ticket or decision log.
- At each milestone review, update the evidence log, the decision, and the next backlog priorities. A new customer finding can change the plan. There are no committed dates before the pilot scope and capacity are agreed.

## Backlogs

- [Product and design](backlogs/product.md)
- [Engineering](backlogs/engineering.md)
- [Merchant operations and fulfillment](backlogs/operations.md)
- [Legal, privacy and accounting](backlogs/legal.md)
- [Go-to-market](backlogs/marketing.md)
