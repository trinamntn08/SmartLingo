# 0054 Build and deliver Android updates from GitHub Actions

Date: 2026-11-29.

## Context

The owner wants to generate the private SmartLingo Android APK and deliver it to ggdrive without running a local computer or starting an interactive Codex Cloud task. An in-place update must match the exact installed APK's signing identity and increase its Android version code. [Android signing decision](0053-android-update-signing.md)

## Decision

Run a manual GitHub Actions workflow on `main` with the previous installer's exact Drive filename and SHA-256 as inputs. Use the `smartlingo-apk` GitHub environment for the original signing credentials, rclone OAuth token and owner's public recovery key. Use the shared Android update build and verify the signed release receipt against the source commit, original APK and candidate bytes. Scope every Drive command to the owner-designated folder `1ixuZ1ZR-NnYeoA15sCN9d4AQCuoLi42_`. Keep existing Drive permissions and put the folder link, filename and SHA-256 in the public run summary after read-back verification. [Release runbook](../CLOUD_WORKFLOW.md#build-and-upload-from-github-actions)

## Consequences

The workflow becomes available after it lands on the default branch and the owner configures the environment. If Drive delivery fails after the build is verified, the run retains a seven-day recovery artifact encrypted to the owner's public age key. The private key stays with the owner. The artifact lets the owner retry the exact signed APK with its original receipt. [Recovery procedure](../CLOUD_WORKFLOW.md#recover-the-verified-apk-after-a-drive-error)
