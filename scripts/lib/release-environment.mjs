import { debuglog } from 'node:util';

const credentialVariables = new Set([
  'SMARTLINGO_ANDROID_KEYSTORE',
  'SMARTLINGO_ANDROID_KEYSTORE_B64',
  'SMARTLINGO_ANDROID_KEY_ALIAS',
  'SMARTLINGO_ANDROID_STORE_PASSWORD',
  'SMARTLINGO_ANDROID_KEY_PASSWORD',
  'RCLONE_CONFIG_SMARTLINGO_DRIVE_TOKEN',
  'OPENAI_API_KEY',
  'AZURE_SPEECH_KEY',
]);

export function withoutReleaseCredentials(env) {
  return Object.fromEntries(Object.entries(env).filter(([key]) => !credentialVariables.has(key.toUpperCase())));
}

export function requirePrivateReleaseProcesses() {
  // Node logs the entire spawn environment when child-process tracing is active.
  if (debuglog('child_process').enabled) {
    throw new Error('Disable NODE_DEBUG child_process tracing before starting a credentialed SmartLingo release.');
  }
}
