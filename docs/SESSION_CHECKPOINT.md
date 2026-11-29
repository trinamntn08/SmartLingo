# Session checkpoint

Updated 2026-11-29 UTC. The latest compatible learner features are integrated and the Android preview is delivered. The clean Android source at `cb383a998db7d58bc8d06e19e7b0f563de878ccb` was verified on `build/android-latest-0.2.10` before assembly. The new APK integrates the guided catalogue, writing topics, notebook stars, Grammar step, Japanese readings, reader actions and guided report activity with the existing Android shell. [Work log](WORK_LOG.md#2026-11-29-latest-learner-integration-and-android-apk)

Repository and TypeScript checks and 355 tooling/application tests passed. All 219 active Chromium cases and all 36 offline cases passed across the initial runs and targeted reruns. All 10 Android bridge contracts passed with files extracted from the signed APK. The package signature and all 816 fresh exported files verified successfully.

The `0.2.10-preview` APK uses version code 12. Drive read-back matched 23,315,889 bytes and SHA-256 `71c981d70a5699be561e0571c521a4298664447a67107a30fda5c101fd873bff`. [Download APK](https://drive.google.com/file/d/1VZ4OoLpIFXkvMuR2WH5I8Y4jdroapFDK/view)

The signature differs from the previously delivered 0.2.9 installer. Preserve an existing installation and export a private learning backup before replacing it. Physical-device installation and listening remain pending. Usage was unavailable. Parallel scopes covered navigation and audio, with an independent review. Automatic resumption is not configured.
