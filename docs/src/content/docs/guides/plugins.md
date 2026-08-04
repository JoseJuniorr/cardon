---
title: Plugins
description: Register domain presets and resolve hooks without closed UI.
---

Plugins contribute presets and optional `beforeResolve` / `afterResolve` hooks. They must not ship closed UI components.

## Built-in domain plugins

### Travel

```ts
import {
  travelPlugin,
  TRAVEL_PACKAGE_PRESET,
  type TravelPackage,
} from '@cardon/plugin-travel';
```

### Experience

```ts
import {
  experiencePlugin,
  BadgeFactory,
  type ExperienceLocation,
} from '@cardon/plugin-experience';

const badge = BadgeFactory.discount(15);
```

## Register with Angular

```ts
provideCardon({
  plugins: [travelPlugin(), experiencePlugin()],
});
```

## Custom plugin

```ts
import type { CardonPlugin } from '@cardon/core';

export const compactPlugin: CardonPlugin = {
  name: 'compact',
  presets: {
    compact: { maxWidth: '240px', contentPadding: '8px' },
  },
  afterResolve({ resolved }) {
    return { ...resolved, gap: resolved.gap ?? '4px' };
  },
};
```
