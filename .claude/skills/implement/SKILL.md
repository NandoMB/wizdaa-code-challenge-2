---
name: implement
description: Implements one task from docs/tasks (or the next pending one), verifies it, gets it reviewed by the reviewer subagent, and commits.
disable-model-invocation: true
argument-hint: "[task-id | next]"
---

# /implement $ARGUMENTS

Task: `$ARGUMENTS` (if empty or `next`, take the first `todo` task in `docs/tasks/README.md` whose dependencies are `done`).

1. **Read** the task file, the PRD sections it covers, and the files it touches. Set the task's status to `in progress` in both the task file and the index.
2. **Implement** only what the task asks, following `AGENTS.md` and `.claude/rules/`. If the task is wrong or conflicts with the PRD, stop and say so in one line instead of guessing.
3. **Test**: write the tests listed in the task. Then run `npm run build`, `npm run lint`, `npm test`, and `npm run test:e2e` when the task has e2e tests. Fix failures. Do not weaken a test to make it pass.
4. **Review**: use the `reviewer` subagent on the uncommitted diff, naming the task file. Fix every blocker. For other findings, fix the cheap ones and list the rest for the user in one line each. Re-run the tests if you changed code.
5. **Close**: tick the acceptance criteria, set status `done` in the task file and the index, then commit everything with `git add -A && git commit -m "feat(<id>): <title>"`.
6. **Report** in at most five lines: what now works (endpoints, rules), test result counts, review findings you did not fix, and the next task id.

Do one task per invocation. Do not start the next task.
