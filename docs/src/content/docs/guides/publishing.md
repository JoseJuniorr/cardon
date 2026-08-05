---
title: Publishing to npm
description: Version and publish @cardon packages with Changesets.
---

# Publishing to npm

Canonical checklist also lives in the repo root [`PUBLISH.md`](https://github.com/JoseJuniorr/cardon/blob/main/PUBLISH.md).

## Publishable set

| Order | Package |
| --- | --- |
| 1 | `@cardon/core` |
| 2 | `@cardon/theme-default` |
| 3 | `@cardon/plugin-travel`, `@cardon/plugin-experience` |
| 4 | `@cardon/angular`, `@cardon/react` |

Playgrounds, examples, and docs stay private.

## Commands

```bash
pnpm changeset
pnpm version-packages
pnpm publish:dry
# when ready:
pnpm build:publish && pnpm exec changeset publish
```

## Auth

Use `npm login` / a granular token in **user** `~/.npmrc` only. Never commit tokens.

You must own or belong to the npm scope/org `@cardon` before the first publish.
