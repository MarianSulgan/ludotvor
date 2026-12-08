import "server-only"
import { sdk } from "@lib/config"
import { getAuthHeaders, getCartId } from "@lib/data/cookies"
import { listProducts } from "@lib/data/products"
import type { HttpTypes } from "@medusajs/types"

export async function printableShirtOptions() {
  const { response } = await listProducts({ countryCode: "sk", queryParams: { handle: "ludotvor-tricko" } })
  return (response.products[0]?.variants ?? []).flatMap((variant) => {
    const size = variant.sku?.match(/^LUDO-TEE-(S|M|L|XL)-WHITE$/)?.[1]
    const price = variant.calculated_price?.calculated_amount
    return size && typeof price === "number" ? [{ id: variant.id, size, price }] : []
  })
}

export async function checkoutCart() {
  const cartId = await getCartId()
  if (!cartId) return null
  const headers = await getAuthHeaders()
  const result = await sdk.client.fetch<HttpTypes.StoreCartResponse>(`/store/carts/${cartId}`, {
    headers,
    cache: "no-store",
    query: {
      fields:
        "*items,*items.metadata,*shipping_address,*shipping_methods,*payment_collection.payment_sessions",
    },
  })
  return result.cart.completed_at ? null : result.cart
}

export async function checkoutShippingOptions(cartId: string) {
  const headers = await getAuthHeaders()
  const result = await sdk.client.fetch<{ shipping_options: HttpTypes.StoreCartShippingOption[] }>(
    "/store/shipping-options",
    {
      query: { cart_id: cartId },
      headers,
      cache: "no-store",
    },
  )
  return result.shipping_options
}

export const testCheckoutEnabled = () => process.env.LUDOTVOR_TEST_CHECKOUT === "true"
