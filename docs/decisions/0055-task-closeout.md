# ADR 0055 Merge completed tasks and retire their local files

Accepted on 2026-11-29 by owner instruction.

Completed repository tasks merge to `main` after scoped review and validation. Use the existing task checkpoints during work, follow GitHub's branch rules, and confirm the change on live `main` before retiring its temporary checkout. Tasks held for review keep their source and evidence available.

Remove regenerable task caches, test and simulator scratch, and build outputs after their last use. Preserve files needed by another task, the active preview or an unfinished review, as well as unique data and verified delivery artifacts. The closeout record identifies the merged commit, local removal and any blockers.

This decision supersedes the earlier main-delivery rule in [ADR 0022](0022-delivery-to-main.md). Follow the [main delivery and cleanup procedure](../SESSION_WORKFLOW.md#delivery-to-main).
