# Session checkpoint

Updated 2026-11-29 (Europe/Paris).

## Completed

- The owner confirmed that completed features and tasks should be pushed straight to `main`. Use a normal push after committing or merging locally. Pull requests, manual checks, reviews, and CI waits are optional. [Delivery workflow](SESSION_WORKFLOW.md#delivery-to-main) · [ADR 0022](decisions/0022-delivery-to-main.md)
- Fetched `main` at `1c6e943` and confirmed it is an ancestor of the current app branch at `b56c7c1`. This checkpoint includes the workflow update and carries the app history to `main` in the same fast-forward push.

## Handoff

Fetch the latest `origin/main` for new app tasks. Separate existing work outside the app branch remains available on its original branches. [Cloud workflow](CLOUD_WORKFLOW.md#source-baseline)
