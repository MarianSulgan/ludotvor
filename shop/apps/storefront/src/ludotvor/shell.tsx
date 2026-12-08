"use client"

import { surface } from "./theme-layout"
import AppBar from "@mui/material/AppBar"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import IconButton from "@mui/material/IconButton"
import Link from "@mui/material/Link"
import Menu from "@mui/material/Menu"
import MenuItem from "@mui/material/MenuItem"
import Stack from "@mui/material/Stack"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import SvgIcon from "@mui/material/SvgIcon"
import NextLink from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

const navigation = [
  ["Tvoriť", "select-product"],
  ["O projekte", "about"],
  ["Kontakt", "contact"],
  ["Košík", "cart"],
]

const footerLinks = [
  [
    ["Obchodné podmienky", "legal-conditions"],
    ["Ochrana osobných údajov", "privacy-protection"],
    ["Reklamácie", "return-conditions"],
  ],
  [
    ["Ako nakupovať", "how-to-shop"],
    ["Doprava", "shipping"],
    ["Platba", "payment-options"],
  ],
]

export function LudotvorShell({ children }: { children: React.ReactNode }) {
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null)
  const [demoProfile, setDemoProfile] = useState(false)
  const pathname = usePathname()
  useEffect(() => setDemoProfile(sessionStorage.getItem("ludotvor:demo-profile") === "true"), [pathname])
  const links = [...navigation, demoProfile ? ["Moje!", "dashboard"] : ["Prihlásiť", "login"]]

  function signOut() {
    sessionStorage.removeItem("ludotvor:demo-profile")
    setDemoProfile(false)
    setMenuAnchor(null)
  }
  return (
    <>
      <AppBar position="sticky">
        <Toolbar component="nav" aria-label="Hlavná navigácia">
          <Link component={NextLink} href="/sk" aria-label="Ľudotvor">
            <Box component="img" src="/ludotvor/logo.svg" alt="" width={42} />
          </Link>
          <Box sx={surface.toolbarSpace} />
          <Box sx={surface.desktopMenu}>
            <Stack direction="row" spacing={1} sx={surface.navLinks}>
              {links.map(([label, slug]) => (
                <Button
                  key={slug}
                  component={NextLink}
                  href={`/sk/${slug}`}
                  aria-current={pathname === `/sk/${slug}` ? "page" : undefined}
                  color="inherit"
                  variant={slug === "login" || slug === "dashboard" ? "outlined" : "text"}
                >
                  {label}
                </Button>
              ))}
              {demoProfile && (
                <Button color="inherit" onClick={signOut}>
                  Odhlásiť
                </Button>
              )}
            </Stack>
          </Box>
          <Box sx={surface.mobileMenu}>
            <IconButton
              aria-label="Menu"
              aria-expanded={Boolean(menuAnchor)}
              onClick={(event) => setMenuAnchor(event.currentTarget)}
            >
              <SvgIcon>
                <path d="M3 5h18v2H3zm0 6h18v2H3zm0 6h18v2H3z" />
              </SvgIcon>
            </IconButton>
            <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
              {links.map(([label, slug]) => (
                <MenuItem
                  key={slug}
                  component={NextLink}
                  href={`/sk/${slug}`}
                  onClick={() => setMenuAnchor(null)}
                >
                  {label}
                </MenuItem>
              ))}
              {demoProfile && <MenuItem onClick={signOut}>Odhlásiť</MenuItem>}
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={surface.main}>
        {children}
      </Box>
      <Box component="footer" sx={surface.footer}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 1, sm: 3 }} sx={surface.footerColumns}>
          {footerLinks.map((column, index) => (
            <Stack key={column[0][1]} sx={index === 0 ? surface.footerLeft : surface.footerRight}>
              {column.map(([label, slug]) => (
                <Link key={slug} component={NextLink} href={`/sk/${slug}`} sx={surface.footerLink}>
                  {label}
                </Link>
              ))}
            </Stack>
          ))}
        </Stack>
        <Typography component="div" sx={surface.copyright}>
          2017 © MŠ. Vytvorené so ❤.{" "}
          <Link component={NextLink} href="/sk/styleguide">
            Identita značky
          </Link>
          .
        </Typography>
      </Box>
    </>
  )
}
