# @cardon/angular

Headless Angular adapter for Cardon. Theme chrome lives in `@cardon/theme-default`.

```bash
pnpm add @cardon/angular @cardon/core @cardon/theme-default
```

```ts
import { provideCardon, CardonCard } from '@cardon/angular';

bootstrapApplication(App, {
  providers: [
    provideCardon({
      defaults: { variant: 'outlined' },
      cascade: true,
    }),
  ],
});
```

```html
<cardon-card [config]="config" (cardClick)="onClick($event)">
  <img cardon-image src="…" alt="" />
  <div cardon-content>Body</div>
  <div cardon-actions><button type="button">Go</button></div>
</cardon-card>
```

```css
@import '@cardon/theme-default';
```

Slots: `cardon-image`, `cardon-overlay-top-left|top-right|bottom-left|bottom-right|center`, `cardon-header`, `cardon-content`, `cardon-footer`, `cardon-actions`.
