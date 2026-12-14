---
paths:
  - "test/**/*.ts"
---

# Tests (Vitest)

- All tests live in `test/`, never in `src/`. Unit tests (`*.spec.ts`) mirror the `src/` path of the code they cover.
- Vitest globals: `describe`, `it`, `expect`, `vi`. Mocks with `vi.fn()` / `vi.spyOn()`.
- One test per business rule in the PRD (BR-n) at least, named after the rule: `it('rejects a transfer when the balance is insufficient (BR-2)')`.
- Prefer e2e tests (`test/*.e2e-spec.ts`, supertest, real Postgres) for rules that depend on the database: constraints, transactions, concurrency, pagination. Unit tests for pure logic.
- e2e setup: `app = await createTestApp()` in `beforeAll` and `await truncate(app, 'wallet', ...)` in `beforeEach` (both from `test/utils/test-app.ts`; same global setup as `main.ts`). e2e files run one at a time because they share the database.
- Concurrency rule: fire the requests together with `Promise.all` and assert the invariant afterwards (e.g. final balance never negative, only one booking created).
- Assert status codes and the fields that matter, not whole bodies.
