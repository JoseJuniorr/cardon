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
| `@cardon/core` | Types, builder, breakpoints, resolve, plugins API |
| `@cardon/angular` | Headless `<cardon-card>` + `provideCardon` + viewport bridge |
| `@cardon/theme-default` | `--cardon-*` CSS tokens + default card chrome |
| `@cardon/plugin-travel` | Travel preset + DTO |
| `@cardon/plugin-experience` | Experience preset + BadgeFactory |
| `@cardon/playground` | Angular living showcase (`apps/playground-angular`) |

## Quick start

```bash
pnpm install
pnpm --filter @cardon/core build
pnpm --filter @cardon/playground start
```

```ts
import { provideCardon, CardonCard } from '@cardon/angular';
import { CardBuilderFactory } from '@cardon/core';
```

```css
@import '@cardon/theme-default';
```
