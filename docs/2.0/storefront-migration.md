# Storefront migration

The 2017 Ľudotvor storefront is the visual and editorial reference. The [MUI theme](../../shop/apps/storefront/src/ludotvor/theme.tsx) and [layout recipes](../../shop/apps/storefront/src/ludotvor/theme-layout.ts) carry Montserrat headings and controls, Georgia body text, the original #304FFE blue and #00C853 green, pill buttons, and the white navigation and gray footer. The migrated pages use MUI styles generated from this theme. The Montserrat stylesheet comes from the font package.

| Original surface | Local 2.0 surface |
|---|---|
| Home, product, layout, motifs and editor | Slovak copy, original navigation flow, six illustrations, and 33 motifs grouped by region. The [preview route](../../shop/apps/storefront/src/app/api/ludotvor/preview/route.ts) reuses the legacy grammar. The browser receives raster thumbnails and previews. |
| About, styleguide, contact, footer and legal pages | Original Slovak text and visual assets. Contact steps remain a local preview with no delivery. |
| Profile and order preview | Original demo login, local saved designs, and legacy export copy and form labels. Current orders and account details link to the commerce starter. The personalized order is a preview until it can carry a frozen print revision into Medusa. |
| Medusa catalog, cart and checkout | The verified commerce starter remains available on its existing routes for the test shirt. These routes retain their original starter UI. |

The local preview renderer runs in the Next.js server. It validates motif IDs against the catalogue and uses the master SVGs from the legacy source tree. Public assets include the original logo and product and layout illustrations, plus PNG motif thumbnails. Production print rendering and immutable order revisions remain in the architecture backlog.

## Decisions for review

- **Product selection.** The original offers Tričko, Taška, and Digitálne. All three are represented in the workshop. Decide later how to distinguish creative previews from the agreed T-shirt-only paid pilot.
- **Checkout UI.** The legacy export copy describes profile login and the old order form. The pilot decision is guest checkout. Decide which words and visual elements to preserve when we connect approved artwork to the real cart.
- **Historical information.** The original legal pages contain placeholder company identifiers, shipping prices in Slovak crowns, and old delivery and privacy statements. The styleguide names Merriweather once while the original SCSS uses Montserrat. The local migration preserves this text and follows the original implemented typeface. Replacement copy goes through the merchant review in [LEG-04](backlogs/legal.md#leg-04).
- **Forms and account.** Confirm the contact destination and decide how to transition from the original profile demo to real Medusa accounts. The guest purchase decision can remain independent of accounts.

[Master plan](master-plan.md) · [Decision and evidence log](decisions-and-evidence.md)
