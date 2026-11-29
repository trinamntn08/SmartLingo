# ADR 0021 Automatic task branch pushes

Date: 2026-11-16
Status: superseded by direct delivery to main in ADR 0022.

## Context

The owner requested committing and pushing the architecture guide when complete, then asked for the same behaviour automatically once future work finishes. The earlier checkpoint policy authorised automatic local commits but left pushes separately scoped. A local-only checkpoint is insufficient for continuing from another computer.

## Decision

After each completed, reviewed, validated step within authorised work, the primary agent deliberately stages task files, creates a focused commit and pushes the assigned topic branch to the existing owner-selected origin without repeated confirmation. Inspect the live remote head first; verify that the remote SHA matches the task commit afterwards. Apply this to local and Cloud work.

On 2026-11-23 the owner reaffirmed that Cloud tasks with changes must finish by recording the outcome and actual verification in the repository checkpoint, including that record in the commit, and confirming the pushed GitHub SHA before reporting completion.

Keep unrelated work and other branches untouched. A detached/main checkout needs a named task branch. Never force-push or rewrite history. Resolve remote changes safely within the authorised task or report the blocker; a failed push must not be reported as a remote backup. Do not bypass checks or create empty commits to claim a checkpoint.

## Consequences

Pushed checkpoints made the work recoverable from GitHub as well as from the local checkout. The owner now requires a direct push to `main` for completed tasks. [ADR 0022](0022-delivery-to-main.md) · [Session workflow](../SESSION_WORKFLOW.md#delivery-to-main)
