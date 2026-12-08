import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { designs, requireStorefront, sendMockup } from "../../../../../lib/ludotvor-designs"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  requireStorefront(req)
  const owner = req.get("x-ludotvor-owner")
  if (!owner) return res.sendStatus(404)
  const service = designs(req.scope)
  const [revision] = await service.listDesignRevisions({ id: req.params.id })
  if (!revision) return res.sendStatus(404)
  const [preview] = await service.listDesignPreviews(
    { id: revision.preview_id, owner },
    { select: ["mockup"] },
  )
  if (!preview) return res.sendStatus(404)
  sendMockup(res, preview.mockup)
}
