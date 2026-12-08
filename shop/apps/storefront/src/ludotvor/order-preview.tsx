"use client"

import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import MenuItem from "@mui/material/MenuItem"
import Stack from "@mui/material/Stack"
import TextField from "@mui/material/TextField"
import ToggleButton from "@mui/material/ToggleButton"
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup"
import Typography from "@mui/material/Typography"
import { useState } from "react"
import { Heading, Paragraph } from "./primitives"
import { surface } from "./theme-layout"
import type { Product } from "./workshop-state"

const prices: Record<Product, number> = { tshirt: 30, bag: 25, digital: 2 }

export function OrderPreviewForm({ product }: { product: Product }) {
  const [delivery, setDelivery] = useState("post")
  const [size, setSize] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [payment, setPayment] = useState("bankwire")
  const physical = product !== "digital"
  const pickup = physical && delivery === "inperson"
  return (
    <>
      <Heading>Objednávka</Heading>
      <Stack spacing={2} sx={surface.form}>
        {physical && (
          <>
            <Box>
              <Typography id="ludotvor-size-label">Vyber veľkosť:</Typography>
              <ToggleButtonGroup
                exclusive
                value={size}
                aria-labelledby="ludotvor-size-label"
                onChange={(_, value) => setSize(value ?? "")}
              >
                {["S", "M", "L", "XL"].map((label) => (
                  <ToggleButton key={label} value={label}>
                    {label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Box>
            <TextField
              type="number"
              label="Počet kusov:"
              placeholder="Počet kusov"
              value={quantity}
              slotProps={{ htmlInput: { min: 1, max: 19 } }}
              onChange={(event) => setQuantity(Math.min(19, Math.max(1, Number(event.target.value) || 1)))}
            />
            <TextField
              select
              label="Spôsob dopravy:"
              value={delivery}
              onChange={(event) => {
                setDelivery(event.target.value)
                if (event.target.value === "post") setPayment("bankwire")
              }}
            >
              <MenuItem value="post">Klasika, balík poštou. Slovenskou poštou.</MenuItem>
              <MenuItem value="inperson">Oné, prídem si po to sám</MenuItem>
            </TextField>
            {pickup && (
              <Paragraph>
                V tom prípade ťa bude balíček čakať za 14 dní na{" "}
                <a href="https://goo.gl/maps/PTNsQNe7vB72">tejto adrese.</a>
              </Paragraph>
            )}
          </>
        )}
        <TextField
          select
          label="A ešte zaplatiť. Ako sa ti to hodí?"
          value={payment}
          onChange={(event) => setPayment(event.target.value)}
        >
          <MenuItem value="bankwire">Prevodom na účet</MenuItem>
          {pickup && <MenuItem value="cash">V hotovosti</MenuItem>}
        </TextField>
        {physical ? (
          <TextField
            multiline
            minRows={2}
            label="Adresa:"
            placeholder="Adresa, napríklad Jánošíkova 15, 921 01 Piešťany"
          />
        ) : (
          <TextField
            type="email"
            label="E-mail, na ktorý obrázok pošleme:"
            placeholder="Sem pošleme obrázok. Môžeš tak poslať milý darček!"
          />
        )}
        <Typography>
          Cena:
          <br />
          {prices[product] * (physical ? quantity : 1)} €
        </Typography>
        <Box sx={surface.centered}>
          <Button disabled variant="contained" color="success">
            Objednať
          </Button>
        </Box>
      </Stack>
    </>
  )
}
