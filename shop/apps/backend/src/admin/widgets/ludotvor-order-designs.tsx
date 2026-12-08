import { defineWidgetConfig } from "@medusajs/admin-sdk"
import type { AdminOrder, DetailWidgetProps } from "@medusajs/framework/types"
import { Container, Heading, Text } from "@medusajs/ui"
import { useEffect, useState } from "react"

type OrderDesign = {
  id: string
  lineId: string
  title: string
  variant: string
  quantity: number
  mockup: string
  artworkSha256: string
}

const LudotvorOrderDesigns = ({ data }: DetailWidgetProps<AdminOrder>) => {
  const [designs, setDesigns] = useState<OrderDesign[]>([])
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    setDesigns([])
    setFailed(false)
    fetch(`/admin/ludotvor/orders/${data.id}`, { credentials: "include", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Order artwork is unavailable")
        return response.json() as Promise<{ designs: OrderDesign[] }>
      })
      .then(({ designs }) => setDesigns(designs))
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true)
      })
    return () => controller.abort()
  }, [data.id])

  if (!failed && !designs.length) return null
  return (
    <Container>
      <Heading level="h2">Ľudotvor designs</Heading>
      {failed && <Text>Order artwork is unavailable.</Text>}
      {designs.map((design) => (
        <section key={design.lineId} className="flex items-start gap-4 py-4">
          <img width={100} src={`data:image/png;base64,${design.mockup}`} alt={design.title} />
          <div className="min-w-0">
            <Text weight="plus">
              {design.title} · {design.variant} × {design.quantity}
            </Text>
            <Text size="small" className="break-all">
              {design.id}
            </Text>
            <Text size="small" className="break-all">
              SHA-256 {design.artworkSha256}
            </Text>
          </div>
        </section>
      ))}
    </Container>
  )
}

export const config = defineWidgetConfig({ zone: "order.details.after" })
export default LudotvorOrderDesigns
