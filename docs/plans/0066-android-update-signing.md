# Prevent incompatible SmartLingo APK updates

Status: completed and verified on an isolated Android 15 emulator.

## Outcome

An APK presented as an update can replace the earlier SmartLingo Preview package in place. Require the actual preceding APK, the matching signing key and a higher Android version code. Keep ordinary local debug builds separate from the Drive delivery path.

## Relevant context

The Android release records show mismatched signatures even when the version code increased. The current installer catches this right before ADB install, while older build and Drive steps could treat that mismatch as an informational result. Keep the versioned private learning backup as the recovery path for an installed package whose original key is unavailable. [Android testing](../ANDROID_TESTING.md) · [APK signing](https://developer.android.com/studio/publish/app-signing)

## Steps and ownership

The primary agent owns APK command and validation changes, the version bump and combined tests. Two read-only explorers inspect the published Android history and available tooling. The documentation worker owns the Android guide, Drive runbook and signing decision.

## Validation

Verify a same-key update whose version increases, a different key that fails preflight, a repeat version that fails before delivery, and a separate local-debug build. Use existing unit and browser/device checks as relevant. Record what can be verified about the owner's actual installed APK and distinguish that from an isolated fixture.

## Handoff

Android rejected the higher-version fixture with the wrong signer and accepted the real 9-to-13 same-key update. The language preference and WebView storage test data survived. A delivery for the owner's phone requires its actual installed APK and the matching private key. See the [work log](../WORK_LOG.md#2026-11-29-prevent-incompatible-apk-updates) for evidence and the recovery path.
