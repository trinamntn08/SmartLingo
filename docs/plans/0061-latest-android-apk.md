# Task: bundle the latest learner features for Android

Status: completed

## Outcome

Deliver a signed bilingual SmartLingo preview in the dedicated Drive APK folder. The installed app must keep the existing bundled offline curriculum, Android speech and document backups, and include the newer notebook, grammar, reader and course navigation features.

## Relevant context

The 83 live GitHub branch heads matched the fresh checkout. The Android baseline is `d9c0fb1a80a79eb11d78526358853df3b9faa8f6`. The newer learner branch `072f5e626ec1c46baee568c2dfb455e1994df67e` carries tested web features absent from that Android baseline. The modular refactor `32e867d14888dfca886a3b1855fdd80b0f910c67b` is already ported in the Android baseline. See [the delivery runbook](../CLOUD_WORKFLOW.md#build-and-upload-the-smartlingo-apk-on-request) and [architecture](../ARCHITECTURE.md).

## Steps and ownership

- Reconcile the current guided course catalogue, Today and Learn navigation, Japanese letters and persisted lesson steps with the Android shell. The navigation agent owns those components.
- Adapt audio controls to the shared reader while preserving the Android bridge, recordings and voice selection. The audio agent owns that adapter and the app-document route allowlist.
- Integrate notebook and grammar changes, preserve isolated editor and revision persistence, and coordinate release versioning, tests, clean-source build and Drive read-back. The primary agent owns shared contracts.

## Validation

Run repository, unit, browser, offline and Android contract checks. Verify bundled bytes, signed package and source provenance before delivery. Confirm the Drive file's bytes and SHA-256 against the build output. Record device and signing limits separately from automated results.

## Handoff

Built and verified Android `0.2.10-preview` from the exact published source. Google Drive read-back matched the local SHA-256 and size. The [work log](../WORK_LOG.md#2026-11-29-latest-learner-integration-and-android-apk) records the complete verification, private download link and signing limits.
