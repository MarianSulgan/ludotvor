"use client"

import Alert from "@mui/material/Alert"
import Button from "@mui/material/Button"
import MenuItem from "@mui/material/MenuItem"
import Stack from "@mui/material/Stack"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { useActionState, useState } from "react"
import { approveShirt, chooseDelivery, saveDelivery, submitTestOrder } from "./commerce-actions"
import { surface } from "./theme-layout"
import { eur } from "./purchase-display"

export type ShirtOption = { id: string; size: string; price: number }

export function ShirtApproval({ options, preview }: { options: ShirtOption[]; preview: string }) {
  const [state, dispatch, pending] = useActionState(approveShirt, {})
  const [variant, setVariant] = useState("")
  const [quantity, setQuantity] = useState(1)
  const selected = options.find(({ id }) => id === variant)
  return (
    <Stack component="form" action={dispatch} spacing={2} sx={surface.form}>
      <input type="hidden" name="preview" value={preview} />
      {state.error && <Alert severity="error">{state.error}</Alert>}
      <TextField
        select
        required
        name="variant"
        label="Vyber veľkosť:"
        value={variant}
        onChange={(event) => setVariant(event.target.value)}
      >
        {options.map(({ id, size }) => (
          <MenuItem key={id} value={id}>
            {size}
          </MenuItem>
        ))}
      </TextField>
      <Typography>Farba: Biela</Typography>
      <TextField
        required
        name="quantity"
        type="number"
        label="Počet kusov:"
        value={quantity}
        slotProps={{ htmlInput: { min: 1, max: 19 } }}
        onChange={(event) => setQuantity(Number(event.target.value))}
      />
      {selected && (
        <Typography>
          Cena: <strong>{eur(selected.price * quantity)}</strong>
        </Typography>
      )}
      <Button
        type="submit"
        variant="contained"
        disabled={pending || !preview || !selected || quantity < 1 || quantity > 19}
      >
        Pridať do košíka
      </Button>
    </Stack>
  )
}

type Address = {
  first_name?: string | null
  last_name?: string | null
  address_1?: string | null
  postal_code?: string | null
  city?: string | null
}

export function DeliveryAddressForm({ email, address }: { email?: string | null; address?: Address | null }) {
  const [state, dispatch, pending] = useActionState(saveDelivery, {})
  return (
    <Stack component="form" action={dispatch} spacing={2} sx={surface.form}>
      {state.error && <Alert severity="error">{state.error}</Alert>}
      <TextField
        required
        type="email"
        label="E-mail"
        name="email"
        defaultValue={email ?? ""}
        autoComplete="email"
      />
      <TextField
        required
        label="Meno"
        name="first_name"
        defaultValue={address?.first_name ?? ""}
        autoComplete="given-name"
      />
      <TextField
        required
        label="Priezvisko"
        name="last_name"
        defaultValue={address?.last_name ?? ""}
        autoComplete="family-name"
      />
      <TextField
        required
        label="Ulica a číslo domu"
        name="address_1"
        defaultValue={address?.address_1 ?? ""}
        autoComplete="address-line1"
      />
      <TextField
        required
        label="PSČ"
        name="postal_code"
        defaultValue={address?.postal_code ?? ""}
        autoComplete="postal-code"
        slotProps={{ htmlInput: { inputMode: "numeric", pattern: /^[0-9]{3} ?[0-9]{2}$/.source } }}
      />
      <TextField
        required
        label="Mesto"
        name="city"
        defaultValue={address?.city ?? ""}
        autoComplete="address-level2"
      />
      <Typography>Štát: Slovensko</Typography>
      <Button type="submit" variant="contained" disabled={pending}>
        Ďalej
      </Button>
    </Stack>
  )
}

export function DeliveryOptionsForm({
  options,
}: {
  options: { id: string; name: string; amount?: number }[]
}) {
  const [state, dispatch, pending] = useActionState(chooseDelivery, {})
  if (!options.length) return <Alert severity="info">Pre túto adresu sa nenašiel spôsob dopravy.</Alert>
  return (
    <Stack component="form" action={dispatch} spacing={2} sx={surface.form}>
      {state.error && <Alert severity="error">{state.error}</Alert>}
      <TextField select required label="Spôsob dopravy:" name="option" defaultValue={options[0].id}>
        {options.map((option) => (
          <MenuItem key={option.id} value={option.id}>
            {option.name}
            {typeof option.amount === "number" ? ` · ${eur(option.amount)}` : ""}
          </MenuItem>
        ))}
      </TextField>
      <Button type="submit" variant="contained" disabled={pending}>
        Ďalej
      </Button>
    </Stack>
  )
}

export function ConfirmTestOrder() {
  const [state, dispatch, pending] = useActionState(submitTestOrder, {})
  return (
    <Stack component="form" action={dispatch} spacing={2} sx={surface.form}>
      <Alert severity="info">Testovacia objednávka. Platba sa nestrhne.</Alert>
      {state.error && <Alert severity="error">{state.error}</Alert>}
      <Button type="submit" color="success" variant="contained" disabled={pending}>
        Objednať
      </Button>
    </Stack>
  )
}
