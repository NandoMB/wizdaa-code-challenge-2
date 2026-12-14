---
name: grill
description: Reads docs/initial-prompt.md, asks only the questions that change the design (all at once, each with a recommended answer), then writes docs/PRD.md.
disable-model-invocation: true
---

# /grill

Goal: turn the problem in `docs/initial-prompt.md` into `docs/PRD.md` in about five minutes. The user is in a live interview, so every question must earn its place.

## 1. Read

Read `docs/initial-prompt.md`, `CLAUDE.md` and `AGENTS.md`. Conventions already set there (stack, validation, error codes, pagination, ids, money) are decided: never ask about them.

## 2. Ask, once

List what is unclear, then keep only questions whose answer changes the data model, an endpoint, a business rule, or how concurrency is handled. Drop anything with an obvious default. Ask at most **5** questions, fewer if the prompt is clear. Zero is fine: say so and go straight to step 3.

Good questions are about:
- an ambiguity in the rules (what happens on cancel, on duplicate, at the boundary, partial updates);
- a trade-off the user should own (lock vs constraint vs optimistic version, soft vs hard delete, sync vs async);
- an edge case the prompt does not mention (concurrent requests, idempotent retries, time zones, empty states, limits).

Format each question as: the question · your recommended answer · why, in one line. Use the AskUserQuestion tool when it is available (recommended option first, labelled "(Recommended)"); otherwise a numbered list. Then stop and wait. Tell the user they can reply "defaults" to accept every recommendation.

## 3. Write docs/PRD.md

Use the answers (recommendations where the user said "defaults" or skipped). Keep it to one screen. Number business rules so tasks and tests can point at them.

```markdown
# PRD: <name>

## Problem
<two sentences>

## Scope
In: ... · Out: ...

## Data model
| Entity | Fields (type, constraints) | Indexes / constraints |

## API
| Method | Path | Body / query | Success | Errors |

## Business rules
- BR-1 ...
- BR-2 ...

## Consistency and concurrency
<which rules can race and how each is protected: constraint, lock, version, idempotency key>

## Decisions
| Decision | Why | Alternative not taken |

## Assumptions
- ...

## If there were more time
- ... (things worth mentioning to the interviewer, not to build)
```

## 4. Hand off

Reply in at most four lines: the PRD is written, the one or two decisions most worth saying out loud, and "next: /to-tasks".
