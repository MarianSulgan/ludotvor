"use client"

import "@fontsource/montserrat/latin-400.css"
import "@fontsource/montserrat/latin-700.css"
import "@fontsource/montserrat/latin-ext-400.css"
import "@fontsource/montserrat/latin-ext-700.css"
import CssBaseline from "@mui/material/CssBaseline"
import { createTheme, ThemeProvider } from "@mui/material/styles"
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter"

const montserrat = "Montserrat, Arial, sans-serif"
const georgia = 'Georgia, "Times New Roman", serif'

const theme = createTheme({
  breakpoints: { values: { xs: 0, sm: 768, md: 992, lg: 1200, xl: 1536 } },
  palette: {
    primary: { main: "#304ffe", dark: "#173aff", contrastText: "#fff" },
    success: { main: "#00c853", dark: "#00af49", contrastText: "#111" },
    text: { primary: "#333", secondary: "#555" },
    background: { default: "#fff", paper: "#fff" },
  },
  typography: {
    fontFamily: montserrat,
    h1: {
      fontSize: "clamp(1.92rem, 5vw, 3.2rem)",
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: "-.025em",
    },
    h2: {
      fontSize: "clamp(1.2rem, 3.4vw, 2rem)",
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: "-.025em",
    },
    h3: { fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-.025em" },
    body1: { fontFamily: georgia, fontSize: "1rem", lineHeight: 1.6 },
    body2: { fontFamily: georgia, fontSize: ".875rem", lineHeight: 1.6 },
    button: { fontFamily: montserrat, fontWeight: 700, textTransform: "none", letterSpacing: 0 },
  },
  components: {
    MuiTypography: {
      styleOverrides: { root: { overflowWrap: "break-word" } },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: { margin: 0 },
        img: { verticalAlign: "middle" },
        "a:focus-visible, button:focus-visible": { outline: "2px solid #304ffe", outlineOffset: 3 },
        "::selection": { color: "#fff", backgroundColor: "#304ffe" },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: "transparent" },
      styleOverrides: { root: { backgroundColor: "#fff" } },
    },
    MuiToolbar: {
      styleOverrides: { root: { minHeight: "50px", "@media (min-width: 768px)": { minHeight: "50px" } } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 25, padding: "8px 15px", lineHeight: 1.5 },
        contained: { border: "3px solid transparent" },
        outlined: { border: "3px solid currentColor", "&:hover": { border: "3px solid currentColor" } },
        sizeLarge: { minWidth: 200, padding: "10px 24px" },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: { "&.Mui-focusVisible": { outline: "2px solid #304ffe", outlineOffset: 3 } },
      },
    },
    MuiLink: {
      defaultProps: { underline: "hover" },
      styleOverrides: { root: { cursor: "pointer" } },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 4,
          padding: 8,
          "&.Mui-selected, &.Mui-selected:hover": { backgroundColor: "#e8ecff", borderColor: "#304ffe" },
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          "&.Mui-selected, &.Mui-selected:hover": { color: "#304ffe", backgroundColor: "#eee" },
        },
      },
    },
    MuiSlider: { styleOverrides: { thumb: { width: 14, height: 14 }, root: { height: 4 } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 700 } } },
  },
})

export function LudotvorTheme({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  )
}
