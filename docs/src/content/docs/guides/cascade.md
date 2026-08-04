---
title: Cascade & breakpoints
description: Mobile-first xs→active merge vs legacy exact-key behavior.
---

## Breakpoint map (JS)

| Name | Value | Band |
| --- | --- | --- |
| `xs` | 0 | `< 600` |
| `sm` | 600 | `600–959` |
| `md` | 960 | `960–1279` |
| `lg` | 1280 | `1280–1919` |
| `xl` | 1920 | `≥ 1920` |

`BreakpointCalculator.fromWidth(width)` is pure — adapters pass width (never `window` in core).

## Cascade (default)

At width `1000` (`md`), Cardon merges patches in order:

```text
base → breakpoints.xs → breakpoints.sm → breakpoints.md
```

Later keys win.

## Legacy exact match

```ts
resolveCardConfig(config, { width: 1000, cascade: false });
```

Only `breakpoints.md` applies (template `CardWrapper` parity). Missing key → no responsive patch.

## Example

```ts
const config = new CardBuilder()
  .setLayout('image-left')
  .addBreakpoint('xs', { layout: 'image-top', imageHeight: '200px' })
  .addBreakpoint('sm', { layout: 'image-left', imageWidth: '40%' })
  .build();
```

With cascade, `md+` keeps the last applicable horizontal patch from `sm` plus base fields.
