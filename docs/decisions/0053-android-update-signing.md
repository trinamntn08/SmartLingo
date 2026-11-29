# 0053 Match the installed APK when signing Android updates

Date: 2026-11-29.

## Context

Successive APK deliveries reused the SmartLingo package ID but sometimes used task- or machine-specific debug keys. Android checks the signing identity when replacing an installed package. A higher version code alone cannot make those APKs compatible. Separate build tasks and hosts need access to the original signing key for the installation they are updating. [Android app signing](https://developer.android.com/studio/publish/app-signing) · [Android versioning](https://developer.android.com/studio/publish/versioning)

## Decision

Build a phone update from the exact installed APK and the original signing keystore. Check the configured certificate before export and verify the finished APK's package, certificate and strictly higher version code. Record the prior package, version, certificate and APK SHA-256 in the build receipt. Drive delivery requires this update receipt and a matching baseline. Store the keystore and credentials privately outside Git. Use a separate build command and output directory for local debug artifacts.

## Consequences

The same key can support compatible updates across Windows and Cloud runners. When the key cannot be recovered, the current installation stays in place while the owner exports a private learning backup for recovery. [Android testing and recovery](../ANDROID_TESTING.md#4-keep-learning-data-during-an-update) · [Cloud delivery](../CLOUD_WORKFLOW.md#build-and-upload-the-smartlingo-apk-on-request)
