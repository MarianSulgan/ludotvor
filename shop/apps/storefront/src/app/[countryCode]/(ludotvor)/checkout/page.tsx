import Alert from "@mui/material/Alert"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { redirect } from "next/navigation"
import { Article, Heading, SceneLink } from "@/ludotvor/primitives"
import { eur } from "@/ludotvor/purchase-display"
import { ConfirmTestOrder, DeliveryAddressForm, DeliveryOptionsForm } from "@/ludotvor/purchase-forms"
import { PurchaseSummary } from "@/ludotvor/purchase-summary"
import { checkoutCart, checkoutShippingOptions, testCheckoutEnabled } from "@/ludotvor/server/commerce"

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const [{ step }, cart] = await Promise.all([searchParams, checkoutCart()])
  if (!cart?.items?.length) redirect("/sk/cart")
  const hasAddress = cart.shipping_address?.country_code === "sk"
  const review = step === "review" && hasAddress && Boolean(cart.shipping_methods?.length)
  const delivery = !review && hasAddress && (step === "review" || step === "delivery")
  const shipping = delivery ? await checkoutShippingOptions(cart.id) : []

  return (
    <Article title="Objednávka">
      <SceneLink to="/cart">Späť do košíka</SceneLink>
      {!delivery && !review && (
        <>
          <Heading>Adresa</Heading>
          <DeliveryAddressForm email={cart.email} address={cart.shipping_address} />
        </>
      )}
      {delivery && (
        <>
          <Heading>Doprava</Heading>
          <SceneLink to="/checkout">Upraviť adresu</SceneLink>
          <DeliveryOptionsForm options={shipping} />
        </>
      )}
      {review && (
        <Stack spacing={2}>
          <Heading>Kontrola objednávky</Heading>
          <PurchaseSummary lines={cart.items} />
          <Typography>Doprava: {eur(cart.shipping_total ?? 0)}</Typography>
          <Typography>
            <strong>Spolu: {eur(cart.total ?? 0)}</strong>
          </Typography>
          <SceneLink to="/checkout?step=delivery">Upraviť dopravu</SceneLink>
          {testCheckoutEnabled() ? (
            <ConfirmTestOrder />
          ) : (
            <Alert severity="info">Platba zatiaľ nie je dostupná.</Alert>
          )}
        </Stack>
      )}
    </Article>
  )
}
