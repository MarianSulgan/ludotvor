import { LudotvorShell } from "@/ludotvor/shell"
import { LudotvorTheme } from "@/ludotvor/theme"

export default function Layout({ children }: { children: React.ReactNode }) {
  return <LudotvorTheme><LudotvorShell>{children}</LudotvorShell></LudotvorTheme>
}
