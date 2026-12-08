import { surface } from "./theme-layout"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Link from "@mui/material/Link"
import type { ReactNode } from "react"

export function Article({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box component="article" sx={surface.article}>
      <Typography variant="h1" align="center" sx={surface.articleTitle}>
        {title}
      </Typography>
      {children}
    </Box>
  )
}

export function Heading({ children }: { children: ReactNode }) {
  return (
    <Typography variant="h2" sx={surface.heading}>
      {children}
    </Typography>
  )
}

export function Paragraph({ children }: { children: ReactNode }) {
  return (
    <Typography component="p" sx={surface.paragraph}>
      {children}
    </Typography>
  )
}

export function SceneLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link href={`/sk${to}`}>{children}</Link>
}
