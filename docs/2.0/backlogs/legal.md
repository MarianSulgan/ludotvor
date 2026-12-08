# Legal, privacy and accounting backlog

[Master plan](../master-plan.md) · [Architecture](../architecture.md) · [Decision and evidence log](../decisions-and-evidence.md)

### LEG-01

**Establish motif and mockup rights**

M0 · Ready · Product + Rights reviewer

**Depends on** None

Inventory the exact production motif versions and mockups. Record provenance, author or source, commercial permission, and attribution requirements.

**Acceptance evidence** Each asset is approved with evidence or excluded from the sellable catalogue. The reviewer signs off the initial candidate set.

### LEG-02

**Confirm merchant setup and customer terms**

M2 · Ready · Merchant + Legal/Accounting reviewer

**Depends on** None

Review the selling entity, Slovakia VAT and invoicing setup, supplier terms and allocation of merchant responsibilities. Draft shipping, cancellation, defect and returns policies for the actual offer.

**Acceptance evidence** Capture qualified review of tax and customer terms, then use an approved checkout document set. Record any remaining condition as a live-sales blocker.

### LEG-03

**Decide what customer and design data to keep**

M1 · Ready · Privacy owner + Engineering

**Depends on** None

Map guest session, analytics, payments, order data, print files, and data disclosed to the supplier. Define retention per data type and how requests are handled.

**Acceptance evidence** Approve a data-flow inventory, retention periods, access rules, and requirements for analytics, notices, and third-party processing.

### LEG-04

**Review the live storefront disclosures**

M2 · Planned · Merchant + Legal/Accounting reviewer

**Depends on** [LEG-01](legal.md#leg-01), [LEG-02](legal.md#leg-02), [LEG-03](legal.md#leg-03), [GTM-01](marketing.md#gtm-01)

Review seller identity, total cost, delivery promise, privacy notice, customer contact and post-purchase emails in the actual Slovak checkout.

**Acceptance evidence** Record the approved copy version and screenshots from the test checkout. Any unmet requirement remains a pilot launch blocker.
