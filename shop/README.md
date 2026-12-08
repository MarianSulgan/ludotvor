# Ľudotvor shop

The local development shop pairs a Next.js storefront with Medusa v2 and Medusa Admin. It has a Slovakia/EUR region, one T-shirt with size and color variants, a test shipping option, and Medusa’s manual test payment provider. The prices and garment mockup are development fixtures.

## Run locally

Use Node.js 24 LTS, Corepack, and PostgreSQL. From this directory, install the pinned dependencies and start the local database:

```sh
corepack pnpm install --frozen-lockfile
docker compose up -d --wait postgres
```

You can also use an existing PostgreSQL server. Create an empty development database and set `DATABASE_URL` accordingly. Copy `apps/backend/.env.template` to `apps/backend/.env`, then initialize the database and create a local administrator:

```sh
corepack pnpm --filter @dtc/backend exec medusa db:migrate
corepack pnpm --filter @dtc/backend exec medusa user -e "<local-admin-email>" -p "<local-admin-password>"
corepack pnpm --filter @dtc/backend dev
```

Sign in to [Medusa Admin](http://localhost:9000/app). In **Settings → Publishable API Keys**, copy the seeded **Ľudotvor storefront** key. Copy `apps/storefront/.env.template` to `apps/storefront/.env.local` and set `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` to that value. The administrator credentials and storefront publishable key are separate.

Generate a server-only key with `node -p "require('node:crypto').randomBytes(32).toString('hex')"`. Set the same value as `LUDOTVOR_INTERNAL_KEY` in the backend `.env` and the storefront `.env.local`. Keep `LUDOTVOR_TEST_CHECKOUT=true` on the local storefront to exercise manual test checkout. Restart both apps after setting the key. An existing database needs the same `medusa db:migrate` command to install the design tables.

Stop the backend-only command, then run both applications with one command:

```sh
corepack pnpm dev
```

- [Storefront](http://localhost:8000/sk)
- [Back office](http://localhost:9000/app)

The home, creation flow, cart and guest checkout use the Ľudotvor MUI theme. Make a white T-shirt design, select a size, and complete a test order. Medusa Admin shows the approved image and artwork checksum for each personalized line under **Ľudotvor designs**. See the [storefront migration notes](../docs/2.0/storefront-migration.md).

The dev servers bind to loopback. Keep the development environment files local. The starter includes generic storefront UI and policy examples. Before any live sale, replace those fixtures, implement the private generator and fulfillment integration, and complete the launch checks in the [2.0 plan](../docs/2.0/master-plan.md).

## Source

Adapted from the MIT-licensed [Medusa DTC starter](https://github.com/medusajs/dtc-starter/tree/e28c34a1707b413d3af5cf808a683a22c750f729). The [upstream license](LICENSE) is included.
