# Session checkpoint

Updated 2026-11-28 (Europe/Paris). The owner requested a fresh Android APK after the modular refactor and delivery to the documented SmartLingo Drive folder. The active task is `build/android-refactor-0.2.9`, based on Android source `8bbfa9c` and porting refactor `32e867d`. [Work log](WORK_LOG.md#2026-11-28-android-modular-refactor-and-apk-delivery)

Verified all 82 fetched and live branch heads at startup. The earlier Drive APK labels its source `9c6decc0949e`, which is unavailable from those refs or local worktrees. Android `0.2.9-preview` was built from clean commit `22a68496ed1fec67909d9066b9cce3f2aa96ad13` after reading back its matching GitHub ref.

The port preserves the bilingual Android shell while narrowing lesson interfaces, sharing publication revision rules, and isolating editor draft and preview state. Today uses exact study timestamps and opens a grouped guided-lesson index with direct Hiragana and Katakana links.

Repository and TypeScript checks passed. All 34 tooling tests, 317 application tests, 18 focused Chromium cases, and 10 Android browser contracts passed. APK assembly, the v2 signature, and byte verification of all 817 packaged export files passed. Drive returned the exact 23,533,429 bytes and SHA-256 in the receipt. The bundled preview uses version code 11 and a different signing certificate from the Drive `0.2.8-preview` file. Physical-device installation remains unverified. [Full handoff](WORK_LOG.md#2026-11-28-android-modular-refactor-and-apk-delivery)

Account usage was unavailable. Parallel scopes covered learner, editor, and API/persistence using the available GPT-6.2 Sol medium roles.
