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
2. [Philosophy](/philosophy/) — Core First / Headless / Plugin First  
3. [Angular guide](/guides/angular/) — `<cardon-card>` + `provideCardon`  
4. [Theming](/guides/theming/) — `--cardon-*` tokens  
5. [Cascade](/guides/cascade/) — responsive merge semantics  

## Packages

| Package | Role |
| --- | --- |
| `@cardon/core` | Types, builder, resolve, plugins API |
| `@cardon/angular` | Headless host + viewport bridge |
| `@cardon/theme-default` | Default paint (override freely) |
| `@cardon/plugin-travel` | Travel preset + DTO |
| `@cardon/plugin-experience` | Experience preset + BadgeFactory |

## Local playgrounds

```bash
pnpm --filter @cardon/playground start   # Angular :4200
pnpm --filter @cardon/docs dev           # Docs :4321
```
