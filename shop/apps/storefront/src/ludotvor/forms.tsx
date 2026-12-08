"use client"

import { surface } from "./theme-layout"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Stack from "@mui/material/Stack"
import Tab from "@mui/material/Tab"
import Tabs from "@mui/material/Tabs"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Article, Paragraph, SceneLink } from "./primitives"
import { restoreDesigns, type SavedDesign } from "./workshop-state"

const fields = [
  { label: "Ctené meno, prosím", placeholder: "Meno a možno aj priezvisko", type: "text", required: true },
  { label: "Adresa elektronickej pošty", placeholder: "Šak e-mail", type: "email", required: true },
  { label: "Číslo topánky. Teda, stačí aj telefónne.", placeholder: "Telefón", type: "tel", required: false },
  {
    label: "Správa. Akože, o čo ide a tak.",
    placeholder: "Sem napíš svoje myšlienky, prosím.",
    type: "text",
    required: true,
  },
]

export function Contact() {
  const [step, setStep] = useState(0)
  const [values, setValues] = useState(["", "", "", ""])
  const [reviewed, setReviewed] = useState(false)
  const field = fields[step]
  return (
    <Article title="Kontakt">
      <Paragraph>
        Máš nápad? Chceš, aby sme pridali nový vzor? Nebodaj sa nejaká chyba objavila? Neokúňaj sa a ozvi sa.
        Spravíme, vymyslíme a určite odpíšeme!
      </Paragraph>
      <Stack
        component="form"
        spacing={2}
        sx={surface.form}
        onSubmit={(event) => {
          event.preventDefault()
          if (step === fields.length - 1) setReviewed(true)
          else setStep(step + 1)
        }}
      >
        <Typography align="right" variant="body2">
          {step + 1}/{fields.length}
        </Typography>
        <TextField
          key={field.label}
          {...field}
          value={values[step]}
          multiline={step === 3}
          minRows={step === 3 ? 5 : undefined}
          onChange={(event) =>
            setValues(values.map((value, index) => (index === step ? event.target.value : value)))
          }
        />
        {reviewed && <Alert severity="info">Kontaktný formulár v náhľade správu neodosiela.</Alert>}
        <Stack direction="row" spacing={1} sx={surface.formActions}>
          <Button
            variant="outlined"
            color="inherit"
            disabled={step === 0}
            onClick={() => {
              setReviewed(false)
              setStep(step - 1)
            }}
          >
            Späť
          </Button>
          <Button type="submit" variant="contained" disabled={field.required && !values[step].trim()}>
            {step === fields.length - 1 ? "Odoslať" : "Ďalej"}
          </Button>
        </Stack>
      </Stack>
    </Article>
  )
}

export function Login() {
  const router = useRouter()
  const [failed, setFailed] = useState(false)
  return (
    <Article title="Prihlásiť. Seba sa.">
      <Paragraph>
        Prihlás sa cez svoj účet. Po prihlásení sa tvoje výtvory samé ukladajú do profilu a máš ich vždy po
        ruke. To dá rozum.
      </Paragraph>
      <Paragraph>
        <em>
          Pre testovacie účely sa používa meno <strong>duro.mrkvicka</strong> a heslo <strong>janosik</strong>
          . Podobnosť s reálnymi osobami je vskutku náhodná. Vďaka za pochopenie.
        </em>
      </Paragraph>
      <Stack
        component="form"
        spacing={2}
        sx={surface.form}
        onSubmit={(event) => {
          event.preventDefault()
          const values = new FormData(event.currentTarget)
          if (values.get("name") === "duro.mrkvicka" && values.get("password") === "janosik") {
            sessionStorage.setItem("ludotvor:demo-profile", "true")
            router.push("/sk/dashboard")
          } else setFailed(true)
        }}
      >
        {failed && (
          <Alert severity="error" onClose={() => setFailed(false)}>
            <strong>Ľaľa!</strong> Nedobre si zadal meno či heslo.
          </Alert>
        )}
        <TextField
          required
          name="name"
          label="Nože, predstav sa"
          placeholder="Meno"
          autoComplete="username"
        />
        <TextField
          required
          name="password"
          label="A heslo..."
          placeholder="Heslo"
          type="password"
          autoComplete="current-password"
        />
        <Box sx={surface.centered}>
          <Button variant="contained" type="submit">
            Prihlásiť
          </Button>
        </Box>
      </Stack>
    </Article>
  )
}

export function Profile() {
  const [tab, setTab] = useState(0)
  const [designs, setDesigns] = useState<SavedDesign[]>([])
  useEffect(() => setDesigns(restoreDesigns()), [])
  return (
    <Article title="Moje výtvory a vôbec">
      <Paragraph>
        Na tomto mieste nájdeš všetky svoje predchádzajúce výtvory aj objednávky. A nejaké tie informácie,
        napríklad, že kam poslať vecičky, ktoré si objednáš.
      </Paragraph>
      <Tabs value={tab} onChange={(_, value) => setTab(value)} variant="fullWidth">
        <Tab label="Výtvory" />
        <Tab label="Objednávky" />
        <Tab label="O mne" />
      </Tabs>
      <Box sx={surface.tabContent}>
        {tab === 0 && (
          <Stack spacing={2}>
            {designs.map((design) => (
              <Box key={design.id} component="a" href={`/sk/editor?saved=${design.id}`}>
                <Box component="img" width={180} src={design.preview} alt="Výtvor" />
              </Box>
            ))}
            {!designs.length && <SceneLink to="/select-product">Tvoriť</SceneLink>}
          </Stack>
        )}
        {tab === 1 && <SceneLink to="/account/orders">Objednávky</SceneLink>}
        {tab === 2 && <SceneLink to="/account/profile">O mne</SceneLink>}
      </Box>
    </Article>
  )
}
