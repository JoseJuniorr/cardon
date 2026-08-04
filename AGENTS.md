# Cardon — Agent Handoff

> Framework-agnostic **card layout engine**. Configure any card with a builder; render headlessly in any UI.

This file is the source of truth for agents continuing Cardon work in a dedicated IDE instance.

## Identity & role

Act as cofounder / Principal Engineer / Library Maintainer for **Cardon**:

- Core First, Plugin First, Adapter Driven, Headless by Default
- No business rules duplicated across frameworks
- Theme is optional paint — consumer design systems must win via CSS tokens
- Mirror the successful extraction pattern of sibling project **Archon** (calendar engine), but for cards

## Repo & paths

| Item | Value |
| --- | --- |
| Local path | `/home/josejunior/Área de trabalho/cardon` |
| GitHub | https://github.com/JoseJuniorr/cardon |
| Remote | `git@github.com:JoseJuniorr/cardon.git` |
| Branch | `main` |
| Package manager | pnpm `9.15.9` + Turborepo |
| Sibling inspiration | `/home/josejunior/Área de trabalho/archon` |
| Extraction source | `/home/josejunior/Área de trabalho/template-angular-20-vite-vitest` |

## Current stage (~15%)

**Done / on disk**

- Root monorepo scaffold: `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `tsconfig.base.json`, `.gitignore`, `README.md`
- `@cardon/core` stubs (not yet a real package entry):
  - `packages/core/src/types/index.ts` — config types, `BREAKPOINT_VALUES`, `CARD_SIZE_PRESETS`, `DEFAULT_CARD_CONFIG`
  - `packages/core/src/breakpoint/index.ts` — pure `BreakpointCalculator` (width-in)
  - `packages/core/src/resolve/index.ts` — `resolveCardConfig` with **mobile-first cascade** (default) + `cascade: false` legacy
  - `packages/core/src/style/index.ts` — `resolveCardView` → className + style bags

**Not done**

- `CardBuilder`, factory, named presets
- Plugin API / registry
- Package manifests (`packages/*/package.json`), `tsup`/`vitest`, barrel `src/index.ts`
- `@cardon/angular`, `@cardon/react`
- `@cardon/theme-default` (CSS vars `--cardon-*`)
- DI / `provideCardon` / config tokens
- Docs (Starlight), playgrounds, examples
- Plugins travel / experience
- CI, changesets, publish

Git history on `main`: empty init + scaffold commit with core stubs.

## Extraction source (template)

Primary source of truth in the Angular template:

- `src/app/shared/components/card-wrapper/` — `CardWrapper`, models, `CardBuilder`, factory, presets, SCSS
- `src/app/shared/utils/breakpoint-calculator/`
- `src/app/shared/services/breakpoint.service.ts` (RxJS bridge — Angular-only)
- Demos: `travel-package-card`, `experience-location-card`, `card-layout-playground`
- Legacy `card-component/*` — **do not extract** (Material wrappers; CardWrapper is SoT)

### Critical behavioral notes

1. **Template responsive merge = exact breakpoint key only.** Cardon core already improves this with cascade `xs→active`. Keep cascade as default; document `cascade: false` for parity.
2. **Two breakpoint scales in the template** — JS cards use 600/960/1280/1920; SCSS mixins use 767/768/1024/1440. Unify on injectable JS map for resolution; SCSS is optional theme helper.
3. **Material coupling** — template uses `mat-card`. Cardon host must be headless (`div` + slots); chrome comes from theme package.
4. **No DI tokens in template** — Cardon should add `provideCardon({ defaults, breakpoints, cascade, plugins })`.
5. **Size presets** exist in template but were unused in `CardWrapper`; Cardon `resolveCardView` already applies `size.preset`.
6. **SSR** — never read `window` in core; adapter passes `width`.

## Target package map

```text
@cardon/core              types, builder, breakpoints, resolve, plugin API
@cardon/plugin-travel     travel preset + DTOs / recipes (no closed UI)
@cardon/plugin-experience experience preset + BadgeFactory
@cardon/angular           <cardon-card> headless + provideCardon* + viewport bridge
@cardon/react             same headless contract
@cardon/theme-default     CSS vars + default chrome (no Material)
@cardon/docs              Starlight — guides, API, theming, migration
apps/playground-angular   living showcase (port card-layout-playground)
apps/playground-react     mirror
examples/*                minimal per-framework snippets
```

Workspace globs already include `packages/*`, `packages/themes/*`, `apps/*`.

## Theming contract (non-negotiable)

- Namespace `--cardon-*` (radius, shadow, outline, gap, colors, focus, overlays)
- Stable class hooks: `cardon-card`, `cardon-card--layout-*`, `--variant-*`, interaction flags
- Consumer design system overrides tokens at `:root` / scope — theme-default is only a starting paint
- Variants `raised | outlined | filled` are semantic, not Material APIs

## Config merge order

```text
CARDON_DEFAULTS (DI) → builder/preset → local input → responsive patches (cascade)
```

## Delivery order (approved)

1. Finish `@cardon/core` — package.json, index barrel, CardBuilder, factory, presets, plugin registry, Vitest
2. `@cardon/theme-default` — CSS vars + layout chrome (port without Material)
3. `@cardon/angular` — headless host + `provideCardon` + breakpoint bridge
4. Playground Angular — port of card-layout-playground
5. Plugins travel/experience + showcase sections
6. Docs Starlight (complete)
7. `@cardon/react` + playground
8. Examples + CI + publish-ready

## Slot convention (headless)

| Slot | Purpose |
| --- | --- |
| `image` | Media |
| `overlay-top-left/right`, `overlay-bottom-left/right`, `overlay-center` | Overlays on image |
| `header`, `content`, `footer`, `actions` | Body regions |

Angular maps these via content projection attribute selectors; React via named children/slots.

## Bootstrap prompt (paste in a new dedicated chat)

```text
Continue Cardon at /home/josejunior/Área de trabalho/cardon.
Read AGENTS.md and .cursor/rules/ first — they are the handoff.
Repo: https://github.com/JoseJuniorr/cardon
Source template: ../template-angular-20-vite-vitest (card-wrapper system).
Sibling pattern reference: ../archon.

Current stage: ~15% — core stubs only (types, BreakpointCalculator, resolveCardConfig cascade, resolveCardView).
Start delivery order step 1: finish @cardon/core (package entry, CardBuilder, factory, presets, plugin API, tests).
Do not invent Material coupling. Theme must be CSS-token based for consumer design systems.
```

## Related transcripts

- Archon origin + Cardon kickoff: [Archon/Cardon conversation](81363369-fec7-47ac-8073-e16f5ed512e2)
- Cards system map (explore): agent `3b261d95-eeb0-4b7f-836a-1e97c352b7ff`

## Working rules

- Commit / push only when the user asks
- Prefer pnpm + turbo filters matching package names
- Keep core free of DOM, Angular, React, Material
- Portuguese OK for user communication; code/docs/API in English
- When unsure, prefer Archon monorepo conventions over inventing new ones
