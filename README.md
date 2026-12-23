# TS Payment

Full-stack TypeScript payment feature: React (Vite) client + Express server, in an npm-workspaces monorepo.

## Getting started

```bash
npm install
cp server/.env.example server/.env   # first time only
npm run dev                          # client on :5173, server on :4000
```

The Vite dev server proxies `/api/*` to Express, so the client calls relative URLs like `/api/health`.

## Scripts (from the root)

| Script              | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Runs client and server in watch mode  |
| `npm run typecheck` | Type-checks both apps                 |
| `npm run build`     | Builds server (`tsc`) and client      |

## Structure

```
client/   React 19 + Vite + TS + Tailwind CSS v4
  src/index.css    Tailwind import + @theme tokens
  src/api.ts       typed fetch wrapper
  src/App.tsx      calls /api/health
server/   Express 5 + TS (ESM, run with tsx in dev)
  src/app.ts       app setup, middleware, error handler
  src/routes/      route modules
  src/config.ts    env config
```
