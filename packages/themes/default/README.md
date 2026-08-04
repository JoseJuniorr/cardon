# @cardon/theme-default

Default paint for Cardon hosts. CSS tokens (`--cardon-*`) + layout chrome.
No Material. Consumer design systems override tokens at `:root` or a scope.

```bash
pnpm add @cardon/theme-default
```

```css
@import '@cardon/theme-default';
```

Or import pieces:

```css
@import '@cardon/theme-default/tokens';
@import '@cardon/theme-default/card';
```

Stable hooks (from `@cardon/core` `resolveCardView`):

- Root: `.cardon-card`
- Layout: `.cardon-card--layout-*`
- Variant: `.cardon-card--variant-raised|outlined|filled`
- Interaction: `--clickable`, `--hoverable`, `--disabled`, `--selected`, `--hovered`, `--focused`
