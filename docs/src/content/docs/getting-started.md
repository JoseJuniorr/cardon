---
title: Getting started
description: Install Cardon and render your first headless card.
---

## Prerequisites

- Node.js >= 20
- pnpm (this monorepo pins `9.15.9`)

## Install

```bash
pnpm add @cardon/core @cardon/angular @cardon/theme-default
```

Optional domain plugins:

```bash
pnpm add @cardon/plugin-travel @cardon/plugin-experience
```

## Wire Angular

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideCardon, CardonCard } from '@cardon/angular';
import { travelPlugin } from '@cardon/plugin-travel';

bootstrapApplication(App, {
  providers: [
    provideCardon({
      cascade: true,
      plugins: [travelPlugin()],
    }),
  ],
});
```

```css
@import '@cardon/theme-default';
```

```html
<cardon-card [config]="config" (cardClick)="onClick($event)">
  <img cardon-image src="…" alt="" />
  <div cardon-content>Hello Cardon</div>
</cardon-card>
```

## Build config with the fluent API

```ts
import { CardBuilderFactory } from '@cardon/core';

const config = CardBuilderFactory.travelPackage()
  .setMaxWidth('400px')
  .enableHover()
  .build();
```

## Monorepo contributors

```bash
pnpm install
pnpm --filter @cardon/core build
pnpm --filter @cardon/playground start                # interactive Angular studio
pnpm --filter @cardon/playground-react start          # interactive React studio
pnpm --filter @cardon/example-react-standalone start  # minimal example
pnpm --filter @cardon/docs dev
```

See [Playgrounds](/guides/playgrounds/) and [Examples](/guides/examples/).

## Next

- [Core API](/guides/core/)
- [Theming](/guides/theming/)
- [Cascade & breakpoints](/guides/cascade/)
- [Migration from the Angular template](/guides/migration/)
