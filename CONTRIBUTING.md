# Development workflow

Read [AGENTS.md](AGENTS.md), [status](docs/STATUS.md), and the relevant [product plan](PROJECT_PLAN.md) before a task.

## Branches and scope

Fetch `origin/main` before starting a task and use it as the base. Use a topic branch or an isolated worktree when concurrent tasks need separate checkouts. Preserve unrelated owner edits. [SmartLingo on GitHub](https://github.com/trinamntn08/SmartLingo)

For independent parallel tasks, assign exclusive files and agree shared schemas first. One agent owns dependency manifests and lockfiles. The primary agent integrates and verifies the combined result.

## Commits and direct pushes

Follow the implementation standards for focused functions, cohesive modules and explicit typed boundaries. [Implementation standards](docs/ARCHITECTURE.md#implementation-standards)

Stage only task paths and include the session checkpoint with the outcome and any remaining work. Commit completed work and push directly to `main` without asking again. Merge locally if the task used a separate branch, then confirm the push and report the commit. Pull requests, manual checks, reviews, and CI waits are optional. Configured Git hooks run at commit time. [Delivery workflow](docs/SESSION_WORKFLOW.md#delivery-to-main)

Deployment and curriculum publication require separate authorisation. Use normal pushes so remote history is preserved.

## Local data

Use [the environment example](.env.example) as configuration reference. The API reads its process environment; it does not automatically load a real `.env` file. Keep keys, databases, recordings, transcripts, generated audio, and exported learner data out of Git. Keep reproducible seed content separately under packages/content.

The paid provider path should have deterministic mocked checks and an explicitly requested manual live check. Do not claim voice evaluation is tested from a text-only mock.

## Documentation

Update [status](docs/STATUS.md) after meaningful milestones. Record material architecture changes using [the ADR template](docs/templates/ADR.md). Use [the execution-plan template](docs/templates/EXECUTION_PLAN.md) for substantial work. Label proposed capabilities and commands accurately.

No application license has been chosen. Public distribution/commercial release requires a deliberate license and media-rights decision.
