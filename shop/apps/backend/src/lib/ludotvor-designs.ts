import { createHash, timingSafeEqual } from "node:crypto"
import type { MedusaContainer } from "@medusajs/framework/types"
import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import type { MedusaRequest } from "@medusajs/framework/http"
import { LUDOTVOR_DESIGNS } from "../modules/ludotvor-designs"
import type LudotvorDesignService from "../modules/ludotvor-designs/service"

const shirtHandle = "ludotvor-tricko"
export const digest = (value: string | Buffer) => createHash("sha256").update(value).digest("hex")

export function designs(container: MedusaContainer) {
  return container.resolve<LudotvorDesignService>(LUDOTVOR_DESIGNS)
}

export function requireStorefront(req: MedusaRequest) {
  const expected = process.env.LUDOTVOR_INTERNAL_KEY
  const provided = req.get("x-ludotvor-key")
  if (
    !expected ||
    !provided ||
    !timingSafeEqual(Buffer.from(digest(expected)), Buffer.from(digest(provided)))
  ) {
    throw new MedusaError(MedusaError.Types.UNAUTHORIZED, "Invalid storefront credentials")
  }
}

export async function designVariants(container: MedusaContainer, variantIds: string[]) {
  if (!variantIds.length) return []
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const { data } = await query.graph({
    entity: "variant",
    fields: ["id", "sku", "product.handle"],
    filters: { id: variantIds },
  })
  return data.filter((variant) => variant.product?.handle === shirtHandle)
}

export function printableVariant(sku: string | null | undefined) {
  return /^LUDO-TEE-(S|M|L|XL)-WHITE$/.test(sku ?? "")
}

export function sendMockup(res: import("@medusajs/framework/http").MedusaResponse, base64: string) {
  res.setHeader("Content-Type", "image/png")
  res.setHeader("Cache-Control", "private, no-store")
  res.send(Buffer.from(base64, "base64"))
}
