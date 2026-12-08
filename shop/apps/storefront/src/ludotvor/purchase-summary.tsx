"use client"

import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Divider from "@mui/material/Divider"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { eur } from "./purchase-display"
import { removeDesignLine } from "./commerce-actions"

type SummaryLine = {
  id: string
  title: string
  variant_title?: string | null
  quantity: number
  total?: number | null
  unit_price?: number | null
  metadata?: Record<string, unknown> | null
}

export function PurchaseSummary({ lines, removable = false }: { lines: SummaryLine[]; removable?: boolean }) {
  return (
    <Stack spacing={2} divider={<Divider />}>
      {lines.map((line) => {
        const revision = line.metadata?.designRevisionId
        return (
          <Stack key={line.id} direction="row" spacing={2}>
            {typeof revision === "string" && /^ldrev_[a-f0-9]{64}$/.test(revision) && (
              <Box
                component="img"
                src={`/api/ludotvor/designs/${revision}`}
                alt={`Schválený vzor: ${line.title}`}
                width={92}
              />
            )}
            <Stack spacing={0.5}>
              <Typography variant="h3" component="h2">
                {line.title}
              </Typography>
              <Typography>{line.variant_title}</Typography>
              <Typography>
                {line.quantity} ks · {eur(line.total ?? (line.unit_price ?? 0) * line.quantity)}
              </Typography>
              {removable && (
                <form action={removeDesignLine}>
                  <input type="hidden" name="line" value={line.id} />
                  <Button type="submit" size="small">
                    Odstrániť
                  </Button>
                </form>
              )}
            </Stack>
          </Stack>
        )
      })}
    </Stack>
  )
}
