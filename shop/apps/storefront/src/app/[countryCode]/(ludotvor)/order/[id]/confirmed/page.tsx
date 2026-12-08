import { notFound } from "next/navigation"
import Stack from "@mui/material/Stack"
import { retrieveOrder } from "@lib/data/orders"
import { Article, Paragraph, SceneLink } from "@/ludotvor/primitives"
import { PurchaseSummary } from "@/ludotvor/purchase-summary"

export default async function ConfirmedOrder({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const order = await retrieveOrder(id).catch(() => null)
  if (!order) notFound()
  return (
    <Article title="Objednanô!">
      <Stack spacing={2}>
        <Paragraph>Objednávka č. {order.display_id}</Paragraph>
        <PurchaseSummary lines={order.items ?? []} />
        <SceneLink to="/select-product">Tvoriť</SceneLink>
      </Stack>
    </Article>
  )
}
