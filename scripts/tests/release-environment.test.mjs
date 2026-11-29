import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { withoutReleaseCredentials } from '../lib/release-environment.mjs';

const scripts = fileURLToPath(new URL('../', import.meta.url));

test('release helpers drop SmartLingo credentials before ordinary child processes', () => {
  assert.deepEqual(withoutReleaseCredentials({
    PATH: '/tools',
    SMARTLINGO_ANDROID_KEYSTORE: '/test/mock-keystore',
    SMARTLINGO_ANDROID_KEYSTORE_B64: 'mock-key-bytes',
    SMARTLINGO_ANDROID_KEY_ALIAS: 'test-alias',
    SMARTLINGO_ANDROID_STORE_PASSWORD: 'mock-store',
    SMARTLINGO_ANDROID_KEY_PASSWORD: 'mock-password',
    rclone_config_smartlingo_drive_token: 'mock-oauth',
    OPENAI_API_KEY: 'mock-provider-one',
    AZURE_SPEECH_KEY: 'mock-provider-two',
  }), { PATH: '/tools' });
});

test('signed APK and Drive commands stop before traced child processes can log credentials', () => {
  const canary = 'synthetic release trace canary';
  const commands = [
    ['android-apk.mjs', 'build', '--release'],
    ['android-drive-release.mjs', 'fetch', 'SmartLingo-test.apk', 'a'.repeat(64), 'unused-audit.apk'],
    ['android-drive-release.mjs', 'upload'],
  ];
  for (const [script, ...args] of commands) {
    const result = spawnSync(process.execPath, [path.join(scripts, script), ...args], {
      encoding: 'utf8',
      env: {
        ...(process.env.SystemRoot && { SystemRoot: process.env.SystemRoot }),
        NODE_DEBUG: 'child_*',
        SMARTLINGO_ANDROID_STORE_PASSWORD: canary,
        RCLONE_CONFIG_SMARTLINGO_DRIVE_TOKEN: canary,
      },
    });
    assert.equal(result.status, 1);
    assert.equal(result.stderr.includes('Disable NODE_DEBUG child_process tracing'), true);
    assert.equal(`${result.stdout}${result.stderr}`.includes(canary), false);
  }
});
