# wallet-lab

A wallet and transfers API built from an empty folder as a learning project:
TypeScript, Node.js and — from the next step on — NestJS.

> **Status:** early. Today the repo has only the tooling, a raw HTTP server and
> a smoke test.

## Requirements

- Node.js >= 22
- pnpm

## Running

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The server listens on `http://localhost:3000` (override with `PORT`).

```bash
curl -s http://localhost:3000/health
# {"status":"ok"}
```

## Testing

```bash
pnpm test    # run the test suite once
pnpm build   # type-check only (tsc --noEmit)
```

## Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` | Starts the server in watch mode |
| `pnpm test` | Runs the Vitest suite once |
| `pnpm build` | Type-checks the project without emitting files |

## Roadmap

- [x] TypeScript tooling, dev server and smoke test
- [ ] NestJS HTTP layer
- [ ] Users, wallets and deposits on SQLite
- [ ] Atomic transfers
- [ ] Postgres via Docker Compose
- [ ] Idempotent transfers and a single error envelope
- [ ] JWT authentication and ownership checks
- [ ] CI and deploy

## Conventions

- Money is always an integer number of cents. Never floats.
- Errors use a single envelope: `{"error":{"code":"...","message":"..."}}`.
- SQL is written by hand; no ORM.
- Commits follow Conventional Commits.
