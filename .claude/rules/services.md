---
paths:
  - "src/**/*.service.ts"
---

# Services (business logic and data access)

- Inject repositories with `@InjectRepository(Entity) private readonly repo: Repository<Entity>` and `DataSource` when a transaction is needed.
- **Check-then-write goes in one transaction with a lock.** Read the rows you are about to change with `lock: { mode: 'pessimistic_write' }` inside `this.dataSource.transaction(async (manager) => { ... })`, and use `manager` (`manager.getRepository(X)`, `manager.findOne(X, ...)`) everywhere inside, never the injected repository.
- Lock several rows in a stable order (sorted by id) to avoid deadlocks, e.g. both wallets of a transfer.
- Prefer a database constraint over a check in code when it can express the rule (unique, check, exclusion constraint for overlapping ranges). The check in code gives a nice message; the constraint gives correctness under concurrency.
- Atomic counters: `repo.increment` / `decrement`, or `UPDATE ... SET x = x - :n WHERE id = :id AND x >= :n` with a query builder and check `affected`. Never read, add in JS, then save.
- Updates and deletes: `repo.update(where, changes)` / `repo.delete(where)` and throw `NotFoundException` when `affected === 0`. Avoid load-then-`save()` for plain updates.
- Lists: `findAndCount({ where, order, take, skip })` with a deterministic `order` (add `id` as a tiebreaker).
- No N+1: load what you return in one query (`relations: { ... }` or a query builder join).
- Throw Nest HTTP exceptions with a clear message for business rule failures (`UnprocessableEntityException('Insufficient balance')`).
