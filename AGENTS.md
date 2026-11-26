# AGENTS.md

wallet-lab is a learning project: a wallet and transfers API built from an empty
folder. Treat it as a teaching repo, not a product.

## This is a learning repo

- The learner writes the code. Do not implement exercises for him.
- Prefer questions, pointers to official docs and small hints over patches.
- Reference solutions live in local branches `ref/NN` and are never pushed.
- `docs/` is local only (spec, plan, session notes) and is gitignored.

## Commands

```bash
pnpm install
pnpm dev      # tsx watch src/server.ts, http://localhost:3000
pnpm test     # vitest run
pnpm build    # tsc --noEmit
```

## Stack

- Node.js >= 22, pnpm, TypeScript `strict`
- ESM (`"type": "module"`) until NestJS arrives; the Nest step switches the
  project to CommonJS and enables decorators.
- Vitest for tests.
- SQLite via better-sqlite3, then Postgres 16 via Docker Compose.
- NestJS from the HTTP layer step on.

## Git workflow

- `main` is always green. Run `pnpm test && pnpm build` before merging.
- One short-lived branch per task: `feat/<task>`, `fix/<topic>`, `chore/<topic>`.
- Open a PR to `main`, review your own diff, then squash merge and delete the
  branch. PR descriptions follow `.github/PULL_REQUEST_TEMPLATE.md`.
- Tag milestones: `v0.1.0` when the portfolio minimum ships.
- Reference solution branches `ref/NN` stay local and are never pushed.

## Conventions

- Money is an integer number of cents; reject floats and fractional values.
- Dates are ISO-8601 UTC strings.
- API errors: `{"error":{"code":"...","message":"..."}}` with stable codes such
  as `validation_error`, `not_found`, `insufficient_funds`.
- Identifiers and commits in English; conversation in Portuguese.
- Conventional Commits, small commits.
- No secrets in the repo; `.env` is ignored and `.env.example` is committed.
