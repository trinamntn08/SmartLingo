# Codex project setup

For GitHub-backed work that can continue from a phone while the PC is off, follow [the Cloud workflow](CLOUD_WORKFLOW.md). The owner confirmed environment publication and phone access on 2026-11-16. See [the session checkpoint](SESSION_CHECKPOINT.md) for the latest environment and source evidence.

Repository files reviewed on 2026-11-16. Client-specific setup guidance and official sources below were checked on 2026-11-14; recheck them before relying on a changed client interface or configuration API.

**Installation state:** root AGENTS.md, Git hook configuration, and the prepared Codex agent/skill/hook/resource files are installed, including the supplied curriculum researcher and its planning assets. Matching sources are retained under tooling/codex and tooling/agents. On 3 December 2026, Codex CLI discovered all twelve project skills. Hook trust depends on the active client.

Git history and the owner-selected origin are established. Run `npm run setup` in each clone to configure its local Git hook path; tracked files alone do not carry that setting. Consult the [current checkpoint](SESSION_CHECKPOINT.md) for remote verification.

For application work, consult [repository and branch state](REPOSITORY_STATE.md). Verify `origin/main` and the relevant feature refs before selecting the shared French and Japanese learner or a separate delivery target. Verify runtime skill discovery in the active client. Use the French curriculum skill for French teaching material.

`npm run setup:finish` is a one-time bootstrap helper for repositories without history. It checks for conflicts/pre-staged changes/existing history, installs prepared config, verifies the setup, stages explicit bootstrap paths, sets the pre-commit executable index bit for POSIX clones, and commits locally. It never creates a remote, pushes, or sets hook trust. Do not rerun it to continue this already-initialized project. If it stops in a new bootstrap, inspect git status; it preserves files rather than resetting them.

## Files and responsibilities

| Path | Role |
| --- | --- |
| AGENTS.md | Durable repository instructions and delegation rules |
| references/AGENTS.md | Preserve design inputs and their unverified rights |
| .codex/config.toml | At most three concurrent subagents; inherit other settings |
| .codex/agents/*.toml | UI, API, curriculum, visual media and independent review roles |
| .agents/skills/*/SKILL.md | Reusable project feature, content, visual media and review workflows |
| .codex/hooks.json | Session-start context and advisory stop checks |
| scripts/codex-hook.cjs | Hook implementation; Node built-ins only |
| .githooks/pre-commit | Check repository and staged files before committing |

## Activate

1. Open the repository root as the Codex project.
2. Run `npm run setup`, `npm run check`, and `npm test`.
   On a fresh clone, run `npm run setup:codex:plan` and `npm run setup:codex` if the configuration is not already present.
3. Let the client discover repository skills and agent definitions. If they do not appear, reopen/refresh the project and inspect your client's configuration support.
4. Review project hooks in Codex: CLI `/hooks`, or the available Review hooks / Settings > Hooks surface. Trust the definitions only after reviewing them.
5. Keep existing managed permissions. Project config deliberately does not modify model, credentials, sandbox, approval policy, or trust.

Non-managed hooks require exact-definition trust; changed hooks may need another review. Do not bypass that review. A cloud-orchestrated Work session may not execute repository command hooks. Unsupported clients can still read AGENTS.md and run manual checks. Files being present does not establish that a runtime has loaded them.

Run `npm run doctor` to report the current Node, Git, hook path and available Codex CLI version. Its executable-availability checks do not establish project configuration loading or hook trust.

## Hooks

Follow [the session workflow](SESSION_WORKFLOW.md) and maintain [the checkpoint](SESSION_CHECKPOINT.md) while working. Check usage when the client exposes it, preserve progress before limits, and resume only already authorised tasks. Hooks do not schedule a future run or replenish allowance. Automatic resuming requires a confirmed scheduler with repository access; it is not configured by this repository.

