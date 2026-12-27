# 0056 Run GitHub Actions on demand

Accepted on 2026-11-29 by owner instruction.

Use explicit dispatch for **Verify SmartLingo** and **Build Android APK and upload to ggdrive**. Routine pushes and pull request updates rely on local checks. A request for an APK delivery authorizes dispatch of the Android workflow and upload to the dedicated SmartLingo Drive folder. The same run verifies the signed APK and reads back the uploaded file before reporting delivery. [Release runbook](../CLOUD_WORKFLOW.md#build-and-upload-the-smartlingo-apk-on-request)
