# GitHub and phone-driven Codex Cloud work

Prepared: 2026-11-16 (Europe/Paris). Environment activation and remote check results are recorded in [the session checkpoint](SESSION_CHECKPOINT.md); this guide alone does not establish that an environment is published.

Source selection refreshed for the bilingual main integration on 2026-11-29. Verify all live GitHub branch heads before selecting the intended source. Client navigation and external service details retain their original check date below.

For the app, data storage, remote work and deployment stages, see [Architecture and deployment explained](ARCHITECTURE_EXPLAINED.md).

## Scope and acceptance

The owner requested a second working route that can be driven from a phone without keeping the Windows computer running. GitHub stores the source and pull requests; Codex Cloud supplies the computer that edits and tests it. This does not deploy the learner app, transfer personal study data, publish curriculum, or configure automatic task resumption.

Accept this setup when the current source is on GitHub without rewriting history, a setup pull request exposes its checks, a published SmartLingo cloud environment passes its baseline checks, and a phone-started task can verify the expected checkout. Repository preparation can finish before account-specific environment activation.

## Cloud readiness recorded on 2026-11-16

| Area | Verified state on 2026-11-16 |
| --- | --- |
| GitHub backup | All 25 local branch heads match GitHub; upload checkpoint `4d6a4a1` |
| Current app CI | [Run 43951957211](https://github.com/trinamntn08/SmartLingo/actions/runs/43951957211) on `4d6a4a1` succeeds: repository/TypeScript, 18 tooling, 190 application, 81 browser and 8 offline cases; one intentional browser skip |
| Cloud environment | Owner confirms it was updated and republished |
| Phone access | Owner confirms opening the republished environment under Codex on the phone |
| Command-level acceptance | Pending at the time. See the current checkpoint for later evidence |

Ordinary source work uses the Cloud checkout and GitHub. The curriculum expansion verified Cloud push access on 2026-11-23. The separate phone setup check verifies the checkout and runtime from a fresh task. [Verified feature branch](https://github.com/trinamntn08/SmartLingo/tree/feat/french-topics-japanese-course)

## Source baseline

For current French/Japanese learner work, check the verified `origin/main` as the starting point for source selection. Compare all fetched branch heads with GitHub and inspect relevant Cloud work before selecting the baseline. The earlier learner branches, verified Android delivery branches and hosted branch preserve their own checkpoints. See [repository state](REPOSITORY_STATE.md) for source and worktree context.

For an explicitly requested hosted continuation, also inspect `codex/free-learner-cloud-deploy` and the [historical deployment brief](CLOUD_DEPLOY_PROMPT.md). That older branch contains hosting capability gates, not the current Japanese hub; its checkpoint reports account/network-blocked publication and no live URL. A release of the current app needs deliberate reconciliation and validation before deployment. Fetch again before relying on any recorded SHA; Git synchronization alone does not combine the implementations.

The earlier `chore/cloud-workflow` preparation is preserved in Git. Account-specific work and `chore/concurrent-sessions` tooling remain separate branch work, not capabilities established by this checkout. The owner's later automatic task-branch commit/push instruction is reconciled here through [ADR 0021](decisions/0021-automatic-task-branch-pushes.md); it is policy, not installed automation. Do not select a branch simply because its name sounds relevant.

Before starting a task or handing off the shared preview, follow the [full inventory and Cloud-to-local checks](SESSION_WORKFLOW.md#cloud-to-local-handoff). Use the source named by the task and verify its ancestry before making a new task branch. Check the actual GitHub ref and verified SHA for delivery evidence. Never force-push, replace this repository or overwrite another task's branch.

## Hand off Cloud work to local

1. In Cloud, record the requested outcome, changed feature, base SHA, actual checks and pending work in the checkpoint and work log. For a learner change, include where to open it and whether local integration remains pending. Commit the handoff notes with the reviewed change.
2. Push the assigned task branch to GitHub under the standing checkpoint policy. Read its live ref with `git ls-remote --exit-code --heads origin refs/heads/<task-branch>` and verify the returned SHA against `git rev-parse HEAD`. Include the GitHub branch link, full verified SHA, checks and learner entry point in the final handoff. If the push is blocked, preserve the commit and report the exact failure and how the source can be recovered.
3. For a completed repository task, merge to `main`, verify its live SHA, and retire the completed task checkout and unused generated files where the environment permits. Record any outstanding merge or cleanup blocker. [Task closeout](SESSION_WORKFLOW.md#delivery-to-main)
4. When resuming locally, find the handoff among all fetched branches and compare the Cloud changes with the intended preview source. Verify the new build and feature in the shared preview before reporting local availability. [Cloud-to-local procedure](SESSION_WORKFLOW.md#cloud-to-local-handoff)

## Create the reusable environment

The following client navigation was checked on 2026-11-16; labels may change. Use the same ChatGPT account on web/desktop and phone. In a new task, choose **Work in > Cloud > Select environment > Create environment**, or **Settings > Codex Cloud > Environments > Create environment**. Select `trinamntn08/SmartLingo`; connect GitHub if required. Existing connector access does not prove that Codex Cloud is enabled for the account.

Give the setup conversation this brief:

```text
Prepare a reusable Codex Cloud environment named SmartLingo for
https://github.com/trinamntn08/SmartLingo.git.
Fetch all GitHub branch heads and compare the full live and fetched inventories.
Check the live origin/main and the relevant Cloud work across branches,
then select the verified shared French and Japanese learner source.
Read docs/REPOSITORY_STATE.md and confirm the intended source ancestry.
Do not silently substitute the older hosted implementation for the current app.
Inspect live history before creating a separate setup task branch.
Read AGENTS.md, docs/STATUS.md, docs/SESSION_CHECKPOINT.md and
docs/SESSION_WORKFLOW.md. Inspect the working tree before changing anything.
Use Node 24.19.0 and npm 11.17.0 as required by the repository.
Install dependencies with npm ci and Git hooks with npm run setup.
Install Chromium and its OS dependencies using the local Playwright package:
npx playwright install --with-deps chromium
Run npm run check and npm test. Then run
npm run test:e2e -- --workers=2 and npm run test:offline sequentially.
Report actual results and fix setup failures before publication.
Use isolated test data and existing fake providers. Do not supply production
credentials, read real .env files, call paid providers, publish lessons,
merge branches, deploy the app, or change the owner's local computer.
Record the tested installation commands and instructions to start services
on demand. Do not leave the learner/API running for every unrelated task.
For repository changes, commit the handoff, push the assigned task branch,
and verify its live GitHub SHA as described in docs/SESSION_WORKFLOW.md.
```

On a Linux cloud runner use `npm`, not the Windows-only `npm.cmd` spelling found in historical checkpoints. The repository version files and engine checks remain authoritative. `npm run setup:finish` is a one-time bootstrap for repositories without history and must not be rerun here.

Keep provider secrets unset for normal development. The tests use fake providers and temporary data. Allow package registries and the exact runtime/browser download hosts needed by installation; investigate a failed hostname before expanding access. Do not upload local SQLite databases, browser profiles, recordings, or real `.env` files.

Review the setup report and configuration, then save and select **Publish**. Environment publication saves the development setup; it is separate from GitHub merging, app deployment, and curriculum publication. Repository skills travel with source. Personal skills on the Windows computer do not automatically sync, and repository hook/role files do not prove runtime activation.

To update the published setup, use **Settings > Codex Cloud > Environments > SmartLingo > Edit**. Save the reviewed configuration and choose **Republish**. Start a new task to verify the change.

## Connect the SmartLingo APK folder in Google Drive

In SmartLingo requests, **ggdrive** means the [dedicated SmartLingo APK folder](https://drive.google.com/drive/folders/1ixuZ1ZR-NnYeoA15sCN9d4AQCuoLi42_). Use folder ID `1ixuZ1ZR-NnYeoA15sCN9d4AQCuoLi42_` as the root of `smartlingo_drive:`.

1. Install [rclone for Windows](https://rclone.org/downloads/). Open PowerShell in the extracted folder and run `.\rclone.exe authorize drive`. Approve rclone in the browser on that same PC with the Google account that can access the SmartLingo Drive folder. The local callback URL only works on the machine running rclone.
2. Copy the entire JSON object printed between the rclone output markers, including both braces and the `refresh_token` field. Paste it straight into the value field in step 3. Keep it out of chat, screenshots, repository files and Git.
3. Open **Settings → Codex Cloud → Environments → SmartLingo → Edit → Environment variables → Manage**. Set the values below. Rclone reads the JSON directly from the running process, so use the environment-variable panel. Save the dialog, then publish if the editor shows unpublished changes.

   | Key | Value |
   | --- | --- |
   | `RCLONE_CONFIG_SMARTLINGO_DRIVE_TYPE` | `drive` |
   | `RCLONE_CONFIG_SMARTLINGO_DRIVE_ROOT_FOLDER_ID` | `1ixuZ1ZR-NnYeoA15sCN9d4AQCuoLi42_` |
   | `RCLONE_CONFIG_SMARTLINGO_DRIVE_TOKEN` | The complete rclone JSON object, with no extra quotes or code fences |

4. If public internet access is restricted, check **Additional allowed domains** for `www.googleapis.com` and `oauth2.googleapis.com`. The first serves Drive requests and the second refreshes credentials.
5. Start a fresh Cloud chat with **SmartLingo** selected. Run this read-only check to confirm the published root. It suppresses file names.

   ```bash
   test "${RCLONE_CONFIG_SMARTLINGO_DRIVE_ROOT_FOLDER_ID:-}" = '1ixuZ1ZR-NnYeoA15sCN9d4AQCuoLi42_' &&
     rclone lsf smartlingo_drive: >/dev/null
   ```

   Exit code `0` means the configured folder ID matched and the listing succeeded. A listing checks read access. [Rclone root folder ID](https://rclone.org/drive/#root-folder-id) · [Per-remote environment variables](https://rclone.org/docs/#config-file)

If rclone cannot find the remote, check the exact `TYPE` key, the literal value `drive`, and the underscore in the remote name. If the token cannot be decoded, check that the pasted value is the complete JSON object with a refresh token. Include both braces and omit wrapping quotes or extra text. If Google returns HTTP `401` or `invalid_grant`, reauthorize on Windows, replace the token value, and retry in a fresh Cloud chat. If the Cloud proxy denies HTTPS, check both allowed hosts and publish pending changes. A Google Drive `403` after successful authentication requires checking the account's access to the specific folder. Keep raw errors private if they contain credentials.

[rclone browser authorization](https://rclone.org/remote_setup/) · [Codex Cloud environment variables](https://learn.chatgpt.com/docs/environments/cloud-environments#configure-environment-variables-and-network-secrets)

## Build and upload from GitHub Actions

The **Build Android APK and upload to ggdrive** workflow builds an in-place update from `main` and delivers it to the [dedicated SmartLingo APK folder](https://drive.google.com/drive/folders/1ixuZ1ZR-NnYeoA15sCN9d4AQCuoLi42_). GitHub enables **Run workflow** after [the workflow file](../.github/workflows/android-apk.yml) lands on the default branch. [GitHub manual workflow guide](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)

### Configure release credentials once

In the SmartLingo repository, open **Settings → Environments → New environment**. Create `smartlingo-apk` and restrict its deployment branches to `main`. Add the following **Environment secrets**. Provision these separately from the Codex Cloud environment. [GitHub environment setup](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments) · [GitHub environment secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets#creating-secrets-for-an-environment)

| Secret | Value |
| --- | --- |
| `RCLONE_CONFIG_SMARTLINGO_DRIVE_TOKEN` | Complete rclone OAuth JSON object, including the refresh token, for an account that can read and upload files in the dedicated folder. Follow the authorization steps [above](#connect-the-smartlingo-apk-folder-in-google-drive). |
| `SMARTLINGO_ANDROID_KEYSTORE_B64` | Base64-encoded bytes of the original signing keystore for the phone's installed APK. |
| `SMARTLINGO_ANDROID_KEY_ALIAS` | Alias of the original signing key. |
| `SMARTLINGO_ANDROID_STORE_PASSWORD` | Password of that keystore. |
| `SMARTLINGO_ANDROID_KEY_PASSWORD` | Password of the key, if it differs from the store password. |

Enter the values directly in GitHub's secret fields. Keep the keystore and its encrypted backup outside the repository. Base64 is the transfer format for the keystore bytes. [GitHub binary secret setup](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets#storing-base64-binary-blobs-as-secrets) · [SmartLingo signing setup](ANDROID_TESTING.md#build-an-update-for-an-existing-installation)

Install `age` and run `age-keygen -o '<private-key-path-outside-the-repository>'` on a trusted computer. In the same GitHub environment, add the displayed `age1...` public key as the **Environment variable** `SMARTLINGO_APK_RECOVERY_RECIPIENT`. Keep the private key file and its backup offline. The workflow uses the public key to encrypt a recovery bundle if Drive delivery fails. [age installation and key setup](https://github.com/FiloSottile/age#installation)

### Run the build and get the APK

1. Find the exact installer used on the phone in **ggdrive** and its SHA-256 in the delivery record. A local original can be checked with `Get-FileHash -Algorithm SHA256 -LiteralPath '<original.apk>'` on Windows or `sha256sum '<original.apk>'` on Linux. If you have multiple installations, select the installer for the phone you want to update.
2. Open **Actions → Build Android APK and upload to ggdrive → Run workflow**. Select `main`. Enter the full filename, including `.apk`, in `previous_apk` and its 64-character SHA-256 in `previous_sha256`. Select **Run workflow**. [SmartLingo Actions](https://github.com/trinamntn08/SmartLingo/actions)
3. Open the run summary when it succeeds. Follow its folder link and download the exact filename shown. The summary includes the APK version, source SHA and verified SHA-256. The workflow reads the previous APK from the dedicated folder, checks its hash, and uses the original signing key. The signed update must use the same Android package and certificate and have a higher version code. The workflow uploads with immutable naming, confirms the bytes read back from the same folder, and keeps the existing Drive permissions.

Both **Verify SmartLingo** and **Build Android APK and upload to ggdrive** run only on explicit dispatch. Routine pushes and pull request updates use local validation. If the previous APK is unavailable, its hash differs, or the signer or version code fails validation, use the failed step to identify the issue. [Android installation and recovery](ANDROID_TESTING.md#4-keep-learning-data-during-an-update)

### Recover the verified APK after a Drive error

If Drive upload or read-back fails after a verified build, GitHub keeps an encrypted recovery artifact for seven days. Look for `smartlingo-apk-retry-1` on the first run attempt. Download the artifact and extract `smartlingo-apk-retry.tar.age` from the download into a private folder outside the repository. [GitHub artifact downloads](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts)

Decrypt and extract the archive using the private key corresponding to the public key configured in GitHub.

```sh
age --decrypt -i '<private-key-file>' -o smartlingo-apk-retry.tar smartlingo-apk-retry.tar.age
tar -xf smartlingo-apk-retry.tar
```

Compare the SHA-256 of `SmartLingo-preview.apk` with the `sha256` field in `SmartLingo-preview.provenance.json`. Use `Get-FileHash -Algorithm SHA256 -LiteralPath 'SmartLingo-preview.apk'` on Windows or `sha256sum SmartLingo-preview.apk` on Linux. When Drive access is restored, put those two files in `dist/android` of a clean checkout at the receipt's source commit. Retrieve the same previous installer and follow [Upload and verify](#upload-and-verify) to retry with those exact bytes. If Drive already holds a matching copy, the verification can reuse it.

## Build and upload the SmartLingo APK on request

Ask **Build the latest SmartLingo APK update and upload it to ggdrive**. This request authorizes the agent to run the GitHub Actions workflow and complete the Drive delivery. Use the GitHub Actions setup above and identify the exact installer already on the phone from the verified delivery record. If the target installation cannot be identified, ask which installer to use before dispatching.

Verify live `main` and use the authenticated GitHub Actions UI or CLI to dispatch the release once. With the CLI, pass the verified installer filename and SHA-256:

```sh
gh workflow run android-apk.yml --repo trinamntn08/SmartLingo --ref main \
  --raw-field "previous_apk=$previous_apk_filename" \
  --raw-field "previous_sha256=$previous_apk_sha256"
```

Identify the resulting run, confirm its source SHA, and follow it to completion. Report the run link and, after successful Drive read-back, the exact APK filename, SHA-256 and folder link from its summary. If the run fails, report the failed step and use the encrypted recovery procedure above when an artifact is available. [GitHub CLI dispatch](https://cli.github.com/manual/gh_workflow_run) · [Run monitoring](https://cli.github.com/manual/gh_run_watch)

For an explicitly requested local or Codex Cloud build, follow the steps below. A build-only request leaves the artifact with the build runner.

### One-time build setup

- Use Node and npm versions specified by the selected Android branch. The current checkout uses Node 24.19.0 and npm 11.17.0.
- Install a complete JDK 21 and set `JAVA_HOME`. Install Android SDK Platform 36, Build-Tools 35.0.0, and Platform-Tools, and set `ANDROID_HOME` to that SDK. Use the checked-in Gradle wrapper. Follow the Android branch's `docs/ANDROID_TESTING.md` for platform-specific setup and SDK licences.
- Provision the original signing keystore on the authorized signing runner with the [Android signing settings](ANDROID_TESTING.md#build-an-update-for-an-existing-installation). Keep an encrypted backup outside Git. Load passwords privately for the signing process and keep them out of command history, chat and logs. If the original key is available only on Windows, build on that authorized runner with the same verified source SHA. The Cloud task's own debug key can differ.
- Complete the Drive setup [above](#connect-the-smartlingo-apk-folder-in-google-drive) once. After any settings change, save the dialog, select **Save draft** if enabled, and publish if there are unpublished changes. Start a fresh Cloud chat to verify the effective configuration. Reuse the configured token for later builds while it works.
- If a dependency download is blocked, identify the exact host and whether the Cloud proxy or the upstream service denied it. Keep internet access restricted and use the existing downloaded tools or an isolated Windows build when possible. The uploaded file must come from the verified Android source in this run.

### Run each build

1. Fetch and compare all live GitHub heads using the [repository session workflow](SESSION_WORKFLOW.md#repository-check-and-synchronization-first). Select a verified Android source ref that supports `build:apk -- --update-from` and verify its full SHA against the live branch. Use the [prior Android delivery record](WORK_LOG.md#2026-11-29-latest-learner-integration-and-android-apk) to identify the previous installer. Keep an Android-ready build separate from newer web-only work unless the owner requests integration.
2. Build from a clean, isolated checkout of that SHA. Obtain the exact APK the phone is running and keep it outside `dist/android`. If retrieving it from Drive, verify it against the hash in its delivery record. The latest delivered APK is a baseline only when it matches the phone installation.
3. Load the original keystore settings on the build runner. Set `previous_apk` to the path of the verified original APK, then run the commands below in the Android checkout. On Windows, use the equivalent [PowerShell build command](ANDROID_TESTING.md#build-an-update-for-an-existing-installation).

   ```bash
   npm ci
   npm run android:doctor
   npm run build:apk -- --update-from "$previous_apk"
   ```

4. Check `dist/android/SmartLingo-preview.apk` against `dist/android/SmartLingo-preview.provenance.json`. Require update delivery provenance tied to the previous APK. Verify the APK's source SHA, byte size and SHA-256, and verify its certificate with `apksigner verify --verbose --print-certs`. Check the package name and version with `aapt dump badging`. The package is `com.smartlingo.preview`. Keep the APK and provenance out of Git. [APK signature verification](https://developer.android.com/tools/apksigner)
5. If the original key is unavailable or the version code fails to increase, stop and report the blocker. Keep the installed APK and its learning data intact. For recovery, follow the [private backup procedure](ANDROID_TESTING.md#recover-with-a-private-backup-if-the-signing-key-is-unavailable). Machine-signed builds from `--local-debug` belong on local test devices. [Android signing and app updates](https://developer.android.com/studio/publish/app-signing)

### Upload and verify

Before uploading, push the reviewed Android source to its build branch and verify that the APK receipt records that exact clean commit. In a clean checkout with the Drive remote configured, pass the path to the same verified baseline APK used for the build.

```bash
node scripts/android-drive-release.mjs upload "$previous_apk"
```

The command verifies the clean source and receipt, uploads to the fixed folder with immutable naming, and reads the file back to verify the SHA-256 and byte size. It prints a direct Drive link after verification. An identical existing file can be reused and existing access settings stay in place. If upload or verification fails, keep the APK, receipt and previous installer for retry. Reuse the same files when retrying. Keep the token, raw environment output, rclone configuration and signing secrets out of chat and logs.

Record the candidate and previous APK SHA-256, candidate version code, signing certificate SHA-256 and verified source SHA in the delivery entry. Hand back the direct file link, APK version and source SHA. Identify the prior APK verified for the update and include the signing and Drive read-back results.

## Phone acceptance task

On the phone open **Codex**, select the published SmartLingo environment, and send:

```text
Verify this SmartLingo cloud setup without changing source files.
Fetch all GitHub branch heads and compare the live and fetched inventories.
Inspect the working tree, the current shared learner lineage and matching
Cloud handoffs before selecting the source. Preserve other tasks and report
any source blocker. Report the inventory count, current branch and full SHA,
the live source SHA and any relevant Cloud work pending integration.
Confirm the shared Japanese learner and the narrow-screen focus fix
from 5d80acb are present. Read AGENTS.md, docs/REPOSITORY_STATE.md and
docs/SESSION_CHECKPOINT.md. Report Node and npm versions and check that
installed dependencies match package-lock.json. Run npm run setup if needed,
then npm run check and npm test. Report results and blockers.
```

Reopen the same task to continue its existing work across devices. Start a new task for independent work, using its own branch. Include the requested outcome; the standing checkpoint policy covers committing/pushing validated work, while creating a draft pull request follows the task's scope. Keep merging and deployment explicit owner decisions. Task history and local learner browser storage are separate; source checkout does not restore notebook entries or local editor publications.

## GitHub verification

[Verify SmartLingo](../.github/workflows/verify.yml) runs on explicit dispatch from **Actions → Verify SmartLingo → Run workflow**. It uses Ubuntu 24.04, the repository's Node version and npm 11.17.0. It runs repository and TypeScript checks, tooling and application tests, desktop and narrow Chromium journeys, and exported offline journeys. Browser tests use two workers. Offline tests use one worker.

Actions have read-only repository permissions and do not receive provider secrets or publish anything. Failed browser diagnostics contain isolated test fixtures and expire after seven days. No deployment or public preview URL is created. Green checks become evidence only after the remote jobs actually finish; branch protection is not configured by adding a workflow file.

If setup is interrupted, consult [the checkpoint](SESSION_CHECKPOINT.md) and the pull request's checks before continuing. A Cloud task can work while the PC is asleep, but quota recovery, scheduled continuation, and indefinite background work are not established by this setup.

## Official references

Checked on 2026-11-16:

- [Codex Cloud environments and mobile continuation](https://learn.chatgpt.com/docs/environments/cloud-environments)
- [Codex plan eligibility and Cloud access](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)
- [GitHub checkout action](https://github.com/actions/checkout)
- [GitHub Node setup action](https://github.com/actions/setup-node)
- [Playwright continuous integration](https://playwright.dev/docs/ci-intro)
