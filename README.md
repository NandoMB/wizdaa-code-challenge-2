# Interview API

NestJS 12 (Express) · TypeORM · PostgreSQL 17 · Zod 4 · Swagger · Vitest · Claude Code workflow

## Run

```bash
cp .env.example .env
docker compose up -d        # PostgreSQL on localhost:5432
npm ci                      # exact versions from package-lock.json
npm run start:dev           # http://localhost:3000
```

- Health check (pings the database): http://localhost:3000/health
- Swagger UI (generated from the Zod schemas): http://localhost:3000/docs

## Test

```bash
npm test            # unit
npm run test:e2e    # e2e against the real database
```

## What is already wired

- Config from `.env`, TypeORM on PostgreSQL with `autoLoadEntities` (`synchronize` on for this throwaway database)
- Zod 4 validation through Nest's `StandardSchemaValidationPipe`; Swagger reads the same schemas
- `TypeOrmExceptionFilter`: constraint violations become 409/422/400, `findOneByOrFail` misses become 404
- Pagination helpers (`src/common/schemas/pagination.schema.ts`)
- e2e helpers (`test/utils/test-app.ts`): `createTestApp()`, `truncate()`

## AI workflow (Claude Code)

| Step | Command | Output |
|---|---|---|
| Write the problem | edit `docs/initial-prompt.md` | |
| Clarify, only what matters | `/grill` | `docs/PRD.md` |
| Split into vertical slices | `/to-tasks` | `docs/tasks/*.md` |
| Build one slice, review, commit | `/implement 001` (or `next`) | code, tests, one commit |

- `CLAUDE.md` / `AGENTS.md`: stack, commands, conventions.
- `.claude/rules/`: rules that load only when matching files are touched (entities, API, services, tests).
- `.claude/agents/reviewer.md`: reviews each diff against the PRD and the rules before the commit.
- `.claude/hooks/verify.mjs` (Stop hook): when code changed, type-checks and runs unit tests before Claude finishes a turn.
