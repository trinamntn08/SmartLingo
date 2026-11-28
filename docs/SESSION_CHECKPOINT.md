# Session checkpoint

Updated 2026-11-28 (Europe/Paris). The owner requested a fresh Android APK after the modular refactor and delivery to the documented SmartLingo Drive folder. The active task is `build/android-refactor-0.2.9`, based on Android source `8bbfa9c` and porting refactor `32e867d`. [Work log](WORK_LOG.md#2026-11-28-android-modular-refactor-and-apk-delivery)

Verified all 82 fetched and live branch heads. The earlier Drive APK labels its source `9c6decc0949e`, which is unavailable from those refs or local worktrees. The new source will be pushed and read back before delivery.

The port preserves the bilingual Android shell while narrowing lesson interfaces, sharing publication revision rules, and isolating editor draft and preview state. Today uses exact study timestamps and opens a grouped guided-lesson index with direct Hiragana and Katakana links.

Repository and TypeScript checks passed. All 34 tooling tests, 317 application tests, 18 focused Chromium cases, and 10 Android browser contracts passed. Next, commit the clean build source, verify its live ref, assemble the APK, and compare its signature and checksum before Drive delivery.

Account usage was unavailable. Parallel scopes covered learner, editor, and API/persistence using the available GPT-6.2 Sol medium roles.
