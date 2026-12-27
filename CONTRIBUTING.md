# Development workflow

First follow [repository check and synchronization](docs/SESSION_WORKFLOW.md#repository-check-and-synchronization-first), even for a status/progress request. Inspect local work, fetch origin, compare relevant local/live remote heads and safely synchronize before reporting or editing. Then read [AGENTS.md](AGENTS.md), [current status](docs/STATUS.md), [the latest checkpoint](docs/SESSION_CHECKPOINT.md) and the relevant [product requirements](PROJECT_PLAN.md). The [documentation index](docs/README.md) distinguishes current guides from dated records.

## Branches and scope

Use `feat/<topic>`, `fix/<topic>`, `docs/<topic>` or `chore/<topic>` for one reviewable outcome. Preserve unrelated owner edits, inspect live remote history, and follow the [main delivery and cleanup procedure](docs/SESSION_WORKFLOW.md#delivery-to-main) when the task is complete.

Read [repository and branch state](docs/REPOSITORY_STATE.md) before selecting a baseline. Verify current `origin/main` and the full branch inventory, then choose the source relevant to the task. Historical Android deliveries and the older hosted implementation have separate refs. Preserve other worktrees.

For parallel work, assign exclusive files and agree shared schemas first. One owner controls manifests/lockfiles; the primary integrates and verifies. Do not move other sessions' unfinished work or stop their servers. Commands from an unmerged task branch are not installed features of this checkout.

Create manual local task checkouts and keep worktree preservation archives in the primary checkout's ignored `.worktrees/` directory. [Local worktree placement](docs/SESSION_WORKFLOW.md#local-worktree-placement)

Keep branch-specific native builds in dedicated worktrees when practical. Switching a build directory to a branch without its native ignore rules can expose old generated files as untracked. Inspect those files before cleanup, and preserve needed artifacts under `.worktrees/` with verified paths and hashes. The [maintenance review](docs/CODEBASE_REVIEW.md) records the Android example.

## Validation and checkpoints

Follow [architecture standards](docs/ARCHITECTURE.md#implementation-standards) and the [testing guide](docs/TESTING.md). Run `npm run check`, `npm test` and meaningful checks for the changed journey; record actual results and unrun suites. Documentation-only edits do not require paid calls, browser rebuilds or real owner data merely to claim verification.

The [checkpoint procedure](docs/SESSION_WORKFLOW.md#automatic-checkpoint-commits) covers review, deliberate staging, staged checks, focused task-branch pushes and failure recovery. At closeout, verify the merge to `main` and the removal of the task worktree. Clear expendable task-generated files after their final use and preserve active resources and unique artifacts. Deployment and curriculum publication require their own authorisation.

The pre-commit hook runs structural/whitespace and staged-secret checks, not the entire application suite or a review. Its presence does not establish that a client loaded or trusted it.

## Local data and documentation

Keep keys, databases, recordings, transcripts, generated audio, exports and installed dependencies out of Git. Reproducible seed content belongs in `packages/content`; optional API settings are documented in [.env.example](.env.example) and [local operations](docs/LOCAL_OPERATIONS.md). No real environment file is read automatically by the API. Use deterministic provider fakes for ordinary tests; only explicitly authorised live checks may spend credits.

Record every work request, including status checks, reviews and documentation changes, in the dated [work log](docs/WORK_LOG.md). Start the entry before substantial work and update it with progress, actual checks, outcome, synchronization/commit evidence and next action. Keep the checkpoint current during work and at handoff; update STATUS for capability changes. Use [execution plans](docs/templates/EXECUTION_PLAN.md) for substantial work and [decision records](docs/templates/ADR.md) for material choices. Link current procedures instead of repeating them across status, setup and plans. Preserve dated sources and unique audit evidence.

No application licence has been chosen. Public distribution/commercial release requires a deliberate licence and media-rights decision.
