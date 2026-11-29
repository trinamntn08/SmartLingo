# ADR 0053 Keep local task worktrees inside SmartLingo

- Date 2026-11-29
- Status Accepted

The owner wants SmartLingo's local project files in one folder. Use the primary checkout's ignored `.worktrees/` directory for manual task checkouts and their preservation archives. Older branches can use the same directory through the repository's local Git exclude file.

Each checkout retains its own working files and Git index. Branches and commits continue to use the primary repository's Git metadata. Move existing worktrees with their local changes and artifacts intact. Long-lived chats, shell commands, and path-dependent caches may need the new checkout path when resumed.

See [local worktree placement](../SESSION_WORKFLOW.md#local-worktree-placement) and [relocation evidence](../WORK_LOG.md#2026-11-29-consolidate-local-smartlingo-worktrees).
