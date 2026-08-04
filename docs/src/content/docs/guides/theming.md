---
title: Theming
description: Override --cardon-* tokens; theme-default is optional paint.
---

Cardon never couples to Material. Variants `raised | outlined | filled` are semantic.

## Import

```css
@import '@cardon/theme-default';
```

Or pieces:

```css
@import '@cardon/theme-default/tokens';
@import '@cardon/theme-default/card';
```

## Override tokens

```css
:root {
  --cardon-radius: 8px;
  --cardon-focus-color: #2563eb;
  --cardon-shadow: 0 8px 24px rgb(15 23 42 / 0.12);
  --cardon-surface: #ffffff;
}
```

Scope with `.cardon-theme-default` or `[data-cardon-theme='dark']`.

## Class hooks

| Hook | Meaning |
| --- | --- |
| `.cardon-card` | Root |
| `.cardon-card--layout-*` | Layout mode |
| `.cardon-card--variant-*` | raised / outlined / filled |
| `.cardon-card--fit-*` | object-fit |
| `--clickable` / `--hoverable` / `--disabled` / `--selected` | Interaction |
| `--hovered` / `--focused` | Transient state |

Structural BEM slots (`cardon-card__image`, `__body`, `__overlay-slot`, …) are stable for custom themes.
