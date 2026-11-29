# SmartLingo

A local French and Japanese learning preview for English-speaking adults. Start French with everyday greetings, or Japanese with hiragana and katakana, then explore practical topics and save personal vocabulary. Study meanings, examples, translations and explanations are visible directly.

This checkout includes the shared learner and private Android APK tooling. [Repository and branch state](docs/REPOSITORY_STATE.md) records the earlier French-only APK and separate hosted release. Full native Android and iOS integration remains planned.

See [current capabilities and gaps](docs/STATUS.md) for the verified scope. Bundled curriculum remains draft until owner review and explicit publication; lesson completion and level labels do not establish proficiency.

Choose **French** or **Japanese** on the homepage, then use the same Learn area, vocabulary cards, lessons, dialogue, listening, speaking, notebook and review. Japanese offers 13 topics with 30 entries each across 65 short lessons, with English support, kana readings and independent saved progress. Original Japanese lessons/daily-course history are preserved. See [language selection and learning](docs/LOCAL_OPERATIONS.md#choose-a-language-and-learn) and [Japanese scope](docs/curriculum/japanese-topic-vocabulary.md). These short units do not establish complete CEFR/JLPT coverage.

## Dashboard and report

After choosing a language, **Today** offers one clear next activity and a compact daily-course entry. **Learn** owns topic browsing; **Report** shows real activity summaries, saved weekly activity and topic progress. Desktop top navigation becomes labelled bottom navigation on small screens. [Interface and report guidance](docs/LOCAL_OPERATIONS.md#your-dashboard-and-learning-report).

## Learn, listen and speak

**Learn** brings vocabulary and lessons together with **Listening & videos** and **Speaking**. Both French and Japanese offer sentence-meaning comprehension with replay/transcripts, guided dialogue role-play, and video/audio resource recommendations. Today links directly to listening and speaking. External resources open on the provider's site; the in-app activities use existing lesson text and shared speech. These temporary activities do not add assessed proficiency or saved lesson completions.

Japanese starts with **Japanese letters**: 20 short draft groups teach basic Hiragana, then Katakana, with readings, audio, recognition practice and saved row continuation. Vocabulary stays freely available. [Alphabet scope and review limits](docs/curriculum/japanese-alphabet-sources.md).

## Run the preview

Use Node 24.19.0, npm 11.x and Git. From the repository root:

```sh
npm ci
npm run setup
npm run dev
```

Open the localhost address printed by Expo (configured development port 8081). No API key is required for ordinary lessons. In a second terminal, start the optional local editor/API:

```sh
npm run dev:api
```

The API defaults to `http://127.0.0.1:3001`. Keep learner data at the same browser/hostname/port; other origins have separate storage. Do not expose this loopback API to the public internet.

For lesson, notebook, editor/publication, private learning-backup and voice instructions, use [Local operations](docs/LOCAL_OPERATIONS.md). Credentials are optional server-process settings described in [.env.example](.env.example); real `.env` files are not loaded automatically.

## Test on Android

After Android SDK setup and `npm.cmd run android:doctor`, build a phone update with `npm.cmd run build:apk -- --update-from PREVIOUS.apk`. The original APK and its signing key are required. Use `npm.cmd run build:apk -- --local-debug` for local testing. The [Android testing guide](docs/ANDROID_TESTING.md) covers signing, the two output locations, installation and recovery.

To build and send an Android update from GitHub without a local computer, set up the [GitHub Actions APK workflow](docs/CLOUD_WORKFLOW.md#build-and-upload-from-github-actions). For a Codex Cloud or local build, use the [APK and ggdrive runbook](docs/CLOUD_WORKFLOW.md#build-and-upload-the-smartlingo-apk-on-request). Both routes use the dedicated SmartLingo APK folder.

## Test the offline-ready preview

```sh
npm run build:web
npm run preview:web
```

Use `http://localhost:8082` for each version you review locally. When the preview is already running, rebuild with `npm run build:web` and refresh the same tab. For offline testing, go to Profile → Offline & backups → Learn offline, download or update the offline copy, and wait for **Ready for offline use** before testing a cold offline reload. [Local preview updates and browser storage](docs/LOCAL_OPERATIONS.md#test-the-offline-ready-preview)

## Optional saved neural French audio

Device speech is optional and synthetic. Explicit Azure generation/saving is a separate opt-in action that may use credits; ordinary playback never generates paid speech. Follow [neural speech setup and retention](docs/LOCAL_OPERATIONS.md#optional-saved-neural-french-audio). Real voice quality and physical-device checks remain open.

## Free Japanese audio

Japanese speaker buttons use a free local VOICEVOX fallback when no Japanese device voice is installed. Profile → Audio & pronunciation → Japanese audio lets you select and preview Shikoku Metan, set speed and remove saved clips. On Windows x64 with Python 3.12+, run `npm run setup:japanese-voice` once, then keep `npm run dev:japanese-voice` and `npm run dev:api` running in separate terminals. Already saved clips can replay offline. [Setup, research and voice credits](docs/JAPANESE_AUDIO.md) explains the local runtime and limits; no API key or paid speech is required.

## Back up and recover server curriculum

Browser learning backups and server curriculum snapshots are separate. Use [server backup/recovery instructions](docs/LOCAL_OPERATIONS.md#back-up-and-recover-server-curriculum) for the implemented `backup:curriculum` / `restore:curriculum` commands; recovery writes a new file and never replaces the running database.

<a id="optional-ai-french-practice"></a>

## Optional AI conversation

Learn > Speaking supports explicit French and Japanese AI text exchanges and optional temporary recorded-input transcription, with English help and editable phrase capture. Server-only OpenAI settings and usage/privacy limits are documented in [AI practice setup](docs/LOCAL_OPERATIONS.md#optional-ai-conversation). Ordinary downloaded lessons remain available without AI.

## Tooling prerequisites

Use `npm.cmd` in PowerShell if execution policy blocks `npm.ps1`. Dependencies/cache stay local; [Environment](docs/ENVIRONMENT.md) describes runtime pins and packaging.

| Command | Purpose |
| --- | --- |
| `npm run setup` | Configure repository-local Git hooks. |
| `npm run check` | Repository/documentation structure, whitespace and TypeScript. |
| `npm test` | Tooling and application/domain/storage/API tests; no paid calls. |
| `npm run check:staged` | Repository checks plus staged secret scan before commit. |
| `npm run doctor` | Inspect runtime, hooks and Codex CLI availability. |
| `npm run setup:japanese-voice` | Install the optional pinned local Japanese voice runtime on Windows x64. |
| `npm run dev:japanese-voice` | Start the optional local Japanese voice server; use with `dev:api`. |
| `npm run test:e2e` | Chromium desktop/narrow journeys; install Chromium with `npx playwright install chromium` first. |
| `npm run test:offline` | Build and verify isolated cold-offline/update/removal journeys. |
| `npm run setup:codex:plan` | Preview repository Codex configuration installation. |
| `npm run setup:codex` | Install matching project configuration; refuses conflicting files. |
| `npm run pack:check` | Inspect bootstrap tooling packaging; not a deployable app. |

Detailed commands, fixtures and verification limits belong in [Testing](docs/TESTING.md). Repository CI is configured; an individual CI run must be checked separately. No live website deployment is established by these commands.

## Start here

- [Documentation index](docs/README.md): choose the current guide for your task.
- [Repository and branch state](docs/REPOSITORY_STATE.md): locate shared learner, Android, and hosted branches and follow safe synchronization steps.
- [Current status](docs/STATUS.md) and [session checkpoint](docs/SESSION_CHECKPOINT.md): capabilities, gaps and latest handoff.
- [Product plan](PROJECT_PLAN.md), [architecture](docs/ARCHITECTURE.md), and [deployment diagrams](docs/ARCHITECTURE_EXPLAINED.md): target requirements, implementation boundaries and deployment stages.
- [Codebase review](docs/CODEBASE_REVIEW.md) and [design system](docs/DESIGN_SYSTEM.md): current module map, cleanup findings, shared tokens and component extension guidance.
- [Development workflow](CONTRIBUTING.md), [Codex setup](docs/CODEX_SETUP.md) and [cloud workflow](docs/CLOUD_WORKFLOW.md).
- [Content guide](docs/CONTENT_GUIDE.md), [course catalogue](docs/COURSE_CATALOGUE.md) and [unpublished curriculum review pack](docs/curriculum/README.md).
- [Free website design/status](docs/plans/0025-free-web-testing.md) and [Cloud continuation prompt](docs/CLOUD_DEPLOY_PROMPT.md): hosted code exists on a separate branch; actual publication remains blocked, with no live URL recorded.

## Working with Codex

Read [AGENTS.md](AGENTS.md) and the linked session workflow. Prepared configuration under `tooling/` and installed `.codex/` / `.agents/` copies intentionally coexist for reproducible installation. File presence does not prove client loading or hook trust. Keep independent task branches and owner edits separate; an uploaded branch is not a merge into `main`.
