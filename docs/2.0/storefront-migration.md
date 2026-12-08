# Storefront migration

The 2017 Ľudotvor storefront is the visual and editorial reference. The [MUI theme](../../shop/apps/storefront/src/ludotvor/theme.tsx) and [layout recipes](../../shop/apps/storefront/src/ludotvor/theme-layout.ts) carry Montserrat headings and controls, Georgia body text, the original #304FFE blue and #00C853 green, pill buttons, and the white navigation and gray footer. The migrated pages use MUI styles generated from this theme. The Montserrat stylesheet comes from the font package.

| Original surface | Local 2.0 surface |
|---|---|
| Home, product, layout, motifs and editor | Slovak copy, original navigation flow, six illustrations, and 33 motifs grouped by region. The [preview route](../../shop/apps/storefront/src/app/api/ludotvor/preview/route.ts) reuses the legacy grammar. The browser receives raster thumbnails and previews. |
| About, styleguide, contact, footer and legal pages | Original Slovak text and visual assets. Contact steps remain a local preview with no delivery. |
| Profile and order preview | Original demo login and local saved designs. Current orders and account details link to the commerce starter. At export, Tričko goes through size and quantity selection. Taška and Digitálne stop at the creative preview. |
| Medusa catalog, cart and checkout | The starter catalog still uses its existing UI. The MUI cart, guest checkout and confirmation display approved artwork from Medusa. The local checkout uses manual test payment. |

The local preview renderer runs in the Next.js server. For a T-shirt, it creates the mockup and raster artwork from the same composition and stores both in Postgres through a private Medusa integration. Approval binds that stored preview to the cart and exact variant. The cart and order lines carry its revision ID. The browser sees only raster mockups. The local artwork is a verification artifact. Supplier-specific print templates, private object storage, and retention for unused previews remain in the architecture backlog.

## Decisions for review

- **Product selection.** The original offers Tričko, Taška, and Digitálne. All three stay in the workshop. The local ordering path offers the white shirt because the original mockup shows a white shirt. Verify the print templates and mockups before enabling more options.
- **Checkout UI.** The order flow uses guest checkout, the original Slovak voice, and a visible test-payment label. The historic login remains a profile demo.
- **Historical information.** The original legal pages contain placeholder company identifiers, shipping prices in Slovak crowns, and old delivery and privacy statements. The styleguide names Merriweather once while the original SCSS uses Montserrat. The local migration preserves this text and follows the original implemented typeface. Replacement copy goes through the merchant review in [LEG-04](backlogs/legal.md#leg-04).
- **Forms and account.** Confirm the contact destination and decide how to transition from the original profile demo to real Medusa accounts. The guest purchase decision can remain independent of accounts.

[Master plan](master-plan.md) · [Decision and evidence log](decisions-and-evidence.md)
