---
title: Examples
description: Minimal Angular and React implementation examples for Cardon.
---

Copy-paste kits and runnable mini apps live under `examples/` in the monorepo.

## React standalone (runnable)

```bash
pnpm --filter @cardon/core build
pnpm --filter @cardon/react build
pnpm --filter @cardon/example-react-standalone start
```

Open http://127.0.0.1:5174

Shows `CardonProvider` + theme import + `CardBuilder` → `CardonCard`.

## Angular standalone (snippets)

See [`examples/angular-standalone`](https://github.com/JoseJuniorr/cardon/tree/main/examples/angular-standalone):

- `app.config.example.ts` — `provideCardon`
- `app.example.ts` / `app.example.html` — headless card slots

## Interactive playgrounds

Prefer the studios when exploring APIs live:

| App | Command | URL |
| --- | --- | --- |
| Angular studio | `pnpm --filter @cardon/playground start` | http://127.0.0.1:4200 |
| React studio | `pnpm --filter @cardon/playground-react start` | http://127.0.0.1:5173 |

Each playground has **Live studio** (controls + generated code), **Showcase**, and **Recipes**.
