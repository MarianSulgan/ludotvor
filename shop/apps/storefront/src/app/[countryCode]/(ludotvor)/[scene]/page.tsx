import { notFound, redirect } from "next/navigation"
import { articles } from "@/ludotvor/articles"
import { Styleguide } from "@/ludotvor/content"
import { Contact, Login, Profile } from "@/ludotvor/forms"
import { Workshop, type WorkshopScene } from "@/ludotvor/workshop"
import { printableShirtOptions } from "@/ludotvor/server/commerce"

export const metadata = { title: "Ľudotvor", description: "Ľudový generátor vzorov. A obchod." }

const workshop = ["select-product", "select-layout", "select-patterns", "editor", "export"]

export default async function Page({ params }: { params: Promise<{ countryCode: string; scene: string }> }) {
  const { countryCode, scene: slug } = await params
  if (countryCode !== "sk") redirect(`/sk/${slug}`)
  if (workshop.includes(slug))
    return (
      <Workshop
        scene={slug as WorkshopScene}
        options={slug === "export" ? await printableShirtOptions() : undefined}
      />
    )
  if (slug === "contact") return <Contact />
  if (slug === "login") return <Login />
  if (slug === "dashboard") return <Profile />
  if (slug === "styleguide") return <Styleguide />
  if (slug === "showcase") return null
  if (Object.hasOwn(articles, slug)) {
    const Content = articles[slug as keyof typeof articles]
    return <Content />
  }
  notFound()
}
