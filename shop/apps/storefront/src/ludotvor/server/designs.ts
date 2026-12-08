import "server-only"
import { randomUUID } from "node:crypto"
import { cookies } from "next/headers"

const cookieName = "ludotvor-design-session"

export async function designOwner(create = false) {
  const jar = await cookies()
  const existing = jar.get(cookieName)?.value
  if (existing && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(existing)) return existing
  if (!create) return null
  const id = randomUUID()
  jar.set(cookieName, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  })
  return id
}

export function designBackend(path: string, init?: RequestInit) {
  const key = process.env.LUDOTVOR_INTERNAL_KEY
  const publishableKey = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY
  if (!key || !publishableKey) throw new Error("Missing design service configuration")
  const headers = new Headers(init?.headers)
  headers.set("x-ludotvor-key", key)
  headers.set("x-publishable-api-key", publishableKey)
  if (init?.body) headers.set("content-type", "application/json")
  const base = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"
  return fetch(new URL(`/store/ludotvor/${path}`, base), { ...init, headers, cache: "no-store" })
}
