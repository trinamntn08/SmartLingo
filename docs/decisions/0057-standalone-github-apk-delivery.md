# 0057 Build and deliver a standalone APK from GitHub

Accepted on 2026-11-29 by owner instruction.

The manual Android workflow builds a signed APK and delivers it to ggdrive directly from the GitHub runner. The default run uses the configured SmartLingo signing key and verifies the resulting certificate, package, bundle and provenance. The optional previous filename and SHA-256 request verification of compatibility against that specific earlier installer. Supply both fields together.

Each delivery verifies the downloaded bytes in the dedicated Drive folder after an immutable upload. GitHub retains the encrypted recovery archive if upload or read-back fails. [Release runbook](../CLOUD_WORKFLOW.md#build-and-upload-from-github-actions)
