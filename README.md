# TS Payment

A demo store that sells imaginary extra time, as one-time purchases like "5 more minutes of sleep" or as monthly and annual subscriptions. The products are a joke, but the goal is a serious payment system: one that keeps correct records when requests are retried, webhooks arrive twice or a payment fails halfway.

It will use Stripe in test mode, so no real money is ever charged.

**Status:** in progress. The storefront and the API skeleton are in place. The database is set up, but the storefront does not read from it yet. Payments and accounts are not built, so the checkout and Subscribe buttons do nothing for now.

## Tech stack

| Part     | In use                                        | Planned                      |
| -------- | --------------------------------------------- | ---------------------------- |
| Client   | React 19, React Router, Vite, Tailwind CSS v4 | Stripe Elements              |
| Server   | Express 5, Node.js                            | Stripe API, Better Auth, Zod |
| Database | PostgreSQL (Neon), Prisma 8                   |                              |
| Shared   | TypeScript (strict mode), npm workspaces      | Zod schemas                  |

## Roadmap

**Storefront**

- [x] Client and server skeleton
- [x] Product cards
- [x] Subscriptions with a monthly/annual toggle
- [x] Products and subscriptions stored in PostgreSQL
- [x] Products and subscriptions served by the API

**One-time payments**

- [ ] Guest checkout with Stripe test cards, including declines and 3D Secure
- [ ] Payment state machine that rejects invalid status changes
- [ ] Idempotency keys, so a repeated request never creates a second payment
- [ ] Webhook handling that verifies signatures and copes with duplicate or out-of-order events
- [ ] Full and partial refunds, safe when requested at the same time

**Accounts**

- [ ] GitHub login, plus a one-click demo user
- [ ] Order history that only its owner can see
- [ ] Account deletion

**Subscriptions**

- [ ] Monthly and annual billing with Stripe Billing
- [ ] Renewals and failed renewal payments
- [ ] Cancelling and switching subscriptions

**Reliability**

- [ ] Double-entry ledger for every charge and refund
- [ ] Reconciliation job that compares local records with Stripe
- [ ] Integration tests for the failure cases

## Getting started

You need Node.js 24.11 or newer and a PostgreSQL 18 database, for example a free one from [Neon](https://neon.tech).

1. Install the packages and create your settings file:

   ```bash
   npm install
   cp server/.env.example server/.env
   ```

2. Set `DATABASE_URL` in `server/.env` to your database's connection string.

3. Create the tables and add the products and subscriptions. Run the seed only once:

   ```bash
   cd server
   npx prisma db migrate
   npx tsx src/prisma/seed.ts
   cd ..
   ```

4. Start the app:

   ```bash
   npm run dev
   ```

The client runs on http://localhost:5173 and the server on http://localhost:4000. In development, Vite forwards `/api/*` requests to the server.

To check that the API is running, open http://localhost:4000/api/health.

## Scripts

Run these from the root folder.

| Script              | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Runs client and server in watch mode |
| `npm run typecheck` | Type-checks client and server        |
| `npm run build`     | Builds client and server             |

To change the database, edit `server/src/prisma/contract.prisma`, then run these in the `server` folder:

```bash
npx prisma contract emit
npx prisma migration plan --name describe_the_change
npx prisma db migrate
```

## Structure

```
client/public/products/   product images
client/src/
  pages/             full pages
  components/        header, footer, product and subscription sections, shared types
  api.ts             typed fetch wrapper
  formatDuration.ts  minutes to days, hours or minutes
  formatPrice.ts     cents to dollars
  index.css          Tailwind import and theme colors
server/migrations/        database migrations
server/src/
  prisma/       database contract, client and seed data
  routes/       API routes
  controllers/  read the request, send the response
  services/     business logic and database queries
  app.ts        middleware, routes and error handling
  config.ts     environment settings
  index.ts      starts the server
```
