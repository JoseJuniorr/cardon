---
title: Migration from template
description: Move from Angular template card-wrapper to Cardon.
---

Source of truth in the template was `card-wrapper/` (not legacy `card-component/`).

## Mapping

| Template | Cardon |
| --- | --- |
| `CardWrapperConfig` | `CardConfig` |
| `CardBuilder` / factory | `@cardon/core` same names |
| `app-card-wrapper` + `mat-card` | `<cardon-card>` + theme CSS |
| `[card-image]` slots | `[cardon-image]` (and `cardon-*`) |
| Exact breakpoint merge | `cascade: false` |
| Improved cascade | default `cascade: true` |
| `CSSStyleDeclaration` custom styles | `CardStyleMap` |
| No DI | `provideCardon({ defaults, plugins, cascade })` |

## Steps

1. Replace `CardWrapper` imports with `@cardon/core` / `@cardon/angular`.
2. Import `@cardon/theme-default` (or map your design tokens to `--cardon-*`).
3. Rename slot attributes to `cardon-*`.
4. Decide cascade: keep default, or set `cascade: false` for pixel parity while migrating.
5. Move travel/experience DTOs to plugins; keep UI composition in the app.

## Do not extract

- Legacy `card-component/*` Material wrappers
- Template SCSS breakpoint mixins at 767/1024 — cards resolve on the JS map above
