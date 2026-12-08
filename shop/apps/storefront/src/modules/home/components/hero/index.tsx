import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function Hero() {
  return (
    <section className="bg-stone-100">
      <div className="content-container grid min-h-[32rem] items-center gap-8 py-12 small:grid-cols-2 small:py-16">
        <div className="max-w-md">
          <h1 className="font-serif text-5xl leading-tight text-stone-900 small:text-6xl">
            Ľudotvor
          </h1>
          <p className="mt-4 text-lg text-stone-700">
            Slovenské ľudové vzory na tričkách.
          </p>
          <LocalizedClientLink
            href="/products/ludotvor-tricko"
            className="mt-8 inline-flex rounded-md bg-stone-900 px-6 py-3 text-white hover:bg-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
          >
            Pozrieť tričko
          </LocalizedClientLink>
        </div>
        <Image
          src="/ludotvor-shirt.png"
          alt="Náhľad trička"
          width={600}
          height={600}
          className="mx-auto max-h-96 w-full object-contain"
          priority
        />
      </div>
    </section>
  )
}
