"use client"

import { surface } from "./theme-layout"
import { ShirtApproval, type ShirtOption } from "./purchase-forms"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Chip from "@mui/material/Chip"
import CircularProgress from "@mui/material/CircularProgress"
import Container from "@mui/material/Container"
import Divider from "@mui/material/Divider"
import FormControlLabel from "@mui/material/FormControlLabel"
import Grid from "@mui/material/Grid"
import List from "@mui/material/List"
import ListItemButton from "@mui/material/ListItemButton"
import Slider from "@mui/material/Slider"
import Stack from "@mui/material/Stack"
import Switch from "@mui/material/Switch"
import ToggleButton from "@mui/material/ToggleButton"
import Tooltip from "@mui/material/Tooltip"
import Typography from "@mui/material/Typography"
import NextLink from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import motifs from "./motifs.json"
import { Article, Paragraph, SceneLink } from "./primitives"
import {
  initialDraft,
  motifLimit,
  persistDraft,
  products as productValues,
  restoreDesigns,
  restoreDraft,
  saveDesign,
  type Draft,
} from "./workshop-state"

const steps = [
  ["Produkt", "select-product"],
  ["Rozloženie", "select-layout"],
  ["Vzory", "select-patterns"],
  ["Editor", "editor"],
] as const

export type WorkshopScene = (typeof steps)[number][1] | "export"

const products = [
  {
    value: "tshirt",
    title: "Tričko",
    copy: "Klasika. Parádne tričko zo stopercentnej bavlny. Krásne a pohodlné.",
  },
  {
    value: "bag",
    title: "Taška",
    copy: "Fajnová plátená taška na nákupy, nech nenosíš tie patizóny v\u00a0igelitke.",
  },
  {
    value: "digital",
    title: "Digitálne",
    copy: "Nemôžeš to chytiť, ale pekné to je aj tak. Pozadie na tvoj smartfoun, laptop alebo len tak, obrázok.",
  },
] as const

const layouts = [
  {
    value: "grid",
    title: "Mriežka",
    copy: "Plocha vyplnená vzormi v oboch smeroch. Dole, hore, doprava aj doľava.",
  },
  { value: "lines", title: "Riadky", copy: "Vzory usporiadané do riadkov. Jeden riadok, druhý riadok..." },
  {
    value: "free",
    title: "Voľnééé",
    copy: "Chaos! Ale nie, to sú len rovnomerne hoc neštrukturovane rozhodené vzory.",
  },
] as const

const groups = [...new Set(motifs.map(({ region }) => region))]
const lastPreview = "ludotvor:last-preview"

function readPreview(): { image: string; id: string; product: Draft["product"] } {
  try {
    const value = JSON.parse(sessionStorage.getItem(lastPreview) ?? "null")
    if (
      value &&
      productValues.includes(value.product) &&
      typeof value.image === "string" &&
      value.image.startsWith("data:image/png;base64,")
    ) {
      return { image: value.image, id: typeof value.id === "string" ? value.id : "", product: value.product }
    }
  } catch {}
  return { image: "", id: "", product: restoreDraft().product }
}

function blobUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

function SceneTitle({ children }: { children: React.ReactNode }) {
  return (
    <Typography variant="h1" sx={surface.sceneTitle}>
      {children}
    </Typography>
  )
}

type IllustrationChoice = { value: string; title: string; copy: string }

function IllustrationChoices<T extends IllustrationChoice>({
  choices,
  pick,
}: {
  choices: readonly T[]
  pick: (item: T) => void
}) {
  return (
    <Grid container spacing={3}>
      {choices.map((item) => (
        <Grid key={item.value} size={{ xs: 6, sm: 4 }}>
          <Box component="article" sx={surface.centered}>
            <Button fullWidth color="inherit" onClick={() => pick(item)}>
              <Stack spacing={1.5} sx={surface.choiceStack}>
                <Box component="img" src={`/ludotvor/${item.value}.svg`} alt="" sx={surface.choiceImage} />
                <Typography variant="h2">{item.title}</Typography>
              </Stack>
            </Button>
            <Typography component="p">{item.copy}</Typography>
          </Box>
        </Grid>
      ))}
    </Grid>
  )
}

