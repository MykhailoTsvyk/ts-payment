# TS Payment

A demo store that sells imaginary extra time, as one-time purchases like "5 more minutes of sleep" or as monthly and annual subscriptions. The products are a joke, but the goal is a serious payment system: one that keeps correct records when requests are retried, webhooks arrive twice or a payment fails halfway.

It will use Stripe in test mode, so no real money is ever charged.

**Status:** in progress. The storefront and the API skeleton are in place. Payments, accounts and the database are not built yet, so the Buy and Subscribe buttons do nothing for now.

## Tech stack

| Part     | In use                                   | Planned                       |
| -------- | ---------------------------------------- | ----------------------------- |
| Client   | React 19, React Router, Vite, Tailwind CSS v4 | Stripe Elements               |
| Server   | Express 5, Node.js                       | Stripe API, Better Auth, Zod  |
| Database |                                          | PostgreSQL, Prisma            |
| Shared   | TypeScript (strict mode), npm workspaces | Zod schemas                   |

## Roadmap

**Storefront**

- [x] Client and server skeleton
- [x] Product cards
- [x] Subscription plans with a monthly/annual toggle
- [ ] Products and plans stored in PostgreSQL and served by the API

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
- [ ] Cancelling and switching plans

**Reliability**

- [ ] Double-entry ledger for every charge and refund
- [ ] Reconciliation job that compares local records with Stripe
- [ ] Integration tests for the failure cases

## Getting started

```bash
npm install
cp server/.env.example server/.env   # first time only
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

## Structure

```
client/public/products/   product images
client/src/
  pages/          full pages
  components/     header, footer, product and subscription sections, shared types
  data/           placeholder products until the database is ready
  api.ts          typed fetch wrapper
  formatPrice.ts  cents to dollars
  index.css       Tailwind import and theme colors
server/src/
  routes/       API routes
  app.ts        middleware, routes and error handling
  config.ts     environment settings
  index.ts      starts the server
```
