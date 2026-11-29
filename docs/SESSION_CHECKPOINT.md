# Session checkpoint

Updated 2026-11-29 UTC. Completed the shared French and Japanese course system in `/workspace/SmartLingo-shared-course` on `refactor/shared-course-system`. The worktree started at the verified bilingual integration `fa4b7af60fbba91b6bb6a3d4c0a574691675a3b4`. The original Cloud checklist and earlier Android delivery remain in their own source histories. [Work log](WORK_LOG.md#2026-11-29-shared-course-system)

The content registry and one reader serve the guided catalogue, outline, lessons, supplementary practice and report. The web curriculum editor and optional conversation support both languages over the existing workflows. Source comparison matched 30 existing guided projections, their grammar notes and 214 topic payloads. Legacy URLs and progress and backup formats carry forward.

`npm run check`, 34 tooling and 326 application tests passed. The production web export reproduced offline build `c4b5f35a693453df8557ed1f60dd0d41476b87a6db80be89612647283ed12573`. Playwright covered desktop and narrow Chromium with 226 passes and two intentional duplicate-writer skips, 36 passed cold-offline checks across isolated fixtures, and 10 passed Android browser contracts. Live providers and physical devices remain unverified. This commit is the task checkpoint. [Plan](plans/0063-shared-course-system.md) · [Architecture](decisions/0050-shared-course-system.md)

Account usage is unavailable and automatic resumption is unconfigured.
