---
title: Core API
description: Builder, resolve, view model, and plugin registry.
---

## CardBuilder

Fluent, serializable config (no DOM types):

```ts
import { CardBuilder, createCardBuilder } from '@cardon/core';

const config = new CardBuilder()
  .setLayout('image-top')
  .setVariant('outlined')
  .setMaxWidth('360px')
  .enableClick()
  .enableHover()
  .setHoverScale(1.03)
  .addBreakpoint('xs', { layout: 'image-top', imageHeight: '180px' })
  .build();
```

## Factory & presets

```ts
import {
  CardBuilderFactory,
  CARD_PRESETS,
  HORIZONTAL_CARD_PRESET,
} from '@cardon/core';

CardBuilderFactory.experienceLocation();
CardBuilderFactory.travelPackage();
CardBuilderFactory.horizontal();
```

## resolveCardConfig

Merges library defaults + optional DI defaults + local config + responsive patches.

```ts
import { resolveCardConfig } from '@cardon/core';

const leaf = resolveCardConfig(config, {
  width: 1024,
  cascade: true, // default
  defaults: { variant: 'outlined' },
});
```

- `cascade: true` (default) — mobile-first `xs → active`
- `cascade: false` — exact breakpoint key only (legacy template parity)

## resolveCardView

Maps a leaf config (+ interaction) to class hooks and style bags:

```ts
import { resolveCardView } from '@cardon/core';

const view = resolveCardView(leaf, { hovered: true });
// view.className, rootStyle, imageStyle, overlayStyle, contentStyle
```

Stable classes: `cardon-card`, `cardon-card--layout-*`, `--variant-*`, interaction flags.

## Plugin registry

```ts
import { createPluginRegistry } from '@cardon/core';

const registry = createPluginRegistry([myPlugin]);
registry.initialize();
const resolved = registry.resolve(config, { width: 800 });
```

Hooks: `beforeResolve`, `afterResolve`, plus `presets` registration.

## Slots

```ts
import { CARDON_SLOTS } from '@cardon/core';
// image, overlay-*, header, content, footer, actions
```
