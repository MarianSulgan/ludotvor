import type { MedusaContainer } from "@medusajs/framework/types"
import { MedusaError } from "@medusajs/framework/utils"
import { addToCartWorkflow, completeCartWorkflow } from "@medusajs/medusa/core-flows"
import { designs, designVariants, printableVariant } from "../../lib/ludotvor-designs"

type Line = { variant_id?: string | null; metadata?: Record<string, unknown> | null }

async function validateDesigns(container: MedusaContainer, cartId: string, lines: Line[]) {
  const ids = [...new Set(lines.flatMap((line) => (line.variant_id ? [line.variant_id] : [])))]
  const variants = new Map((await designVariants(container, ids)).map((variant) => [variant.id, variant]))
  const idsByLine = lines.flatMap(({ metadata }) =>
    typeof metadata?.designRevisionId === "string" ? [metadata.designRevisionId] : [],
  )
  const revisions = idsByLine.length
    ? await designs(container).listDesignRevisions({ id: idsByLine, cart_id: cartId })
    : []
  const revisionsById = new Map(revisions.map((revision) => [revision.id, revision]))

  for (const line of lines) {
    const variant = line.variant_id ? variants.get(line.variant_id) : undefined
    const reference = line.metadata?.designRevisionId
    if (!variant && reference === undefined) continue
    const revision = typeof reference === "string" ? revisionsById.get(reference) : undefined
    if (!variant || !printableVariant(variant.sku) || !revision || revision.variant_id !== line.variant_id) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "An approved design matching this shirt is required",
      )
    }
  }
}

addToCartWorkflow.hooks.validate(async ({ input }, { container }) => {
  await validateDesigns(container, input.cart_id, input.items)
})

completeCartWorkflow.hooks.validate(async ({ input, cart }, { container }) => {
  await validateDesigns(container, input.id, cart.items ?? [])
})
