---
title: Angular
description: Headless cardon-card, provideCardon, and viewport bridge.
---

## provideCardon

```ts
import { provideCardon } from '@cardon/angular';
import { experiencePlugin } from '@cardon/plugin-experience';
import { travelPlugin } from '@cardon/plugin-travel';

provideCardon({
  defaults: { variant: 'raised' },
  cascade: true,
  initialWidth: 1024, // SSR fallback
  trackViewport: true,
  plugins: [travelPlugin(), experiencePlugin()],
});
```

Tokens: `CARDON_OPTIONS`, `CARDON_PLUGIN_REGISTRY`, plus injectable `CardonViewport`.

## cardon-card

```html
<cardon-card
  [config]="config"
  [width]="overrideWidth"
  (cardClick)="onClick($event)"
  (cardHover)="onHover($event)"
  (cardFocus)="onFocus($event)"
  (cardBlur)="onBlur($event)"
>
  <img cardon-image src="…" alt="" />
  <div cardon-overlay-top-left>Badge</div>
  <div cardon-header>Title</div>
  <div cardon-content>Body</div>
  <div cardon-footer>Price</div>
  <div cardon-actions><button type="button">Go</button></div>
</cardon-card>
```

### Slot attributes

| Attribute | Purpose |
| --- | --- |
| `cardon-image` | Media |
| `cardon-overlay-top-left/right` | Image overlays |
| `cardon-overlay-bottom-left/right` | Image overlays |
| `cardon-overlay-center` | Centered overlay |
| `cardon-header` / `content` / `footer` / `actions` | Body regions |

Import theme chrome separately — the host is headless:

```css
@import '@cardon/theme-default';
```

## Width resolution

1. Explicit `[width]` input (tests / controlled layout)
2. `CardonViewport.width` from resize listener
3. `initialWidth` / `1024` when `window` is unavailable