function MotifPicker({ draft, onChange }: { draft: Draft; onChange: (motifs: string[]) => void }) {
  const remaining = motifLimit(draft.layout) - draft.motifs.length
  return (
    <>
      <Paragraph>
        {remaining === 0 ? (
          "Maximálny počet vzorov označený."
        ) : remaining === 1 ? (
          <>
            Môžeš si <strong>vybrať</strong>{" "}
            <Chip component="span" size="small" color="primary" label={remaining} /> posledný vzor.
          </>
        ) : (
          <>
            Môžeš si <strong>vybrať</strong> ešte{" "}
            <Chip component="span" size="small" color="primary" label={remaining} /> vzorov.
          </>
        )}
      </Paragraph>
      <Stack spacing={3}>
        {groups.map((region) => (
          <Box component="section" key={region}>
            <Typography variant="h2" sx={surface.regionHeading}>
              {region}
            </Typography>
            <Stack direction="row" useFlexGap spacing={1} sx={surface.motifs}>
              {motifs
                .filter((item) => item.region === region)
                .map(({ id }, index) => {
                  const selected = draft.motifs.includes(id)
                  return (
                    <ToggleButton
                      key={id}
                      value={id}
                      selected={selected}
                      aria-label={`${region} – vzor ${index + 1}`}
                      disabled={!selected && !remaining}
                      onChange={() =>
                        onChange(
                          selected ? draft.motifs.filter((item) => item !== id) : [...draft.motifs, id],
                        )
                      }
                    >
                      <Box
                        component="img"
                        src={`/ludotvor/motifs/${id}.png`}
                        alt=""
                        sx={surface.motifImage}
                      />
                    </ToggleButton>
                  )
                })}
            </Stack>
          </Box>
        ))}
      </Stack>
    </>
  )
}

function NumberControl({
  label,
  labelValue,
  value,
  min,
  max,
  update,
}: {
  label: string
  labelValue?: string | number
  value: number
  min: number
  max: number
  update: (value: number) => void
}) {
  return (
    <Box>
      <Typography>
        {label}{" "}
        {labelValue !== undefined && (
          <Chip component="span" size="small" color="primary" label={labelValue} />
        )}
      </Typography>
      <Slider
        aria-label={label}
        min={min}
        max={max}
        valueLabelDisplay="auto"
        defaultValue={value}
        onChangeCommitted={(_, next) => update(Number(next))}
      />
    </Box>
  )
}

