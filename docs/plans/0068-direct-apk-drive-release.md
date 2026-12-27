# Direct APK delivery from GitHub Actions

Status: completed and verified on GitHub and Drive

## Outcome

Manually dispatch the Android workflow from GitHub `main` without inputs. The same run builds and signs the APK, verifies its identity and source, uploads to the dedicated SmartLingo Google Drive folder and checks the downloaded bytes. Supplying an exact previous APK and its hash requests additional update verification.

## Implementation

1. Add a signed release mode to the existing Android builder and reuse the configured signing key and final bundle verification.
2. Extend the existing delivery helper to verify standalone release receipts and keep immutable upload, read-back, and encrypted recovery.
3. Validate the optional update inputs as a pair, keep dispatch explicit, and run the merged workflow against the configured environment.

## Validation

Verify release and update modes, invalid inputs, signer mismatches, and checkout and delivery receipt integrity. Run repository and application checks. Confirm the live GitHub run and the exact file and digest in the dedicated folder.

The Windows checks passed all 373 tests. GitHub Actions built and delivered Android 0.2.11-preview with both inputs blank. A separate read-back confirmed the delivered SHA-256. [Live workflow](https://github.com/trinamntn08/SmartLingo/actions/runs/46275632820) · [Work log](../WORK_LOG.md#2026-11-29-deliver-an-apk-directly-from-github-actions)

[Release runbook](../CLOUD_WORKFLOW.md#build-and-upload-from-github-actions) · [Workflow decision](../decisions/0057-standalone-github-apk-delivery.md)
