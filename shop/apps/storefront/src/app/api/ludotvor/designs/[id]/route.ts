import { designBackend, designOwner } from "@/ludotvor/server/designs"

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const owner = await designOwner()
  if (!owner || !/^ldrev_[a-f0-9]{64}$/.test(id)) return new Response(null, { status: 404 })
  const asset = await designBackend(`designs/${id}`, { headers: { "x-ludotvor-owner": owner } })
  if (!asset.ok) return new Response(null, { status: asset.status })
  return new Response(asset.body, {
    headers: { "content-type": "image/png", "cache-control": "private, no-store" },
  })
}
