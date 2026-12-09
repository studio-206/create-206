# AGENTS.md

## What this repo is

`create-206-app` — a CLI (fork of Next.js `create-next-app`) that scaffolds Studio 206 projects. The repo contains two distinct things:

1. **The CLI** (root: `index.ts`, `create-app.ts`, `helpers/`) — TypeScript, bundled with `@vercel/ncc` into `dist/index.js` (the npm `bin`). Only `dist` is published.
2. **The templates** (`templates/<slug>/`) — each is a standalone pnpm + Turborepo monorepo (`apps/*`, `packages/*`). They are excluded from the root `tsconfig.json` and have their own `package.json`, lockfile, lint and build scripts.

## How templates reach users

The CLI does **not** ship templates in the npm package. At runtime it downloads a tarball of `github.com/studio-206/create-206` (branch from `--branch`, default `main`) and extracts `templates/<name>` (`helpers/examples.ts`), then runs `pnpm install` and `git init` in the new project. Consequences:

- Template changes take effect for users once pushed to `main` — no npm publish needed.
- CLI changes (prompts, flags, logic) require a version bump + `npm publish`.
- To test an unmerged template: push the branch, then `npx create-206-app --branch <branch>`.
- `--template` also accepts an arbitrary GitHub URL (`--template-path` for branch names containing `/`).

The interactive template list is hard-coded in `index.ts` (`run()` → `prompts` choices). Adding a template means: create `templates/<slug>/`, add it to the prompt choices in `index.ts`, and add it to `templateSlugs` in `shared/tools/constants.mts` if it should receive shared config.

## Shared config across templates

`shared/src/` holds files duplicated into every template (`eslint-config-studio-206` package, `.prettierrc`). Edit them in `shared/src/`, then sync with:

```bash
pnpm copy-eslint-config
pnpm copy-prettierrc
```

These overwrite the copies in each slug listed in `shared/tools/constants.mts`. The scripts are `.mts` files run directly by Node's type stripping (no ts-node).

## Commands (root / CLI)

Requires Node.js >= 22.22 (`engines`).

```bash
pnpm i                 # install
pnpm dev               # ncc watch build -> dist/
pnpm build             # minified production build -> dist/
pnpm lint              # ESLint 10 flat config (eslint.config.mjs)
pnpm check-types       # tsc --noEmit
pnpm format            # prettier
npm link               # expose `create-206-app` globally for local testing
pnpm test-script       # rm -rf my-app, build, run dist/index.js (scaffolds into ./my-app, gitignored)
```

There is no test suite. Verify CLI changes by building and scaffolding each template.

The CLI deliberately uses Node built-ins instead of dependencies: `fetch` (downloads), `util.parseArgs` (flags), `util.styleText` (colours), `helpers/retry.ts` (retries). Everything is a devDependency because ncc bundles it into `dist/index.js`.

## Commands (inside a template)

Run from `templates/<slug>/` (or a scaffolded project): `pnpm dev` (loads root `.env` via dotenv-cli), `pnpm build`, `pnpm lint`, `pnpm check-types`, `pnpm format`. Husky + lint-staged run on commit in generated projects.

## Publishing

Bump `version` in `package.json`, then `npm publish` from root (`prepublishOnly` runs the build). Requires publish rights in the `studio206` npm org.

## Conventions

- Root code style: Prettier (`.prettierrc`: double quotes, trailing commas, printWidth 100, `arrowParens: avoid`) and ESLint (2-space indent, double quotes, unix line endings).
- Package manager for scaffolded projects is hard-coded to `pnpm` in `create-app.ts`.
