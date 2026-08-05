# Angular standalone example

Minimal wiring for `@cardon/angular` — copy these snippets into a standalone Angular 20 app.

## Install

```bash
pnpm add @cardon/core @cardon/angular @cardon/theme-default
```

## `app.config.ts`

```ts
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideCardon } from '@cardon/angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideCardon({
      cascade: true,
      defaults: { variant: 'outlined' },
    }),
  ],
};
```

## Global styles

```css
@import '@cardon/theme-default';
```

## Component

See [`src/app.example.ts`](./src/app.example.ts) and [`src/app.example.html`](./src/app.example.html).

## Run the living demos

```bash
pnpm --filter @cardon/playground start          # interactive Angular studio
pnpm --filter @cardon/example-react-standalone start
```
