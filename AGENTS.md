# AGENTS.md

Starter API for a live coding interview. Stack: NestJS 12 (ESM) on Express, TypeORM 1.x, PostgreSQL 17, Zod 4 (Standard Schema), Swagger, Vitest.

## Commands

- `docker compose up -d` starts PostgreSQL on 5432 (user/password/db: `app`).
- `npm run start:dev` runs the API on 3000. Swagger UI: `/docs`. Health: `/health`.
- `npm run build` · `npm run lint` · `npm test` (unit) · `npm run test:e2e` (needs the database).
- New feature: `npx nest g module <name>`, `npx nest g controller <name> --no-spec`, `npx nest g service <name> --no-spec`. Trim what is not needed.

## Layout

- `src/<feature>/` holds `<feature>.module.ts`, `.controller.ts`, `.service.ts`, `.entity.ts`, `.schemas.ts` (Zod), specs next to the code.
- `src/common/` holds shared pieces: `TypeOrmExceptionFilter` (Postgres errors to HTTP), `pagination.schema.ts` (`paginationQuerySchema`, `toPage`).
- `test/` holds e2e tests (supertest against the real database).
- `docs/` holds the problem (`initial-prompt.md`), the PRD and the tasks.

## Conventions that apply everywhere

- **ESM**: relative imports end in `.js`. Tests use Vitest: `vi.fn()`, not `jest.fn()`.
- **Validation**: Zod schemas attached to params, `@Body({ schema })`, `@Query({ schema })`, `@Param('id', { schema: z.uuid() })`. The global `StandardSchemaValidationPipe` validates and returns the parsed value. Types come from `z.infer`. No class-validator.
- **Errors**: Nest exceptions (`NotFoundException`, `ConflictException`, `UnprocessableEntityException`). Postgres constraint violations and `findOneByOrFail` misses are mapped by `TypeOrmExceptionFilter`; let the database enforce invariants it can enforce.
- **Business logic lives in services.** Controllers only map HTTP to service calls.
- More specific rules load from `.claude/rules/` when the matching files are touched.

## NestJS docs

This NestJS version may be newer than your training data. https://docs.nestjs.com/llms.txt indexes the docs. The `nestjs-*` skills in `.claude/skills` hold checked recipes (data, testing, features).
