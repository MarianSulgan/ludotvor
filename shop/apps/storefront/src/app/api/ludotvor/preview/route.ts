import { isDraft } from "@/ludotvor/workshop-state"
import { renderPreview } from "@/ludotvor/server/render-preview"
import { designBackend, designOwner } from "@/ludotvor/server/designs"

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

  const { mockup, artwork } = await renderPreview(draft)
  const headers = new Headers({ "content-type": "image/png", "cache-control": "private, no-store" })
  if (artwork) {
    const owner = await designOwner(true)
    const result = await designBackend("previews", {
      method: "POST",
      body: JSON.stringify({ owner, mockup: mockup.toString("base64"), artwork: artwork.toString("base64") }),
    })
    if (!result.ok) return new Response(null, { status: 502 })
    const { id } = (await result.json()) as { id: string }
    headers.set("x-ludotvor-preview", id)
  }
  return new Response(new Uint8Array(mockup), { headers })
}
