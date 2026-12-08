import { isDraft } from "@/ludotvor/workshop-state"
import { renderPreview } from "@/ludotvor/server/render-preview"

export const runtime = "nodejs"

export async function POST(request: Request) {
  const payload = await request.text()
  if (payload.length > 2048) return new Response(null, { status: 413 })
  let draft: unknown
  try {
    draft = JSON.parse(payload)
  } catch {
    return new Response(null, { status: 400 })
  }
  if (!isDraft(draft) || !draft.motifs.length) return new Response(null, { status: 400 })

  const png = await renderPreview(draft)
  return new Response(new Uint8Array(png), {
    headers: { "content-type": "image/png", "cache-control": "private, no-store" },
  })
}
