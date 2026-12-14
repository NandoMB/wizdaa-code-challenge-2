---
name: to-tasks
description: Splits docs/PRD.md into a few vertical-slice task files in docs/tasks/, each small, testable and tied to business rules.
disable-model-invocation: true
---

# /to-tasks

Read `docs/PRD.md` and the repo layout. Write one file per task in `docs/tasks/`, plus an index. Each task file is the spec for that slice, so make it precise enough that `/implement` needs nothing else.

## How to split

- **3 to 6 tasks.** The whole set must fit about 30 minutes of implementation.
- **Vertical slices**: each task leaves the app building, running and tested. Never "all entities", then "all services", then "all tests".
- Usual order: 001 module + entity + create/read endpoints; then one task per business capability (BR-n); the riskiest rule (concurrency, money, overlap) gets its own task with its own test; then lists/filters.
- Mark a task `parallel-safe: yes` only if it touches no file another pending task touches (shared modules like `app.module.ts` count).

## Files

`docs/tasks/README.md`:

```markdown
# Tasks
| Id | Task | Covers | Depends on | Parallel-safe | Status |
|----|------|--------|------------|---------------|--------|
| 001 | ... | BR-1, POST /x | - | no | todo |
```

`docs/tasks/<id>-<slug>.md` (ids `001`, `002`, ...; slug in kebab-case):

```markdown
# <id> <title>

Status: todo
Covers: BR-n, <endpoints>
Depends on: <ids or ->
Parallel-safe: yes|no

## Goal
<one or two sentences>

## Changes
- `src/...` what to add or change

## Acceptance criteria
- [ ] <observable behavior, e.g. "POST /wallets/transfer returns 422 when balance is insufficient">

## Tests
- <test file>: <cases, each naming the BR it covers>
```

## Hand off

Reply with the index table only, and "next: /implement 001".