function Editor({ draft, update }: { draft: Draft; update: (changes: Partial<Draft>) => void }) {
  const router = useRouter()
  const [generation, setGeneration] = useState(0)
  const [preview, setPreview] = useState("")
  const [previewId, setPreviewId] = useState("")
  const [submitting, setSubmitting] = useState(true)
  const [message, setMessage] = useState<"saved" | "render-error" | "save-error" | null>(null)

  useEffect(() => {
    if (!draft.motifs.length) return
    const controller = new AbortController()
    setSubmitting(true)
    setPreview("")
    setPreviewId("")
    setMessage(null)
    if (!generation) {
      const savedId = new URLSearchParams(location.search).get("saved")
      const saved = savedId && restoreDesigns().find((item) => item.id === savedId)
      if (saved && JSON.stringify(saved.draft) === JSON.stringify(draft)) {
        setPreview(saved.preview)
        setPreviewId(saved.previewId ?? "")
        setSubmitting(false)
        return
      }
    }
    fetch("/api/ludotvor/preview", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(draft),
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw Error("render failed")
        return {
          image: await blobUrl(await response.blob()),
          id: response.headers.get("x-ludotvor-preview") ?? "",
        }
      })
      .then(({ image, id }) => {
        if (!controller.signal.aborted) {
          setPreview(image)
          setPreviewId(id)
          setSubmitting(false)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setSubmitting(false)
          setMessage("render-error")
        }
      })
    return () => controller.abort()
  }, [draft, generation])

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement
      if (target.closest("input, textarea, select, button, a, [contenteditable], [role=slider]")) return
      if (event.key === " " || event.key.toLowerCase() === "g") {
        event.preventDefault()
        setGeneration((current) => current + 1)
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [])

  if (!draft.motifs.length) {
    return (
      <Button component={NextLink} href="/sk/select-patterns" variant="contained">
        Vzory
      </Button>
    )
  }
  const controls =
    draft.layout === "grid" ? (
      <>
        <NumberControl
          label="Počet blokov:"
          labelValue={`${draft.blocks}x${draft.blocks}`}
          value={draft.blocks}
          min={1}
          max={10}
          update={(blocks) => update({ blocks })}
        />
        <NumberControl
          label="Medzery medzi blokmi"
          value={draft.margin}
          min={0}
          max={9}
          update={(margin) => update({ margin })}
        />
      </>
    ) : draft.layout === "lines" ? (
      <NumberControl
        label="Počet riadkov:"
        labelValue={draft.lines}
        value={draft.lines}
        min={1}
        max={10}
        update={(lines) => update({ lines })}
      />
    ) : (
      <>
        <NumberControl
          label="Počet vzorov:"
          labelValue={draft.count}
          value={draft.count}
          min={1}
          max={12}
          update={(count) => update({ count })}
        />
        <NumberControl
          label="Veľkosť vzoru:"
          value={draft.size}
          min={100}
          max={200}
          update={(size) => update({ size })}
        />
      </>
    )

  return (
    <>
      {preview && draft.product === "tshirt" && !previewId && (
        <Alert severity="info">Ak si chceš tričko objednať, najprv vygeneruj nový vzor.</Alert>
      )}
      {message === "saved" && (
        <Alert severity="success" onClose={() => setMessage(null)}>
          <strong>Úspešne uložené.</strong> Ak sa pozrieš do svojho{" "}
          <SceneLink to="/dashboard">profilu</SceneLink>, nájdeš to tam. Tak to je fantastické.
        </Alert>
      )}
      {message === "render-error" && (
        <Alert severity="error" onClose={() => setMessage(null)}>
          Vzor sa nepodarilo spracovať. Skús ho vygenerovať znovu.
        </Alert>
      )}
      {message === "save-error" && (
        <Alert severity="error" onClose={() => setMessage(null)}>
          Vzor sa nepodarilo uložiť do tohto prehliadača.
        </Alert>
      )}
      <Grid container spacing={4} sx={surface.editorColumns}>
        <Grid size={{ xs: 12, md: 8 }} aria-busy={submitting}>
          <Stack sx={surface.previewArea}>
            {preview ? (
              <Box component="img" src={preview} alt="Vygenerovaný vzor" sx={surface.preview} />
            ) : (
              submitting && <CircularProgress aria-label="Generuje sa vzor" />
            )}
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Stack spacing={2} sx={surface.editorControls}>
            {controls}
            <FormControlLabel
              label="Čiernobiele"
              control={
                <Switch checked={draft.monochrome} onChange={(_, monochrome) => update({ monochrome })} />
              }
            />
            <FormControlLabel
              label="Náhodné otočky"
              control={<Switch checked={draft.rotate} onChange={(_, rotate) => update({ rotate })} />}
            />
            <Tooltip
              title={
                <>
                  Výtvor sa po kliknutí <strong>automaticky uloží</strong> do profilu. Môžeš si ho neskôr
                  znovu objednať alebo upraviť.
                </>
              }
            >
              <Button
                variant="outlined"
                color="inherit"
                disabled={!preview || submitting}
                onClick={() => {
                  try {
                    saveDesign(draft, preview, previewId)
                    setMessage("saved")
                  } catch {
                    setMessage("save-error")
                  }
                }}
              >
                Uložiť
              </Button>
            </Tooltip>
            <Tooltip
              title={
                <>
                  <strong>Vygeneruje nový vzor.</strong> Namiesto klikania môžeš stlačiť <em>medzerník</em>{" "}
                  alebo písmeno <em>g</em>.
                </>
              }
            >
              <Button
                variant="contained"
                onClick={() => {
                  setMessage(null)
                  setGeneration((current) => current + 1)
                }}
              >
                Generuj nový vzor
              </Button>
            </Tooltip>
            <Divider />
            <Button
              color="success"
              variant="contained"
              disabled={!preview || submitting || (draft.product === "tshirt" && !previewId)}
              onClick={() => {
                sessionStorage.setItem(
                  lastPreview,
                  JSON.stringify({ image: preview, id: previewId, product: draft.product }),
                )
                router.push("/sk/export")
              }}
            >
              {draft.product === "tshirt" ? "Chcem si to kúpiť" : "Hotovo!"}
            </Button>
            <Typography variant="body2">
              Máte nápad na niečo iné? <SceneLink to="/contact">Napíšte nám.</SceneLink> Spravíme Vám niečo na
              mieru. <em>Vzor aj softvér.</em>
            </Typography>
          </Stack>
        </Grid>
      </Grid>
    </>
  )
}

function ExportPreview({ options }: { options: ShirtOption[] }) {
  const [preview, setPreview] = useState<ReturnType<typeof readPreview> | null>(null)
  useEffect(() => setPreview(readPreview()), [])
  if (!preview)
    return (
      <Article title="Svoj výtvor si veru môžeš aj kúpiť.">
        <SceneLink to="/editor">Editor</SceneLink>
      </Article>
    )
  if (preview.product === "tshirt") {
    return (
      <Article title="Svoj výtvor si veru môžeš aj kúpiť.">
        <Paragraph>
          Je to hotové! Ak sa ti výsledok páči, pokojne si ho môžeš aj objednať. Stačí zadať veľkosť a počet
          kusov.
        </Paragraph>
        {preview.image && (
          <Box sx={surface.exportPreview}>
            <Box component="img" src={preview.image} alt="Vygenerovaný vzor" sx={surface.exportImage} />
          </Box>
        )}
        {preview.id && options.length ? (
          <ShirtApproval options={options} preview={preview.id} />
        ) : (
          <SceneLink to="/editor">Editor</SceneLink>
        )}
      </Article>
    )
  }
  return (
    <Article title="Hotovo!">
      {preview.image && (
        <Box sx={surface.exportPreview}>
          <Box component="img" src={preview.image} alt="Vygenerovaný vzor" sx={surface.exportImage} />
        </Box>
      )}
      <Alert severity="info">Taška a digitálny obrázok sú zatiaľ len na tvorenie.</Alert>
      <Box sx={surface.exportPreview}>
        <Button href="/sk" variant="outlined" color="inherit">
          Domov
        </Button>
      </Box>
    </Article>
  )
}

