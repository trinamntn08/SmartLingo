# Development workflow

Read [AGENTS.md](AGENTS.md), [status](docs/STATUS.md), and the relevant [product plan](PROJECT_PLAN.md) before a task.

## Branches and scope

Fetch `origin/main` before starting a task and use it as the base for `feat/<topic>`, `fix/<topic>`, `docs/<topic>`, or `chore/<topic>`. Preserve unrelated owner edits and check the [app baseline transition](docs/CLOUD_WORKFLOW.md#source-baseline) if the task depends on the existing app branch. Inspect live remote history before integrating. [SmartLingo on GitHub](https://github.com/trinamntn08/SmartLingo)

For independent parallel tasks, assign exclusive files and agree shared schemas first. One agent owns dependency manifests and lockfiles. The primary agent integrates and verifies the combined result.

## Checks and commits

Follow the [implementation standards and review criteria](docs/ARCHITECTURE.md#implementation-standards): focused functions, cohesive modules, explicit typed boundaries, and practical extensibility. Review these alongside behaviour and failure handling before handing off a feature or fix.

The owner authorises a focused checkpoint commit and automatic push of the assigned task branch to origin after every completed, reviewed, validated step, without asking again. A step is a small, coherent, reviewable outcome with acceptance criteria, rather than every file edit or tool call. Follow the [checkpoint policy](docs/SESSION_WORKFLOW.md#automatic-checkpoint-commits).

1. Review the complete diff for correctness, scope, architecture, and sensitive data; address findings relevant to the step.
2. Run `npm run check` and `npm test`, plus relevant application checks once implementation introduces them.
3. Update the session checkpoint with the outcome, actual validation, limitations, and exact next action; update status/decisions when needed.
4. Stage deliberate task paths, inspect `git diff --cached`, and run `npm run check:staged` and `git diff --cached --check` on the final staged content.
5. Commit with a clear subject such as `feat: add restaurant sentence practice`, then verify the new commit and remaining working tree. Report the hash and any work left uncommitted.
6. Inspect the live remote task-branch head, push normally and verify that the remote SHA matches the local commit.

For the completed task, open or update a pull request targeting `main`, merge when required reviews and checks pass, and verify the integrated commit on the latest `origin/main`. Include the PR, integrated SHA and actual checks in the handoff. If a required check, review, push or merge blocks delivery, preserve the work and report what remains pending. [Delivery workflow](docs/SESSION_WORKFLOW.md#delivery-to-main)

Deployment and curriculum publication require separate authorisation. Never create empty commits, bypass required checks, or force-push.

Git pre-commit runs the structural/whitespace and staged-secret checks. It does not run the whole application suite, call APIs, or replace a review. Hooks can be bypassed or unavailable; checks are also explicit commands.

## Local data

Use [the environment example](.env.example) as configuration reference. The API reads its process environment; it does not automatically load a real `.env` file. Keep keys, databases, recordings, transcripts, generated audio, and exported learner data out of Git. Keep reproducible seed content separately under packages/content.

The paid provider path should have deterministic mocked checks and an explicitly requested manual live check. Do not claim voice evaluation is tested from a text-only mock.

## Documentation

Update [status](docs/STATUS.md) after meaningful milestones. Record material architecture changes using [the ADR template](docs/templates/ADR.md). Use [the execution-plan template](docs/templates/EXECUTION_PLAN.md) for substantial work. Label proposed capabilities and commands accurately.

No application license has been chosen. Public distribution/commercial release requires a deliberate license and media-rights decision.
