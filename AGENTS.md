# AGENTS.md

Starter API for a live coding interview. Stack: NestJS 12 (ESM) on Express, TypeORM 1.x, PostgreSQL 17, Zod 4 (Standard Schema), Swagger, Vitest.

## Commands

- `docker compose up -d` starts PostgreSQL on 5432 (user/password/db: `app`).
- `npm run start:dev` runs the API on 3000. Swagger UI: `/docs`. Health: `/health`.
- `npm run build` · `npm run lint` · `npm test` (unit) · `npm run test:e2e` (needs the database).
- New feature: `npx nest g module <name>`, `npx nest g controller <name> --no-spec`, `npx nest g service <name> --no-spec`. Trim what is not needed.

## Layout

- `src/<feature>/` holds `<feature>.module.ts`, `.controller.ts`, `.service.ts`, `.entity.ts`, `.schemas.ts` (Zod). Production code only: no tests, mocks or fixtures in `src/`.
- No `src/common/` folder: code lives in the feature that uses it.
- `test/` holds every test: e2e (`test/*.e2e-spec.ts`, supertest against the real database) and unit (`*.spec.ts`, mirroring the `src/` path, e.g. `test/<feature>/`).
- `docs/` holds the problem (`initial-prompt.md`), the PRD and the tasks.

## Conventions that apply everywhere

- **ESM**: relative imports end in `.js`. Tests use Vitest: `vi.fn()`, not `jest.fn()`.
- **Validation**: Zod schemas attached to params, `@Body({ schema })`, `@Query({ schema })`, `@Param('id', { schema: z.uuid() })`. The global `StandardSchemaValidationPipe` validates and returns the parsed value. Types come from `z.infer`. No class-validator.
- **Errors**: Nest exceptions (`NotFoundException`, `ConflictException`, `UnprocessableEntityException`). Let the database enforce invariants it can enforce. Nothing maps database errors globally, so an unhandled one is a 500: in the service, catch `QueryFailedError` and translate the expected `driverError.code` (`23505` unique and `23P01` exclusion to 409, `23514` check to 422), and rethrow the rest. Use `findOneBy` plus `NotFoundException`, not `findOneByOrFail`.
- **Business logic lives in services.** Controllers only map HTTP to service calls.
- More specific rules load from `.claude/rules/` when the matching files are touched.

## NestJS docs

This NestJS version may be newer than your training data. https://docs.nestjs.com/llms.txt indexes the docs. The `nestjs-*` skills in `.claude/skills` hold checked recipes (data, testing, features).
