---
title: React
description: CardonProvider and headless CardonCard for React.
---

## Install

```bash
pnpm add @cardon/react @cardon/core @cardon/theme-default
```

```css
@import '@cardon/theme-default';
```

## Provider

```tsx
import { CardonProvider, CardonCard } from '@cardon/react';
import { travelPlugin } from '@cardon/plugin-travel';

<CardonProvider options={{ cascade: true, plugins: [travelPlugin()] }}>
  <App />
</CardonProvider>
```

## CardonCard slots

Named props map to the same regions as Angular attribute slots:

```tsx
<CardonCard
  config={config}
  image={<img src="…" alt="" />}
  overlayTopLeft={<span>Badge</span>}
  header={<strong>Title</strong>}
  content={<p>Body</p>}
  footer={<span>Price</span>}
  actions={<button type="button">Go</button>}
  onCardClick={() => {}}
/>
```

Width resolution mirrors Angular: explicit `width` prop → provider viewport → SSR `initialWidth`.

## Playground

```bash
pnpm --filter @cardon/playground-react start
```
