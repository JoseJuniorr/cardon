# Cardon

Framework-agnostic **card layout engine**. Configure any card with a fluent builder; render headlessly in Angular or React.

## Philosophy

- **Core First** — config, breakpoints, builder, style resolution (no DOM / framework)
- **Headless by Default** — slots + resolved classes/styles; theme is optional paint
- **Adapter Driven** — viewport width comes from a framework bridge
- **Builder First** — fluent `CardBuilder` + presets (not a pile of inputs)

## Packages

| Package | Role |
| --- | --- |
| `@cardon/core` | Types, builder, breakpoints, resolve, plugins API |
| `@cardon/angular` | Headless `<cardon-card>` + `provideCardon` |
| `@cardon/react` | Headless `CardonCard` + `CardonProvider` |
| `@cardon/theme-default` | `--cardon-*` CSS tokens + default card chrome |
| `@cardon/plugin-travel` | Travel preset + DTO |
| `@cardon/plugin-experience` | Experience preset + BadgeFactory |
| `@cardon/docs` | Starlight documentation |
| `@cardon/playground` | Angular interactive studio |
| `@cardon/playground-react` | React interactive studio |
| `@cardon/example-react-standalone` | Minimal React example app |

## Quick start

```bash
pnpm install
pnpm --filter @cardon/core build
pnpm --filter @cardon/playground start                # http://127.0.0.1:4200
pnpm --filter @cardon/playground-react start          # http://127.0.0.1:5173
pnpm --filter @cardon/example-react-standalone start  # http://127.0.0.1:5174
pnpm --filter @cardon/docs dev                        # http://127.0.0.1:4321
```

Playgrounds include **Live studio** (controls + generated implementation code), **Showcase**, and **Recipes**.

## Publishing

See [`PUBLISH.md`](./PUBLISH.md) for Changesets, dry-run, and the first npm release checklist.