The primary agent is authorised to commit completed, reviewed, validated steps and push the assigned task branch under the [checkpoint policy](SESSION_WORKFLOW.md#automatic-checkpoint-commits). The advisory Stop hook does not commit/push or replace review and validation; the active agent verifies the remote head.

- SessionStart: return concise context pointing at product plan and current status. Handle startup/resume/clear/compact/fork.
- Stop: run lightweight repository checks and return an advisory warning on failure. Do not block/continue the conversation, edit files, spend credits, auto-commit, or auto-push.
- Both use Git to locate the root, work from nested directories, read only the supplied event JSON, and never read transcript files.
- Git pre-commit checks actual staged content, not just worktree content. It prevents known secret filenames/patterns and whitespace errors. It is not a complete security boundary.

Install Git hooks with `npm run setup` in every fresh clone; Git does not copy local core.hooksPath settings. Git for Windows runs the small POSIX launcher, which delegates to portable Node code.

## Agent roles and delegation

| Name | Use | Typical ownership |
| --- | --- | --- |
| ui-builder | Responsive learner UI and visual/accessibility work | apps/learner, packages/ui |
| api-builder | API, persistence, provider adapters | apps/api, assigned packages/domain |
| curriculum-author | Original A1-A2 content and feedback | assigned packages/content files |
| visual-asset-maker | Photos, illustrations and icons that follow the homepage visual style | assigned asset files |
| change-reviewer | Independent evidence-based review | instructionally read-only |

Primary agent owns integration, shared contracts, dependency/lockfile coordination, and final checks. Do not run all roles for every small task. Custom agents inherit parent permissions; read-only instructions are not an enforced read-only sandbox.

Follow the [session workflow model-routing table](SESSION_WORKFLOW.md#subagent-model-routing) for task-specific model and effort choices. Role TOML files deliberately inherit the parent model; per-task overrides apply only when supported by the active client. Log the model actually used and any fallback in the checkpoint. Prepared files alone do not activate model routing or prove that a role was loaded.

If named roles are unavailable, the primary may spawn a built-in agent and supply the role's developer instructions as task context, without claiming the named configuration was loaded.

## Example requests

- `Use $sll-deliver-feature to build the first restaurant lesson. Delegate independent UI and API work after agreeing the content contract.`
- `Use $sll-author-french to draft a beginner café lesson for owner review.`
- `Use $sll-create-visuals to make a French market lesson cover that matches the homepage photos.`
- `Use $french-curriculum-researcher to audit topic coherence and propose A1/A2 coverage gaps against existing lessons.`
- `Use $sll-review-change to review the current diff without editing it.`

Skills are repository-scoped. This setup does not install or alter your global personal skills.

The [curriculum researcher](../.agents/skills/french-curriculum-researcher/SKILL.md) complements the French author workflow with research, a proposed 32-topic map and unreviewed seed catalogs. Its JSON schema describes research briefs, not importable app lessons. Convert proposals into the current runtime contract and keep them draft for owner preview/review. See [integration scope](plans/0015-french-curriculum-researcher.md). Files being present does not establish that this session's skill catalog has refreshed; the skill can also be read directly by path.

## Design skills

Use `$ui-ux-pro-max` in a SmartLingo request, for example, "Use $ui-ux-pro-max to review keyboard focus on the Japanese lesson audio controls." Its local Python search runs from the project root and works offline.

```sh
python -B .agents/skills/ui-ux-pro-max/scripts/search.py "keyboard focus" --domain ux
```

| Skill | When to use it |
| --- | --- |
| [ui-ux-pro-max](../.agents/skills/ui-ux-pro-max/SKILL.md) | Search UX guidance, framework patterns and design-system proposals. |
| [design-system](../.agents/skills/design-system/SKILL.md) | Map shared tokens and component states. |
| [ui-styling](../.agents/skills/ui-styling/SKILL.md) | Apply accessible layout and styling on a screen. |
| [brand](../.agents/skills/brand/SKILL.md) | Check identity, voice and feedback copy. |
| [banner-design](../.agents/skills/banner-design/SKILL.md) | Compose a banner at its target size. |
| [design](../.agents/skills/design/SKILL.md) | Prepare visual briefs and choose an asset treatment. |
| [slides](../.agents/skills/slides/SKILL.md) | Structure and review a presentation. |

The seven repository skills are adapted from a pinned upstream revision. The prepared copies under `tooling/agents/skills` ship with the setup package. See the [integration decision and update procedure](decisions/0061-repository-design-skills.md).

## Official sources

- [AGENTS.md discovery and scope](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Subagents and standalone definitions](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- [Skill discovery and metadata](https://learn.chatgpt.com/docs/build-skills)
- [Hook events, trust, and output contracts](https://learn.chatgpt.com/docs/hooks)
- [Configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference)

Client versions change. Check these sources before expanding config syntax. Our structural checks deliberately validate only this project's small configuration subset.
