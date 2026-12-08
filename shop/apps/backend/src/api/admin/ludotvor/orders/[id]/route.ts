import type { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { designs } from "../../../../../lib/ludotvor-designs"

export async function GET(req: AuthenticatedMedusaRequest, res: MedusaResponse) {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const {
    data: [order],
  } = await query.graph({
    entity: "order",
    fields: [
      "id",
      "items.id",
      "items.title",
      "items.variant_id",
      "items.variant_title",
      "items.quantity",
      "items.metadata",
      "items.line_item_metadata",
    ],
    filters: { id: req.params.id },
  })
  if (!order) return res.sendStatus(404)
  const lines = (order.items ?? []).flatMap((line) => {
    const id = line?.line_item_metadata?.designRevisionId ?? line?.metadata?.designRevisionId
    return line && typeof id === "string" ? [{ line, id }] : []
  })
  const service = designs(req.scope)
  const revisions = await Promise.all(
    lines.map(async ({ line, id }) => {
      const [revision] = await service.listDesignRevisions({ id, variant_id: line.variant_id || undefined })
      if (!revision) return null
      const [preview] = await service.listDesignPreviews(
        { id: revision.preview_id },
        { select: ["mockup", "artwork_sha256"] },
      )
      if (!preview) return null
      return {
        id,
        lineId: line.id,
        title: line.title,
        variant: line.variant_title,
        quantity: line.quantity,
        mockup: preview.mockup,
        artworkSha256: preview.artwork_sha256,
      }
    }),
  )
  res.setHeader("Cache-Control", "private, no-store")
  res.json({ designs: revisions.filter(Boolean) })
}
