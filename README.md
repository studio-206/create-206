# Create 206 App.

This is a custom fork from Next.js `create-next-app`. We've fined tuned it to building applications with our preferred application stack at https://studio206.dev.

You can see the templates we use in [./templates](https://github.com/studio-206/create-206/tree/main/templates)

- `default`
  - Standard Bare Bones Next.js App.
  - Choose between App / Pages router.
- `with-sanity` (coming soon)
  - Choose between App/Pages router
  - Generic Sanity Setup
- `with-sanity-shopify` (coming soon)
  - Choose between App/Pages router
  - Generic Sanity Setup
  - Shopify Integration

## CLI Options

```bash
  npx create-206-app --help
```

## Running locally

Requires Node.js >= 22.22 and pnpm.

1. Clone the repo:

```bash
git clone git@github.com:studio-206/create-206.git
```

2. Install deps:

```bash
pnpm i
```

3. To install locally, you can run in the directory root.

```bash
npm link
```

- Now you can run `npx create-206-app` - this is the bin script defined in `package.json`
- Confirm this is installed globally by running `npm ls -g`, you _should_ see `create-206-app` in the list.
- Run `pnpm dev` to watch for changes.
- Run `pnpm lint` and `pnpm check-types` before opening a PR.

## Editing templates

When editing a template you may want to test the changes locally. To do this, you can run the following command:

```bash
npx create-206-app --branch <branch-with-changes>
```

This downloads and runs the template from the specified branch, rather than main.

## Updating Shared Config.

Shared code that is used across multiple templates is kept in the `./shared` directory, this is if a package or app needs to be copied to multiple templates, see `./shared/tools/copy-eslint-config.mts` for example. It takes `eslint-config-studio-206` and copies the directory to each template as the code does not change for these.

- Run `pnpm copy-eslint-config` to run.
- Run `pnpm copy-prettierrc` to run.

## Publishing updates

1. Bump `version` in `package.json` on `main` and commit it as "bumped version to X". Check the version isn't already on npm first: `npm view create-206-app versions`.
2. Run `npm publish` in the root folder (`prepublishOnly` builds `dist/`). Make sure to have all the publishing rights in the [studio206 npm org](https://www.npmjs.com/org/studio206).
3. Create a GitHub release `vX` on the commit you published, with short notes. Put breaking changes first.
4. If a version goes out by mistake, deprecate it with `npm deprecate create-206-app@X "<reason>"`. Unpublishing usually isn't allowed, and a version number can never be reused.
