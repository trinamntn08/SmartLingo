# Efficient sessions and interruption recovery

Owner preference recorded: 2026-11-14. Use the available plan allowance efficiently and preserve progress so authorised work can continue without re-explanation. Current tool/usage availability belongs in the session checkpoint; do not assume a subscription or a previous session's capabilities.

## Repository check and synchronization first

Owner instruction, recorded 2026-11-22: every work request, including asking for status or progress, starts by checking the local repository against the remote and safely synchronizing the relevant source. Do this before relying on existing status documents, reporting capabilities or editing files. A previous turn's fetch or successful push is not a fresh check.

1. Inspect `git status --short --branch`, staged/unstaged changes, `git worktree list`, the current branch/upstream and the origin URL. Preserve owner edits, in-progress commits and other sessions' worktrees. The selected origin is `https://github.com/trinamntn08/SmartLingo.git`; do not silently replace it.
2. Fetch and verify the **full GitHub branch inventory**. Run `git fetch --prune origin '+refs/heads/*:refs/remotes/origin/*'` so a narrow fetch configuration cannot hide a Cloud branch. Compare the branch names and full SHAs from `git ls-remote --heads origin` with `git for-each-ref --format='%(objectname) %(refname:strip=3)' refs/remotes/origin`. Strip `refs/heads/` from the live names and exclude the symbolic `origin/HEAD` alias. Repeat the fetch and comparison if the remote moved during the check. Record any remaining missing or mismatched refs.
3. Check for relevant Cloud work in the full inventory before selecting the baseline. Follow [Cloud-to-local handoff](#cloud-to-local-handoff). Then compare the intended local and live task-branch SHAs and ahead/behind counts. Choose the source that contains the needed implementation and preserves established learner work. Consider ancestry and scoped changes alongside branch names and dates.
4. Synchronize according to the observed state:
   - Equal heads: record already synchronized; no merge is needed.
   - Clean topic branch strictly behind its matching remote: fast-forward only, for example `git merge --ff-only origin/<branch>`, then verify equality. Do not update main automatically.
   - Local commits ahead: preserve them, inspect their scope and validation, and upload only completed, reviewed, checked task work under the existing checkpoint rules. Do not push unfinished or unrelated work just to make heads equal.
   - Dirty, divergent, detached, missing-upstream or mismatched-remote state: inspect and choose a safe task baseline/worktree where possible. A new topic branch may start from a verified relevant origin ref. Never reset, discard, auto-stash owner edits, force-push, rewrite published history or combine unrelated feature branches to achieve synchronization. Resolve within existing task authorization where possible; record a blocking conflict when no safe continuation exists.
5. If fetching or reading the live remote fails, keep local work and report the failed command, available local SHA and unverified remote state. Do not describe the checkout as latest or synchronized. Continue independent safe work when useful, clearly distinguishing local evidence from remote verification.
6. Record the time/timezone, repository/worktree, full inventory count and mismatches, task branch, local/remote SHAs, dirty state, ahead/behind counts, synchronization action/result and any blocker in [WORK_LOG](WORK_LOG.md). Recheck if the branch changes or remote work arrives before integration/push.

## Cloud-to-local handoff

Owner instruction, recorded 2026-11-24. Apply this check on every task or status start and refresh it before handing off a local preview. A matching local upstream answers whether that branch is synchronized. The following checks establish whether the preview includes relevant work from sibling branches.

1. Check the current request, recent Cloud handoffs and [the work log](WORK_LOG.md) for relevant tasks, including earlier work from the same agent. Search all fetched branch names and commit history for relevant feature names, SHAs and changed paths. Use targeted lookups such as `git log --all --source --oneline --regexp-ignore-case --grep='<task words>'` and `git log --all --oneline -- <feature paths>`. Review newly discovered or changed branches and follow up on previously pending Cloud tasks. Include candidates whose branch names or dates differ from the handoff.
2. If a known Cloud result has no matching branch head, check the supplied commit and any available GitHub pull requests, including `git ls-remote origin 'refs/pull/*/head'`. Fetch a relevant PR head explicitly when needed. If the implementation is accessible only in a Cloud task workspace, recover a verified branch, PR or patch there when possible. Otherwise record the exact missing ref, commit or access blocker and the next recovery action. Report that the Cloud result could not yet be verified or included.
3. For each relevant result, record its source branch or PR and full SHA, then compare it with the intended preview source. Use `git merge-base --is-ancestor` to check exact inclusion. For a diverged branch, use scoped commit and path diffs to identify the feature and compare its current behaviour. An adapted port can already be present even when the original commit is outside the local ancestry.
4. Record whether each result is already included, integrated now, pending integration, unavailable, or belongs to a separate target such as Android or hosted deployment. Integrate compatible work covered by the current request into the established preview source before rebuilding. Preserve newer local features. Keep unrelated, conflicting or out-of-scope work separate and report its disposition. Existing merge, push, deployment and publication boundaries still apply.
5. For preview handoff, refresh the all-branch check, build from the reconciled source and verify that the served build matches that export. Exercise each Cloud feature included in this handoff via its normal learner entry point. Record the source commit, served build ID and observed feature behaviour. Identify any relevant Cloud work still pending or blocked before describing preview coverage. [Stable preview procedure](#keep-one-local-review-preview)

The slang catalogue illustrates the distinction. GitHub exposed `feat/everyday-french-slang` at `1068589` while the established preview branch matched its own upstream. The catalogue appeared only after its scoped integration into the primary learner and a verified rebuild. [Integration record](WORK_LOG.md#2026-11-24-bring-the-cloud-slang-catalogue-into-the-local-preview)

## Start and work

1. Complete the repository check/synchronization above, then read STATUS.md and SESSION_CHECKPOINT.md and only the relevant plan sections/source files. Preserve unrelated and uncommitted work.
2. Select one small, complete step within the owner's existing request. Record acceptance criteria and exact next actions before substantial implementation. A backlog entry alone is not permission to start a new feature.
3. If the client exposes usage limits, check at session start, before substantial work/delegation, and before handoff. Record the observation time, remaining allowance for each available window, and reset times with timezone. Missing data means unavailable, not zero or unlimited. Do not repeatedly retry a failed usage tool in the same session.
4. Use targeted searches, bounded output, batched independent reads, and concise updates. Reuse verified findings. Delegate only substantial independent tasks with exclusive ownership; extra agents also consume allowance. Run appropriate checks once after a coherent change, repeating only for new changes or unresolved failures.
5. Start a dated WORK_LOG.md entry before substantial work on every request, including a status-only check, review or documentation task. Record the request, source/synchronization evidence, scope and intended next action; update the same entry at meaningful milestones and handoff with changes/findings, actual validation, outcome, blockers and commit/upload evidence. Preserve earlier entries. Update SESSION_CHECKPOINT.md while work is in progress, after meaningful steps, before risky/long work, before compaction when signalled and before stopping. Keep the checkpoint concise with the exact recovery action. Update STATUS.md for capability/milestone changes and meaningful blockers; record material decisions in decisions/. Do not claim implementation or tests merely because a status/log entry was written.
6. After reviewing and validating a completed step, create its checkpoint commit and push the assigned task branch to origin under the standing owner authorisation below. Verify the local commit and remote head; report the hash and upload result. Do not leave completed validated work uncommitted or unpushed by default.

## Local worktree placement

Create manual local worktrees in `.worktrees/` under the primary SmartLingo checkout. Keep preserved build and recovery files there too. Use the tracked root ignore rule when it is available. If the primary checkout uses a branch without the rule, put `/.worktrees/` in the shared Git `info/exclude` file before creating a worktree.

From the primary checkout, after selecting a verified base:

```powershell
git check-ignore -- .worktrees/
git worktree add -b feat/notebook-filter .worktrees/notebook-filter origin/main
git worktree list
```

Open the returned checkout path for the separate task. Use the main checkout path for the shared preview. The experimental session helper on `chore/concurrent-sessions` uses the retired sibling directory. Use the Git commands above for new local worktrees.

Before relocating an existing checkout, verify it is idle and inspect its branch, index, tracked edits, untracked files and ignored artifacts. Use `git worktree move` on the same drive, then verify Git status and the worktree listing at the new path. Check Windows npm workspace junctions after a move. Recreate the junctions with the new targets or reinstall dependencies in the relocated checkout when needed. Rebuild path-dependent caches when resuming work. Preserve unique files before retiring any old location. [Placement decision](decisions/0053-local-worktree-placement.md)

For an authorized cleanup, verify that the checkout is idle and clean and that its commit is reachable from a verified GitHub ref. Review ignored files and checksum any local artifacts preserved in `.worktrees/`, including signed APKs, build receipts and learner databases. Then use `git worktree remove` without `--force`. On Windows, use `git -c core.longpaths=true worktree remove` for deep dependency paths. Confirm that the path and registration are gone and the branch or commit is still available. If Git leaves files behind after removing the registration, verify the exact residual path and its junctions before clearing it. [Cleanup record](WORK_LOG.md#2026-11-29-retire-large-recoverable-worktrees)

## Keep one local review preview

Owner instruction, recorded 2026-11-22. Use the existing `http://localhost:8082` for every new version handed to the owner for local review. Rebuild the intended checkout in place, verify the served build, and hand back the same address. Keep any isolated development or test servers out of the owner handoff. Follow the [local preview update steps](LOCAL_OPERATIONS.md#test-the-offline-ready-preview).

The primary learner checkout is the source of that preview. Validate task worktrees on isolated ports. Complete the [Cloud-to-local handoff check](#cloud-to-local-handoff) and integrate approved, compatible changes into the primary learner source before rebuilding, so one task's build cannot replace features from another. The shared listener serves the primary checkout's export in place. Git synchronization, browser data transfer, deployment and curriculum publication are separate operations.

## Automatic checkpoint commits

Owner instruction, recorded 2026-11-14: automatically commit after each completed step so there is a recoverable Git checkpoint. This is standing authorisation for the primary agent to make local commits during authorised work without repeated confirmation. A step is a small, coherent, reviewable outcome with acceptance criteria; it is not each individual edit, command, or subagent response.

Owner extension, recorded 2026-11-16: once work is finished, commit and push to remote automatically. This is standing authorisation to push completed, reviewed, validated checkpoints to the owner-selected origin on the assigned task branch without asking again. It supplies the separate push authorisation mentioned in older skill text; do not treat that wording as a new per-push confirmation requirement. It applies to local and Cloud work; it does not authorise new feature scope, blanket staging, changes to unrelated branches, direct updates to main, merging, deployment or curriculum publication. See [ADR 0021](decisions/0021-automatic-task-branch-pushes.md).

For each completed step:

1. Review the entire proposed change, including new files, for correctness, relevant failure paths, architecture standards, scope, and sensitive data. Resolve applicable findings. Use an independent read-only reviewer for substantial work with separable review scope; keep small sequential edits in the primary agent.
2. Run the documented checks and relevant application verification. Do not commit a known failing step as though complete, disable hooks, or replace meaningful checks with placeholders.
3. Finalize the task's WORK_LOG.md entry and update SESSION_CHECKPOINT.md with the completed outcome, actual validation, remaining limitations, and exact next step. Update STATUS.md and decision records when warranted. Include task-related notes in the same checkpoint commit. For that commit's own SHA, identify the commit containing the note and report the resulting hash/upload verification at handoff; do not create recursive documentation-only commits just to embed a commit's own hash.
4. Inspect the index, stage only deliberate task paths, then inspect the complete staged diff. Preserve unrelated or pre-staged owner work; exclude it from the checkpoint commit. Never use blanket staging when unrelated changes may exist.
5. Run `npm run check:staged` (`npm.cmd run check:staged` on Windows) and `git diff --cached --check` on the final staged content. Create a focused commit with a descriptive subject, then verify `git log -1` and `git status --short`. Report the actual hash and any remaining uncommitted work. Do not create an empty commit when the step changes nothing.
6. Inspect the live origin head for the assigned task branch, then push that branch normally. Create/use a named topic branch if the checkout is detached or on main. Preserve unrelated remote commits; reconcile changes safely within the task or report the blocker. Never force-push, push all branches by default, or infer permission to merge from permission to push.
7. Read back the live remote ref with `git ls-remote --exit-code --heads origin refs/heads/<task-branch>` and compare its SHA with `git rev-parse HEAD`. Report success only after this comparison. For Cloud work with repository changes, include the GitHub branch link, verified full SHA, actual checks and any remaining local integration work. Include any remaining local/remote mismatch in the handoff.

If a step is interrupted, validation fails, or Git cannot commit/push, preserve the work and record the blocker, actual command result, and exact recovery action in the checkpoint. Fix failures within scope where possible. Do not claim a successful commit until Git confirms it, or a remote backup until its ref is verified. A failed push can leave a valid local checkpoint that still needs uploading.

The agent performs these commits and pushes while actively working. No background auto-commit/push service, file watcher, or Stop-hook commit is configured or required. Hook checks still run normally. The 2026-11-16 extension supplies standing task-branch push authorisation; merging, deployment, curriculum publication, Git identity changes and rewriting existing commits remain separately scoped. Never force-push.

See [ADR 0003](decisions/0003-checkpoint-commits.md) for the decision and tradeoffs.

## Delivery to main

Deliver to `main` when the owner explicitly requests it for the task. Start an integration branch or isolated worktree from the verified live main head. Compare the authorized source branches and resolve conflicts while preserving concurrent work. Run the documented checks and review the combined result. Inspect the live head again before a normal push, then verify the full SHA on GitHub. If the live branch advanced, reconcile and recheck before retrying. [Policy history](decisions/0022-delivery-to-main.md)

## Subagent model routing

Keep small sequential work in the primary agent. Delegate when a substantial independent task saves enough work to justify its context and review costs; default to at most three concurrent subagents. Model names below are preferences only when exposed by the current client, not new dependencies or guaranteed plan entitlements.

| Task | Role | Preferred available model and effort |
| --- | --- | --- |
| Bounded documentation, inventory, simple consistency checks | Task-specific helper | `gpt-6-luna`, low or medium |
| UI/API implementation, ordinary content drafting, focused review | ui-builder, api-builder, curriculum-author, change-reviewer | `gpt-6.1-sol`, medium; high for complex code |
| Difficult architecture, migrations, subtle correctness or privacy review | Relevant builder or change-reviewer | `gpt-6-astra`, high, only when task complexity warrants it |

Choose by task complexity rather than assigning an expensive model permanently to a role. The primary owns shared schemas, manifests, lockfiles, integration, and combined verification. Give each helper only its task, necessary context, acceptance criteria, exclusive paths (or read-only scope), and a concise reporting requirement. A reviewer must be independent of the implementation being reviewed.

Before spawning, check exposed capabilities and usage once if available. Record role, model, effort, scope, and fallback in the checkpoint. When model overrides require a fresh context, use `fork_turns: "none"` and supply the necessary instructions explicitly. Otherwise inherit the parent model and avoid claiming an override occurred. Never invent a model identifier, silently use a paid API, or edit global settings to obtain a model. If a preferred model is unavailable, use an exposed suitable model or the primary agent; report the fallback. Do not repeatedly spawn replacements for the same task.

## Budget and stopping policy

These thresholds are project heuristics, not platform guarantees. If any relevant reported allowance is 20% or less, finish only a small already-started step and prioritise a checkpoint. At 10% or less, avoid new implementation/delegation and save a recoverable handoff. If a limit is exhausted, stop work and record the reported reset. Checkpoint regularly even above these thresholds: a hard cutoff may arrive without warning.

If usage is unavailable, keep scope conservative and delegation bounded; do not treat unknown allowance as exhausted or unlimited. Validate returned work before integration and repeat checks only for a change, failure or unresolved concern.

Context capacity and account usage limits are different. Compaction does not restore account allowance. A five-hour window resetting does not necessarily clear a weekly limit. Use actual client-reported reset times rather than adding five hours to the current time. Do not estimate a token balance from message count, purchase resets/credits, or switch to paid API usage automatically.

## Checkpoint contents

- Current local/remote synchronization evidence and a link to the durable WORK_LOG.md task entry.
- Current authorised request, scope, and completion/paused/in-progress state.
- Completed steps, relevant files, and current uncommitted work to preserve.
- Latest successful checkpoint commit hash, or identify the commit containing the checkpoint when documenting that same commit (a commit cannot contain its own hash). Report the resulting hash after committing.
- Commands actually run, their results, and verification still pending.
- Next exact step, acceptance criteria, blockers, and owner decisions needed.
- Latest usage observation with source/time, or explicitly unavailable.
- Automatic-resume configuration confirmed by the scheduler, or explicitly not configured.

Never put credentials, raw voice recordings, or private transcripts in the checkpoint. The checkpoint note and its local commit are complementary: only deliberately staged task files are captured. A local commit is not an off-device backup of the entire working tree.

## Resume and automation

The owner authorises resuming an unfinished, already authorised task after allowance recovers, without asking again. Inspect the checkpoint against the current files and validate assumptions before continuing. Stop when that request is complete, an owner decision blocks progress, or limits prevent further work.

Documentation and lifecycle hooks cannot wake an idle agent or detect a reset by themselves. Use a supported project/thread scheduler only when available, and claim automatic resuming only after it confirms creation. A scheduled retry must check actual allowance before starting one bounded step and save a checkpoint afterwards. A timer is not a reset event; do not assume the quota has recovered. Respect the scheduler's local access and runtime requirements. A notification-only task cannot substitute for an agent with repository access.

Consult the current checkpoint for actual usage/scheduler observations. Until a supported scheduler confirms automatic resuming, a new owner message such as `Continue from docs/SESSION_CHECKPOINT.md` is needed to start another turn. Do not run background shell retry loops as a substitute.

## Platform references

Dated references inspected 2026-11-14, not revalidated by a documentation-only cleanup. Recheck official documentation when platform behaviour matters:

- [Using Codex with your ChatGPT plan](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)
- [Managing usage in Work and Codex](https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-work-and-codex)
