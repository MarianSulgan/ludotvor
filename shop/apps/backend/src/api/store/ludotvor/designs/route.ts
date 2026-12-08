import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"
import type { ICartModuleService, ILockingModule } from "@medusajs/framework/types"
import { z } from "@medusajs/framework/zod"
import { addToCartWorkflow } from "@medusajs/medusa/core-flows"
import {
  designs,
  designVariants,
  digest,
  printableVariant,
  requireStorefront,
} from "../../../../lib/ludotvor-designs"

const schema = z.object({
  owner: z.uuid(),
  preview_id: z.string().startsWith("ldpreview_").max(100),
  cart_id: z.string().startsWith("cart_").max(100),
  variant_id: z.string().startsWith("variant_").max(100),
  quantity: z.number().int().min(1).max(19),
})

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  requireStorefront(req)
  const data = schema.safeParse(req.body)
  if (!data.success) return res.status(400).json({ message: "Invalid design approval" })
  const { owner, preview_id, cart_id, variant_id, quantity } = data.data
  const service = designs(req.scope)
  const [preview] = await service.listDesignPreviews({ id: preview_id, owner }, { select: ["id"] })
  if (!preview) return res.status(404).json({ message: "Preview not available to this session" })
  const [variant] = await designVariants(req.scope, [variant_id])
  if (!variant || !printableVariant(variant.sku))
    return res.status(400).json({ message: "Variant unavailable for this preview" })

  const revisionId = "ldrev_" + digest(`${preview_id}:${cart_id}:${variant_id}`)
  const locking = req.scope.resolve<ILockingModule>(Modules.LOCKING)
  await locking.execute(`ludotvor:approval:${cart_id}`, async () => {
    const cart = await req.scope
      .resolve<ICartModuleService>(Modules.CART)
      .retrieveCart(cart_id, { relations: ["items"] })
    if (cart.items?.some((item) => item.metadata?.designRevisionId === revisionId)) return
    const [existing] = await service.listDesignRevisions({ id: revisionId }, { select: ["id"] })
    if (!existing) await service.createDesignRevisions({ id: revisionId, preview_id, cart_id, variant_id })
    await addToCartWorkflow(req.scope).run({
      input: { cart_id, items: [{ variant_id, quantity, metadata: { designRevisionId: revisionId } }] },
    })
  })
  res.status(201).json({ designRevisionId: revisionId })
}
