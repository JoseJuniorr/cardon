---
title: Philosophy
description: Core First, Headless by Default, Plugin First, Adapter Driven.
---

Cardon mirrors the extraction pattern of sibling project **Archon** (calendar engine), but for cards.

## Principles

1. **Core First** — layout rules live in `@cardon/core`. No DOM, no Angular, no React, no Material.
2. **Headless by Default** — hosts expose slots; chrome is optional CSS.
3. **Plugin First** — domain presets/DTOs ship as plugins, not closed UI kits.
4. **Adapter Driven** — viewport width is injected by the framework bridge (SSR-safe).
5. **Consumer design systems win** — theme-default is starting paint via `--cardon-*` tokens.

## Config merge order

```text
CARDON_DEFAULTS (DI) → builder/preset → local input → responsive patches (cascade)
```

## What Cardon is not

- Not a Material `mat-card` wrapper
- Not a closed travel/experience component library
- Not a CSS framework — tokens + stable class hooks only
