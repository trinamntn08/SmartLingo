# Prepared Codex configuration

Files in codex/ and agents/ are validated installation sources. The latest setup command successfully installed matching files in root .codex and .agents; runtime loading and hook trust still require client verification. Earlier direct patch attempts were rejected by the managed session.

From a local terminal in the project root:

```sh
npm run setup:codex:plan
npm run setup:codex
npm run check
```

The installer refuses to overwrite different existing files and does not change global configuration or hook trust. Keep sources and installed files in sync deliberately; if they differ, review changes manually instead of forcing an overwrite.

After installing on a new clone, review hooks in Codex. The installed .codex/.agents files are already tracked in this repository. Keep these sources for repeatable installation and validation; the structural check validates both source and installed files when present. Follow the [checkpoint policy](../docs/SESSION_WORKFLOW.md#automatic-checkpoint-commits) for subsequent authorised changes.

## Maintain the shared clients

Edit role TOML under `tooling/codex/agents` or `tooling/codex/read-only` and workflow sources under `tooling/agents/skills/sll-*`. Review local changes first. With Python 3.11+, run `python -B tools/check_agents.py --write` to replace the tracked client copies, then inspect the diff. The separate curriculum research assets stay in the existing Codex installer. Claude Code and Antigravity files are committed directly. No generator runs at client startup.

Run `python -B tools/check_agents.py` to check for drift, then `python -B -m unittest discover -s tools` to test the launcher and Claude command guard without calling a model. CI runs both checks. The [setup guide](../docs/CODEX_SETUP.md#agent-roles-and-delegation) lists the upstream revision and client requirements.
