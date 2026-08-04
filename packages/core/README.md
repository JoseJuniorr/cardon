# @cardon/core

Framework-agnostic card layout engine. Zero UI. Zero framework imports.

```bash
pnpm add @cardon/core
```

```ts
import {
  CardBuilder,
  CardBuilderFactory,
  resolveCardConfig,
  resolveCardView,
} from '@cardon/core';

const config = CardBuilderFactory.horizontal()
  .enableClick()
  .setMaxWidth('480px')
  .build();

const resolved = resolveCardConfig(config, { width: 1024 });
const view = resolveCardView(resolved);
```

- **Builder** — fluent `CardBuilder` + named presets via `CardBuilderFactory`
- **Cascade** — `resolveCardConfig` merges `xs→active` by default (`cascade: false` = exact-key legacy)
- **View model** — `resolveCardView` → `className` + style bags for any host
- **Plugins** — register presets and `beforeResolve` / `afterResolve` hooks

Theme chrome lives in `@cardon/theme-default` (`--cardon-*` tokens). Framework hosts are adapters (`@cardon/angular`, `@cardon/react`).
