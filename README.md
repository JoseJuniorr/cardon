# Cardon

Framework-agnostic **card layout engine**. Configure any card with a fluent builder; render headlessly in Angular (React later).

## Philosophy

- **Core First** — config, breakpoints, builder, style resolution (no DOM / framework)
- **Headless by Default** — slots + resolved classes/styles; theme is optional paint
- **Adapter Driven** — viewport width comes from a framework bridge
- **Builder First** — fluent `CardBuilder` + presets (not a pile of inputs)

## Packages

| Package | Role |
| --- | --- |
| `@cardon/core` | Types, builder, breakpoints, `resolveCardView` |
| `@cardon/angular` | Headless `<cardon-card>` + breakpoint bridge |
| `@cardon/theme-default` | CSS tokens + default card chrome |

## Quick start

```bash
pnpm install
pnpm build
pnpm --filter @cardon/playground start
```
