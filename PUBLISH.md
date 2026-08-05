# Publishing Cardon to npm

**Scope:** `@cardon` (create an npm org or use a user scope you control).

npm is the public distribution channel for libraries. Docs and playgrounds are separate static sites (Netlify / Cloudflare / Vercel).

## Prerequisites

1. npm account with rights to publish `@cardon/*`  
   - Create org: https://www.npmjs.com/org/create → name `cardon`  
   - Or publish under your user if you own the `@cardon` scope
2. Logged in locally (`npm whoami`). Prefer a **granular access token** with publish rights.
3. Auth only in **user** `~/.npmrc` — never commit tokens.

```bash
npm login
# or: npm config set //registry.npmjs.org/:_authToken=YOUR_TOKEN
```

4. Green CI locally:

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm build
```

## Publishable packages (v0.1)

| Order | Package | Role |
| --- | --- | --- |
| 1 | `@cardon/core` | Engine |
| 2 | `@cardon/theme-default` | CSS tokens + chrome |
| 3 | `@cardon/plugin-travel`, `@cardon/plugin-experience` | Domain plugins |
| 4 | `@cardon/angular`, `@cardon/react` | Framework hosts |

**Not published** (`private: true`): playgrounds, examples, docs, root workspace.

## Changeset workflow

An initial changeset is already in `.changeset/initial-public-release.md` (bumps `0.0.0` → `0.1.0`).

```bash
# Apply version bumps + generate CHANGELOGs
pnpm version-packages

# Review + commit version files
git add -A && git commit -m "chore: release 0.1.0"

# Dry-run (no registry write)
pnpm publish:dry

# When ready — real publish
pnpm build && pnpm exec changeset publish
```

Then `git push` + push tags if Changesets created any (`git push --follow-tags`).

## Dry-run only

```bash
pnpm publish:dry
```

Inspect packed file lists — each tarball must include `dist` (or `src` for theme), `README.md`, and `LICENSE`.

## After first publish — consumers

```bash
pnpm add @cardon/core @cardon/theme-default @cardon/angular
# or
pnpm add @cardon/core @cardon/theme-default @cardon/react
```

Optional:

```bash
pnpm add @cardon/plugin-travel @cardon/plugin-experience
```

## Checklist before the first real publish

- [ ] npm org/scope `@cardon` exists and you can publish
- [ ] `npm whoami` works
- [ ] `pnpm version-packages` applied (packages at `0.1.0`)
- [ ] `pnpm publish:dry` looks correct
- [ ] README/homepage/repository fields are accurate
- [ ] You intentionally want a **public** `0.1.0` (or use a prerelease tag)

## Notes

- Monorepo deps use `workspace:^`; pnpm rewrites them to semver on publish.
- Do **not** commit npm tokens.
- Updating `homepage` in git alone does not update the npm website — publish a new version.
