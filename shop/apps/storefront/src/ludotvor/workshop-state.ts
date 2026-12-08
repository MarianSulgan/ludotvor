import motifs from "./motifs.json"

export const products = ["tshirt", "bag", "digital"] as const
export const layouts = ["grid", "lines", "free"] as const
export type Product = (typeof products)[number]
export type Layout = (typeof layouts)[number]

export type Draft = {
  product: Product
  layout: Layout
  motifs: string[]
  blocks: number
  margin: number
  lines: number
  count: number
  size: number
  monochrome: boolean
  rotate: boolean
}

export type SavedDesign = { id: string; draft: Draft; preview: string; previewId?: string }

export const initialDraft: Draft = {
  product: "tshirt",
  layout: "grid",
  motifs: [],
  blocks: 4,
  margin: 8,
  lines: 5,
  count: 5,
  size: 150,
  monochrome: false,
  rotate: false,
}

export const motifLimit = (layout: Layout) => (layout === "lines" ? 10 : 5)
const motifIds = new Set(motifs.map(({ id }) => id))
const inRange = (value: unknown, min: number, max: number): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= min && value <= max

export function isDraft(value: unknown): value is Draft {
  if (!value || typeof value !== "object") return false
  const draft = value as Draft
  return (
    products.includes(draft.product) &&
    layouts.includes(draft.layout) &&
    Array.isArray(draft.motifs) &&
    draft.motifs.length <= motifLimit(draft.layout) &&
    draft.motifs.every((id) => motifIds.has(id)) &&
    new Set(draft.motifs).size === draft.motifs.length &&
    inRange(draft.blocks, 1, 10) &&
    inRange(draft.margin, 0, 9) &&
    inRange(draft.lines, 1, 10) &&
    inRange(draft.count, 1, 12) &&
    inRange(draft.size, 100, 200) &&
    typeof draft.monochrome === "boolean" &&
    typeof draft.rotate === "boolean"
  )
}

const draftKey = "ludotvor:workshop"
const designsKey = "ludotvor:designs"

function stored(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null")
  } catch {
    return null
  }
}

export function restoreDraft() {
  const draft = stored(draftKey)
  return isDraft(draft) ? draft : initialDraft
}

export function persistDraft(draft: Draft) {
  localStorage.setItem(draftKey, JSON.stringify(draft))
}

export function restoreDesigns(): SavedDesign[] {
  const designs = stored(designsKey)
  return Array.isArray(designs)
    ? designs.filter(
        (design) =>
          design &&
          typeof design.id === "string" &&
          isDraft(design.draft) &&
          typeof design.preview === "string" &&
          design.preview.startsWith("data:image/png;base64,"),
      )
    : []
}

export function saveDesign(draft: Draft, preview: string, previewId?: string) {
  const design = { id: crypto.randomUUID(), draft, preview, previewId }
  localStorage.setItem(designsKey, JSON.stringify([design, ...restoreDesigns()].slice(0, 8)))
}
