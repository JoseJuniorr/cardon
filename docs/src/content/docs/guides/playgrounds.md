---
title: Playgrounds
description: Interactive Cardon studios with live controls and generated implementation code.
---

## What you get

Both framework playgrounds share the same structure:

1. **Live studio** — tweak layout, variant, dimensions, interaction flags, overlay, and simulated viewport width. Preview updates instantly; an implementation snippet regenerates for copy/paste.
2. **Showcase** — travel / experience presets and cascade horizontal card.
3. **Recipes** — curated snippets (Angular wiring, travel preset, cascade breakpoints).

## Run locally

```bash
pnpm install
pnpm --filter @cardon/core build

# Angular interactive studio
pnpm --filter @cardon/playground start

# React interactive studio
pnpm --filter @cardon/react build
pnpm --filter @cardon/playground-react start

# Docs
pnpm --filter @cardon/docs dev
```

| Surface | Port |
| --- | --- |
| Angular playground | 4200 |
| React playground | 5173 |
| Docs | 4321 |
| React example | 5174 |

## Tip: cascade testing

In the studio, drag **Simulated width** below 600px while using `image-left` / `image-right` to see the xs breakpoint stack the card — the generated code includes the matching `addBreakpoint('xs', …)` pattern.
