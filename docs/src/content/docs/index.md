---
title: Cardon Docs
description: Framework-agnostic card layout engine — configure with a builder, render headlessly in any UI.
---

**Cardon** is a Core-first card layout engine: fluent config, mobile-first cascade, CSS-token theming, and framework adapters — not a Material card wrapper.

## Install

```bash
pnpm add @cardon/core @cardon/angular @cardon/theme-default
```

## Start here

1. [Getting started](/getting-started/) — install and first card  
2. [Playgrounds](/guides/playgrounds/) — interactive studio + generated code  
3. [Examples](/guides/examples/) — minimal Angular / React kits  
4. [Angular](/guides/angular/) / [React](/guides/react/) — adapter guides  
5. [Theming](/guides/theming/) — `--cardon-*` tokens  

## Packages

| Package | Role |
| --- | --- |
| `@cardon/core` | Types, builder, resolve, plugins API |
| `@cardon/angular` | Headless host + viewport bridge |
| `@cardon/react` | Headless React host + provider |
| `@cardon/theme-default` | Default paint (override freely) |
| `@cardon/plugin-travel` | Travel preset + DTO |
| `@cardon/plugin-experience` | Experience preset + BadgeFactory |

## Local surfaces

```bash
pnpm --filter @cardon/playground start                # Angular studio :4200
pnpm --filter @cardon/playground-react start          # React studio :5173
pnpm --filter @cardon/example-react-standalone start  # Minimal example :5174
pnpm --filter @cardon/docs dev                        # Docs :4321
```
