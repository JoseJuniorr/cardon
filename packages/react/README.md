# @cardon/react

Headless React adapter for Cardon. Theme chrome lives in `@cardon/theme-default`.

```bash
pnpm add @cardon/react @cardon/core @cardon/theme-default
```

```tsx
import { CardonProvider, CardonCard } from '@cardon/react';
import { CardBuilderFactory } from '@cardon/core';

const config = CardBuilderFactory.horizontal().build();

export function App() {
  return (
    <CardonProvider options={{ cascade: true }}>
      <CardonCard
        config={config}
        image={<img src="…" alt="" />}
        content={<p>Body</p>}
        onCardClick={() => console.log('clicked')}
      />
    </CardonProvider>
  );
}
```

```css
@import '@cardon/theme-default';
```
