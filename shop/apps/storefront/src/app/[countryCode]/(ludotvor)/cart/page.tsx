import Button from "@mui/material/Button"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { Article, Paragraph, SceneLink } from "@/ludotvor/primitives"
import { eur } from "@/ludotvor/purchase-display"
import { PurchaseSummary } from "@/ludotvor/purchase-summary"
import { checkoutCart } from "@/ludotvor/server/commerce"

export default async function CartPage() {
  const cart = await checkoutCart()
  return (
    <Article title="Košík">
      {cart?.items?.length ? (
        <Stack spacing={3}>
          <PurchaseSummary lines={cart.items} removable />
          <Typography>
            <strong>Spolu za tovar: {eur(cart.item_subtotal ?? 0)}</strong>
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button href="/sk/select-product" variant="outlined" color="inherit">
              Tvoriť
            </Button>
            <Button href="/sk/checkout" variant="contained">
              Pokračovať k objednávke
            </Button>
          </Stack>
        </Stack>
      ) : (
        <Paragraph>
          Košík je prázdny. <SceneLink to="/select-product">Tvoriť</SceneLink>
        </Paragraph>
      )}
    </Article>
  )
}
