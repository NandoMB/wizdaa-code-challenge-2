---
paths:
  - "src/**/*.controller.ts"
  - "src/**/*.schemas.ts"
---

# HTTP API (controllers and Zod schemas)

- Schemas live in `<feature>.schemas.ts`: `export const createXSchema = z.object({...}).strict()` and `export type CreateX = z.infer<typeof createXSchema>`. `.strict()` rejects unknown fields. Update schemas: `createXSchema.partial()` and refine that at least one field is present when that matters.
- Attach schemas to params: `@Body({ schema: createXSchema }) dto: CreateX`, `@Query({ schema }) q`, `@Param('id', { schema: z.uuid() }) id: string`. Query strings are strings: use `z.coerce.number()`, `z.coerce.date()`, `z.enum([...])`.
- Zod 4 API: top-level formats `z.email()`, `z.uuid()`, `z.iso.datetime()`, `z.int()`; custom message with `{ error: '...' }`.
- Lists: always paginated. Query: `limit` (`z.coerce.number().int().min(1).max(100).default(20)`) and `offset` (`z.coerce.number().int().min(0).default(0)`), in the feature's schema. Return `{ items, total, limit, offset }`.
- Status codes: `POST` create 201 · read 200 · `DELETE` 204 (`@HttpCode(204)`) · invalid input 400 · missing 404 · duplicate or state conflict 409 · valid input that breaks a business rule 422. Action endpoints (`POST /orders/:id/cancel`) return 200 with the updated resource.
- Idempotency for operations that create money movements or side effects: accept an `Idempotency-Key` header, store it with a unique constraint, and return the original result on replay.
- Controllers stay thin: parse, call one service method, return. No repository access in controllers.
- Decorate controllers with `@ApiTags('<feature>')`. Never return internal columns (password hashes, internal flags).
