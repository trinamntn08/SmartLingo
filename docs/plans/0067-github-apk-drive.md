# Build and deliver Android APKs from GitHub Actions

Status: completed on the task branch
Owner: primary agent

## Outcome

The owner can run a private Android update delivery from GitHub Actions. The workflow builds the selected `main` revision, verifies the new APK against the exact installed APK, uploads it into the dedicated SmartLingo Drive folder, and reports the filename and folder after read-back verification. If a verified APK cannot be delivered, the owner can recover it for retry from an encrypted archive.

## Relevant context

The existing Android builder signs a new version with the earlier installer's key and verifies the package, signing certificate, version and bundled learner. The Cloud runbook defines the dedicated `ggdrive` folder. Repository verification is a separate on-demand workflow. [Trigger decision](../decisions/0056-on-demand-github-actions.md)

[Android update signing](../decisions/0053-android-update-signing.md) · [Drive runbook](../CLOUD_WORKFLOW.md#build-and-upload-the-smartlingo-apk-on-request) · [Manual workflow runs](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)

## Steps and ownership

1. The primary agent verifies GitHub refs and integrates the signing fix into a task branch based on live main.
2. The workflow worker handles setup, manual inputs and credentials scoped to each release step.
3. The primary agent implements the shared Drive delivery helper and verification cases. The documentation worker writes the setup and operator instructions.
4. The independent reviewer checks release correctness and credential handling. The primary agent runs checks, commits and verifies the task-branch push.

## Validation

- Validate the Actions workflow syntax and shell commands.
- Test exact previous APK lookup, source and signing receipt checks, fixed-folder immutable upload, read-back verification and refusal cases with mocked Drive.
- Run repository, TypeScript and application/tooling checks. A live release requires main integration and the owner-configured GitHub environment.

## Progress and decisions

Release delivery uses a manual main run and the `smartlingo-apk` environment. The workflow uses the exact previous filename and SHA-256 as inputs. If delivery fails after the build, the workflow attaches a seven-day recovery archive encrypted to the owner's configured public key. The verified APK is delivered through the dedicated Drive folder.

## Handoff

The release workflow and signing change are in `feat/github-apk-drive`. Repository, TypeScript and Android prerequisites checks, 43 tooling tests and 326 application tests passed. The workflow passed actionlint and Bash syntax. Synthetic fixtures passed signing shell cleanup, encrypted archive recovery and Drive refusal and read-back cases. A local test using the official rclone 1.60.1 binary confirmed the directory copy protects an existing file against replacement.

Live signing and Google Drive delivery require main integration and the owner-configured `smartlingo-apk` release environment. [Setup and run instructions](../CLOUD_WORKFLOW.md#build-and-upload-from-github-actions)