export function Workshop({ scene, options = [] }: { scene: WorkshopScene; options?: ShirtOption[] }) {
  const [draft, setDraft] = useState(initialDraft)
  const [ready, setReady] = useState(false)
  const router = useRouter()
  useEffect(() => {
    const savedId = new URLSearchParams(location.search).get("saved")
    const saved = savedId && restoreDesigns().find((design) => design.id === savedId)
    setDraft(saved ? saved.draft : restoreDraft())
    setReady(true)
  }, [scene])

  function update(changes: Partial<Draft>) {
    const next = { ...draft, ...changes }
    persistDraft(next)
    setDraft(next)
  }

  if (scene === "export") return <ExportPreview options={options} />

  return (
    <Container maxWidth={false} component="section">
      <Grid container spacing={{ xs: 2, sm: 4 }}>
        <Grid size={{ xs: 12, sm: 2 }}>
          <List component="nav" aria-label="Tvoriť">
            {steps.map(([title, slug]) => (
              <ListItemButton
                key={slug}
                component={NextLink}
                href={`/sk/${slug}`}
                selected={slug === scene}
                aria-current={slug === scene ? "step" : undefined}
              >
                <Typography sx={surface.stepLabel}>{title}</Typography>
              </ListItemButton>
            ))}
          </List>
        </Grid>
        <Grid size={{ xs: 12, sm: 10 }} sx={surface.stepContent}>
          <Box sx={scene === "editor" ? surface.editorArea : surface.selectionArea}>
            {scene === "select-product" && (
              <>
                <SceneTitle>Pekné vzory sú na&nbsp;to, aby sa používali.</SceneTitle>
                <Paragraph>
                  A pekné veci sú na to, aby sa nosili. Vyber si kam chceš svoj budúci vzor umiestniť. Nemôže
                  predsa zostať len tak na internetoch. To by bola večná škoda.
                </Paragraph>
                <IllustrationChoices
                  choices={products}
                  pick={(item) => {
                    update({ product: item.value })
                    router.push("/sk/select-layout")
                  }}
                />
              </>
            )}
            {scene === "select-layout" && (
              <>
                <SceneTitle>Riadok sem, mriežka tam, vzhľad skladám.</SceneTitle>
                <Paragraph>
                  Vyber si rozloženie prvkov na produkte, ktorý si si vybral. Že by to všetko také voľajaké
                  dobre poukladané bolo. A hlavne peknô! Inak, všetko sa to dá zmeniť aj neskôr, takže žiadne
                  strachy.
                </Paragraph>
                <IllustrationChoices
                  choices={layouts}
                  pick={(item) => {
                    update({ layout: item.value, motifs: draft.motifs.slice(0, motifLimit(item.value)) })
                    router.push("/sk/select-patterns")
                  }}
                />
              </>
            )}
            {scene === "select-patterns" && (
              <>
                <SceneTitle>Čo dolina, to iná výšivka.</SceneTitle>
                <Paragraph>
                  Veliké preveliké bohatstvo sa ukrýva v neprebernom množstve ľudových vzorov. Vyber si, ktoré
                  sa hodia práve teraz, práve tebe. Budú pribúdať! Preto ak chceš pridať aj prvky svojho
                  obľúbeného vzoru a nie sú tu, <SceneLink to="/contact">napíš nám</SceneLink>. Doplníme.
                </Paragraph>
                <MotifPicker draft={draft} onChange={(motifs) => update({ motifs })} />
                <Stack direction="row" spacing={1} useFlexGap sx={surface.motifActions}>
                  <Button
                    color="inherit"
                    variant="outlined"
                    disabled={Boolean(draft.motifs.length)}
                    onClick={() => router.push("/sk/editor")}
                  >
                    Preskočiť
                  </Button>
                  <Button
                    variant="contained"
                    disabled={!draft.motifs.length}
                    onClick={() => router.push("/sk/editor")}
                  >
                    Vybral som. Ľudo, tvor!
                  </Button>
                </Stack>
              </>
            )}
            {scene === "editor" && ready && <Editor draft={draft} update={update} />}
          </Box>
        </Grid>
      </Grid>
    </Container>
  )
}
