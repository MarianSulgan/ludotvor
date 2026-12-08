import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { z } from "@medusajs/framework/zod"
import { designs, digest, requireStorefront } from "../../../../lib/ludotvor-designs"

const png = z
  .string()
  .max(1_500_000)
  .regex(/^iVBORw0KGgo[A-Za-z0-9+/=]+$/)
const input = z.object({ owner: z.uuid(), mockup: png, artwork: png })

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  requireStorefront(req)
  const data = input.safeParse(req.body)
  if (!data.success) return res.status(400).json({ message: "Invalid preview" })
  const preview = await designs(req.scope).createDesignPreviews({
    ...data.data,
    artwork_sha256: digest(Buffer.from(data.data.artwork, "base64")),
  })
  res.status(201).json({ id: preview.id })
}
