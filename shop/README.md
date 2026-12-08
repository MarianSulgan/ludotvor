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

Stop the backend-only command, then run both applications with one command:

```sh
corepack pnpm dev
```

- [Storefront](http://localhost:8000/sk)
- [Back office](http://localhost:9000/app)

The home and creation flow use the original Ľudotvor copy and assets on an MUI
theme. See the [storefront migration notes](../docs/2.0/storefront-migration.md).

The dev servers bind to loopback. Keep the development environment files local. The starter includes generic storefront UI and policy examples. Before any live sale, replace those fixtures, implement the private generator and fulfillment integration, and complete the launch checks in the [2.0 plan](../docs/2.0/master-plan.md).

## Source

Adapted from the MIT-licensed [Medusa DTC starter](https://github.com/medusajs/dtc-starter/tree/e28c34a1707b413d3af5cf808a683a22c750f729). The [upstream license](LICENSE) is included.
