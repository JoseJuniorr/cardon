# Bootstrap — dedicated IDE agent

Open this folder as the workspace:

`/home/josejunior/Área de trabalho/cardon`

Then paste the prompt below in a **new Agent chat**.

---

Continue Cardon at `/home/josejunior/Área de trabalho/cardon`.

Read `AGENTS.md` and `.cursor/rules/` first — they are the full handoff.

- Repo: https://github.com/JoseJuniorr/cardon (`git@github.com:JoseJuniorr/cardon.git`)
- Source template: `/home/josejunior/Área de trabalho/template-angular-20-vite-vitest` (`card-wrapper/`)
- Sibling pattern: `/home/josejunior/Área de trabalho/archon`

**Stage:** ~15%. On disk: monorepo root + `@cardon/core` stubs (`types`, `BreakpointCalculator`, `resolveCardConfig` cascade, `resolveCardView`). Missing: builder, plugins, package entries, angular/react, theme, docs, playgrounds.

**Start now:** delivery step 1 — finish `@cardon/core` (package.json, barrel, CardBuilder, factory, presets, plugin API, Vitest). Extract from the template card-wrapper; improve cascade (already default); no Material; theming must stay CSS-token based for consumer design systems.

Do not commit/push unless asked.
