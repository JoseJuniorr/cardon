# React standalone example

Minimal Cardon + React app: provider, theme, one card built with `CardBuilder`.

```bash
pnpm install
pnpm --filter @cardon/core build
pnpm --filter @cardon/react build
pnpm --filter @cardon/example-react-standalone start
```

Open http://127.0.0.1:5174

## What it shows

1. `CardonProvider` with cascade defaults  
2. `@cardon/theme-default` import  
3. Fluent `CardBuilder` → `<CardonCard>` slots  

For the full interactive studio (live controls + generated code), use:

```bash
pnpm --filter @cardon/playground-react start
```
