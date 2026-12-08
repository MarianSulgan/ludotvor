import "server-only"
import { readFile } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"
import type { Draft } from "../workshop-state"
import Randomizer from "./randomizer"
import grammar from "./shape-grammar"

const motifDirectory = path.resolve(process.cwd(), "../../../public/svg")
const assetDirectory = path.resolve(process.cwd(), "public/ludotvor")
const svgSide = 200
type Placement = { motif: number; x: number; y: number; scale: number }

function compose(draft: Draft) {
  const shapes: Placement[] = []
  const motifCount = draft.motifs.length
  if (draft.layout === "lines") {
    const offset = Math.floor(Math.random() * 4)
    for (let row = 0; row < draft.lines; row++) {
      const start = Math.random() > 0.5 ? "A" : "B"
      const rules = row % 2 ? grammar.generateRules(2) : [{ left: start, right: start + start }]
      const sequence = grammar.generateString(rules, 8, start, 1, 1)
      grammar.stringToIndexes(sequence).forEach((motif: number, column: number) => {
        shapes.push({
          motif: (motif + offset + row) % motifCount,
          x: column * svgSide,
          y: row * 400,
          scale: 1,
        })
      })
    }
    return { shapes, width: 1600, height: draft.lines * 400 - 200 }
  }
  if (draft.layout === "free") {
    const width = 800
    const height = draft.product === "bag" ? 800 : 1500
    const scale = draft.size / svgSide
    const positions = Randomizer.generateNonoverlappingArray(
      width - scale * 100,
      height - scale * 100,
      draft.size,
      30,
    )
    for (let index = 0; index < draft.count; index++) {
      const position = Randomizer.getNextPosition(positions)
      if (!position) break
      shapes.push({ motif: index % motifCount, x: position.x, y: position.y, scale })
    }
    return { shapes, width, height }
  }
  const width = 800
  const gap = draft.margin * 10
  const scale = width / (draft.blocks * svgSide + (draft.blocks - 1) * gap)
  const sequence = grammar.generateString(grammar.generateRules(motifCount), draft.blocks ** 2, "A", 0, 0)
  grammar
    .stringToIndexes(sequence)
    .slice(0, draft.blocks ** 2)
    .forEach((motif: number, index: number) => {
      shapes.push({
        motif,
        x: (index % draft.blocks) * (svgSide + gap) * scale,
        y: Math.floor(index / draft.blocks) * (svgSide + gap) * scale,
        scale,
      })
    })
  return { shapes, width, height: width }
}

export async function renderPreview(draft: Draft) {
  const { shapes, width, height } = compose(draft)
  const assets = await Promise.all(
    draft.motifs.map((id) => readFile(path.join(motifDirectory, id + ".svg"), "utf8")),
  )
  const placements = shapes.map(({ motif, x, y, scale }) => {
    const source = assets[motif]?.match(/<svg\b[\s\S]*?<\/svg>/i)?.[0]
    if (!source) return ""
    const angle = draft.rotate ? Math.floor(Math.random() * 360) : 0
    return `<g transform="translate(${x} ${y}) scale(${scale}) rotate(${angle} 100 100)">${source}</g>`
  })
  const padding = 60
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="-${padding} -${padding} ${width + 2 * padding} ${height + 2 * padding}">${placements.join("")}</svg>`,
  )
  const artwork = sharp(svg)
  if (draft.monochrome) artwork.grayscale()
  if (draft.product === "digital") {
    const mockup = await artwork.resize({ width: 540, height: 640, fit: "inside" }).png().toBuffer()
    return { mockup }
  }
  const shirt = draft.product === "tshirt"
  const mockupWidth = shirt ? 475 : 310
  const { data: overprint, info } = await artwork
    .clone()
    .resize({
      width: shirt ? 205 : 225,
      height: shirt ? 265 : 235,
      fit: "inside",
    })
    .png()
    .toBuffer({ resolveWithObject: true })
  const mockup = await sharp(path.join(assetDirectory, shirt ? "tshirt.png" : "bag.png"))
    .resize({ width: mockupWidth })
    .composite([
      {
        input: overprint,
        left: Math.round((mockupWidth - info.width) / 2) + (shirt ? 7 : 0),
        top: shirt ? 178 : 333,
      },
    ])
    .png()
    .toBuffer()
  if (!shirt) return { mockup }
  const png = await artwork.resize({ width: 1200, height: 1600, fit: "inside" }).png().toBuffer()
  return { mockup, artwork: png }
}
