"use server"

import { redirect } from "next/navigation"
import { revalidatePath, revalidateTag } from "next/cache"
import {
  deleteLineItem,
  getOrSetCart,
  initiatePaymentSession,
  placeOrder,
  setShippingMethod,
  updateCart,
} from "@lib/data/cart"
import { getCacheTag } from "@lib/data/cookies"
import { checkoutCart, checkoutShippingOptions, testCheckoutEnabled } from "./server/commerce"
import { designBackend, designOwner } from "./server/designs"

export type FormState = { error?: string }
const invalid = (error: string) => ({ error })

export async function removeDesignLine(form: FormData) {
  const id = form.get("line")
  const cart = await checkoutCart()
  if (typeof id !== "string" || !cart?.items?.some((item) => item.id === id)) return
  await deleteLineItem(id)
  revalidatePath("/sk/cart")
}

export async function approveShirt(_state: FormState, form: FormData): Promise<FormState> {
  const preview = form.get("preview")
  const variant = form.get("variant")
  const quantity = Number(form.get("quantity"))
  if (
    typeof preview !== "string" ||
    !/^ldpreview_[A-Za-z0-9]+$/.test(preview) ||
    typeof variant !== "string" ||
    !/^variant_[A-Za-z0-9]+$/.test(variant) ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 19
  ) {
    return invalid("Vyber veľkosť a počet kusov.")
  }
  const owner = await designOwner()
  if (!owner) return invalid("Vygeneruj nový vzor a skús to znova.")
  try {
    const activeCart = await checkoutCart()
    const cart = activeCart || (await getOrSetCart("sk"))
    const reply = await designBackend("designs", {
      method: "POST",
      body: JSON.stringify({ owner, preview_id: preview, cart_id: cart.id, variant_id: variant, quantity }),
    })
    if (reply.status === 404) return invalid("Vygeneruj nový vzor a skús to znova.")
    if (!reply.ok) return invalid("Tričko sa nepodarilo pridať do košíka.")
    const tag = await getCacheTag("carts")
    if (tag) revalidateTag(tag, { expire: 0 })
    revalidatePath("/sk/cart")
  } catch {
    return invalid("Tričko sa nepodarilo pridať do košíka. Skús to znova.")
  }
  redirect("/sk/cart")
}

export async function saveDelivery(_state: FormState, form: FormData): Promise<FormState> {
  const read = (key: string) => String(form.get(key) ?? "").trim()
  const email = read("email")
  const address = {
    first_name: read("first_name"),
    last_name: read("last_name"),
    address_1: read("address_1"),
    city: read("city"),
    postal_code: read("postal_code"),
    country_code: "sk",
  }
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    Object.values(address).some((value) => !value || value.length > 150) ||
    !/^\d{3}\s?\d{2}$/.test(address.postal_code)
  ) {
    return invalid("Skontroluj e-mail a doručovaciu adresu.")
  }
  try {
    const cart = await checkoutCart()
    if (!cart?.items?.length) return invalid("Košík je prázdny.")
    await updateCart({ email, shipping_address: address, billing_address: address })
  } catch {
    return invalid("Adresu sa nepodarilo uložiť. Skús to znova.")
  }
  redirect("/sk/checkout?step=delivery")
}

export async function chooseDelivery(_state: FormState, form: FormData): Promise<FormState> {
  const optionId = form.get("option")
  try {
    const cart = await checkoutCart()
    if (!cart?.items?.length || !cart.shipping_address?.country_code) return invalid("Najprv zadaj adresu.")
    const options = await checkoutShippingOptions(cart.id)
    if (!options.some((option) => option.id === optionId)) return invalid("Vyber spôsob dopravy.")
    await setShippingMethod({ cartId: cart.id, shippingMethodId: String(optionId) })
  } catch {
    return invalid("Dopravu sa nepodarilo uložiť. Skús to znova.")
  }
  redirect("/sk/checkout?step=review")
}

export async function submitTestOrder(_state: FormState): Promise<FormState> {
  if (!testCheckoutEnabled()) return invalid("Testovacia platba nie je dostupná.")
  let cart: Awaited<ReturnType<typeof checkoutCart>>
  try {
    cart = await checkoutCart()
    if (
      !cart?.items?.length ||
      !cart.shipping_methods?.length ||
      cart.shipping_address?.country_code !== "sk"
    ) {
      return invalid("Najprv skontroluj košík, adresu a dopravu.")
    }
    if (
      !cart.payment_collection?.payment_sessions?.some(
        (session) => session.provider_id === "pp_system_default",
      )
    ) {
      await initiatePaymentSession(cart, { provider_id: "pp_system_default" })
    }
  } catch {
    return invalid("Testovaciu platbu sa nepodarilo pripraviť. Skús to znova.")
  }
  const incomplete = await placeOrder(cart.id).catch((error: unknown) => {
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      String(error.digest).startsWith("NEXT_REDIRECT;")
    ) {
      throw error
    }
    return null
  })
  return invalid(incomplete ? "Skontroluj objednávku a skús to znova." : "Objednávku sa nepodarilo dokončiť.")
}
