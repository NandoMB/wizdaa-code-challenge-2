@AGENTS.md

# Workflow

This repo is used for a live, time-boxed coding session (about 45 minutes of coding). Speed matters, and so does showing judgment. Follow this flow unless told otherwise:

1. `docs/initial-prompt.md` holds the problem as the user wrote it.
2. `/grill` asks only the questions that change the design, all at once, then writes `docs/PRD.md`.
3. `/to-tasks` splits the PRD into a few vertical-slice tasks in `docs/tasks/`.
4. `/implement <id>` builds one task, verifies it, gets it reviewed by the `reviewer` subagent, and commits.

Rules for every step:
- `docs/PRD.md` is the source of truth for this problem. If the code needs to diverge from it, say so and update the PRD in the same step.
- Smallest change that meets the task. No speculative abstractions, no extra endpoints, no auth unless the PRD asks for it.
- Be brief in chat. The user is screen-sharing and explaining out loud: report what changed and anything that needs a decision, in a few lines.
- Never claim something works without running it. Use `npm run build`, `npm test`, `npm run test:e2e` (needs `docker compose up -d`).
