# AGENTS.md

`@taeyoon0137/configs` is one npm package that ships shared Biome, Commitlint, lint-staged, Remark and TypeScript configs, plus the branch strategy and workflows behind them. This file is also published with the package.

## Using the package in another project

1. Install `@taeyoon0137/configs` and only the tools the project uses.
2. Extend the exports listed in `package.json`. Usage for each one is in the [README](https://github.com/taeyoon0137/configs#readme).
3. Follow [docs/WORKFLOW.md](docs/WORKFLOW.md) for branches, pull requests and releases. It also covers projects that do not use Node.js.
4. Keep project-specific rules in that project. Do not copy these configs into it.

The rest of this file applies only to this repository.

## Working on this repository

- Branch from `develop`, open pull requests into `develop`, and never push to `main`.
- Install with `pnpm install`. Run `pnpm format`, `pnpm lint` and `pnpm test` before a pull request.
- `test/configs.test.js` packs the package and uses it from a temporary project. Extend its fixtures when a rule changes.
- Add a changeset with `pnpm changeset` when the published package changes. Write it in English.
- Publishing, tagging and version changes happen only through the workflows, and only when the owner asks.

## Where things live

- `configs/<tool>/` holds each config. A new file needs an entry in `exports` of `package.json`.
- `configs/biome/rules/` holds Biome JavaScript plugins. That API is a Developer Preview and can only report, not fix. Keep plugins out of `base.json` so that projects opt in through `biome/comments`.
- `.github/workflows/policy.yml` is called by other repositories. Treat its inputs as public API.
- `README.md` and `resources/readme-hero.svg` are generated. Edit `resources/README.preset.md`, then run `pnpm readme:update`.
- `CLAUDE.md` is a symbolic link to this file.

## Conventions

- Source files open with the license header, and doc comments open with a `### Name` heading. `pnpm lint` checks both.
- Write code, commits, pull requests and this file in English. Write the README and `docs/` in Korean.
- Pin GitHub Actions to a commit SHA and keep the version in a comment.
- Never commit secrets, and never add attribution or generated-by labels.

## Related repositories

Refer to these when their subject comes up. Link to them instead of copying their content.

- [readme-md](https://github.com/taeyoon0137/readme-md): README generation system
- [agents-md](https://github.com/taeyoon0137/agents-md): structure of agent instructions
- [design](https://github.com/taeyoon0137/design): design guidelines for user interfaces
