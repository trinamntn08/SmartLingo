import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fetchPreviousApk, uploadRelease, uploadUpdate } from '../android-drive-release.mjs';

const commit = 'a'.repeat(40);
const folder = '1ixuZ1ZR-NnYeoA15sCN9d4AQCuoLi42_';
const previousFilename = 'SmartLingo-0.2.10-preview-abcdef012345-abcdef012345.apk';
const previousBytes = Buffer.from('previous APK fixture');
const candidateBytes = Buffer.from('new APK fixture');
const digest = (bytes, algorithm = 'sha256') => createHash(algorithm).update(bytes).digest('hex');

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'smartlingo-drive-test-'));
  const directory = path.join(root, 'dist/android');
  const candidate = path.join(directory, 'SmartLingo-preview.apk');
  const receiptFile = path.join(directory, 'SmartLingo-preview.provenance.json');
  const previous = path.join(root, 'previous.apk');
  const identity = { applicationId: 'com.smartlingo.preview', signerCertificateSha256: 'b'.repeat(64) };
  const receipt = {
    ...identity, schemaVersion: 3, delivery: 'update', dirty: false, commit,
    versionName: '0.2.11-preview', versionCode: 13, sha256: digest(candidateBytes), bytes: candidateBytes.length,
    previous: { ...identity, versionName: '0.2.10-preview', versionCode: 12, sha256: digest(previousBytes) },
  };
  const writeReceipt = (value = receipt) => fs.writeFileSync(receiptFile, JSON.stringify(value));
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(candidate, candidateBytes);
  fs.writeFileSync(previous, previousBytes);
  writeReceipt();
  t.after(() => {
    for (const file of [candidate, previous, receiptFile]) fs.rmSync(file, { force: true });
    for (const folder of [directory, path.dirname(directory), root]) fs.rmdirSync(folder);
  });
  return { root, candidate, previous, receipt, writeReceipt };
}

function driveArguments(args) {
  assert.deepEqual(args.slice(0, 5), ['--config', '/notfound', '--drive-root-folder-id', folder, '--drive-skip-shortcuts']);
  return args.slice(5);
}

function downloadPrevious(command, args, options) {
  assert.equal(command, 'rclone');
  assert.equal(options.env.RCLONE_CONFIG_SMARTLINGO_DRIVE_TYPE, 'drive');
  assert.equal(options.env.RCLONE_NO_CHECK_DEST, undefined);
  const actual = driveArguments(args);
  if (actual[0] === 'lsjson') {
    assert.deepEqual(actual, ['lsjson', '--stat', `smartlingo_drive:${previousFilename}`]);
    return JSON.stringify({ IsDir: false, Name: previousFilename });
  }
  assert.deepEqual(actual, ['cat', `smartlingo_drive:${previousFilename}`]);
  fs.writeFileSync(options.stdio[1], previousBytes);
}

test('previous APK must be an exact scoped filename with a complete digest', () => {
  const forbidden = () => assert.fail('Drive should not be contacted');
  for (const unsafe of ['../SmartLingo-test.apk', 'SmartLingo-test.apk\n', 'smartlingo_drive:SmartLingo-test.apk']) {
    assert.throws(() => fetchPreviousApk(unsafe, digest(previousBytes), 'ignored.apk', forbidden), /exact SmartLingo APK filename/);
  }
  assert.throws(() => fetchPreviousApk(previousFilename, 'b'.repeat(63), 'ignored.apk', forbidden), /complete SHA-256/);
});

test('unreadable Drive metadata omits raw diagnostics', () => {
  const opaqueDiagnostic = 'synthetic diagnostic containing an OAuth value';
  assert.throws(() => fetchPreviousApk(previousFilename, digest(previousBytes), 'unused.apk', () => opaqueDiagnostic), {
    message: 'Google Drive previous APK lookup returned unreadable metadata.',
  });
});

test('previous APK is written only after digest verification and cannot be overwritten', t => {
  const { previous } = fixture(t);
  fs.unlinkSync(previous);
  const directoryLookup = (command, args) => {
    assert.equal(command, 'rclone');
    assert.deepEqual(driveArguments(args), ['lsjson', '--stat', `smartlingo_drive:${previousFilename}`]);
    return JSON.stringify({ IsDir: true, Name: previousFilename });
  };
  assert.throws(() => fetchPreviousApk(previousFilename, digest(previousBytes), previous, directoryLookup), /must be a file/);
  assert.throws(() => fetchPreviousApk(previousFilename, digest(candidateBytes), previous, downloadPrevious), /does not match/);
  assert.equal(fs.existsSync(previous), false);
  fetchPreviousApk(previousFilename, digest(previousBytes).toUpperCase(), previous, downloadPrevious);
  assert.deepEqual(fs.readFileSync(previous), previousBytes);
  assert.throws(() => fetchPreviousApk(previousFilename, digest(previousBytes), previous, downloadPrevious), { code: 'EEXIST' });
});

function releaseRun({ receipt, readBack = candidateBytes, md5 = digest(candidateBytes, 'md5'), md5Field = 'MD5', dirty = '', uploadError }) {
  const filename = `SmartLingo-${receipt.versionName}-${commit.slice(0, 12)}-${receipt.sha256.slice(0, 12)}.apk`;
  const remote = `smartlingo_drive:${filename}`;
  const calls = [];
  function run(command, args, options) {
    if (command === 'git') {
      assert.equal(options.env.RCLONE_CONFIG_SMARTLINGO_DRIVE_TOKEN, undefined);
      return args[0] === 'rev-parse' ? `${commit}\n` : dirty;
    }
    assert.equal(command, 'rclone');
    const actual = driveArguments(args);
    calls.push(actual[0]);
    if (actual[0] === 'copy') {
      const directory = actual[1];
      assert.deepEqual(actual, ['copy', directory, 'smartlingo_drive:', '--checksum', '--immutable']);
      assert.deepEqual(fs.readdirSync(directory), [filename]);
      assert.deepEqual(fs.readFileSync(path.join(directory, filename)), candidateBytes);
      if (uploadError) throw uploadError;
      return '';
    }
    if (actual[0] === 'cat') {
      assert.deepEqual(actual, ['cat', remote]);
      fs.writeFileSync(options.stdio[1], readBack);
      return null;
    }
    assert.deepEqual(actual, ['lsjson', '--stat', '--hash', remote]);
    return JSON.stringify({ ID: 'verified-file_ID', IsDir: false, Name: filename, Size: candidateBytes.length, Hashes: { [md5Field]: md5 } });
  }
  return { filename, run, calls };
}

test('release link is returned only after immutable upload, byte verification and matching metadata', t => {
  const data = fixture(t);
  for (const md5Field of ['MD5', 'md5']) {
    const { filename, run, calls } = releaseRun({ ...data, md5Field });
    assert.deepEqual(uploadUpdate(data.previous, { root: data.root, run }), {
      filename, link: 'https://drive.google.com/file/d/verified-file_ID/view', receipt: data.receipt,
    });
    assert.deepEqual(calls, ['copy', 'cat', 'lsjson']);
  }
});

test('a standalone signed release uploads with no previous APK', t => {
  const data = fixture(t);
  fs.unlinkSync(data.previous);
  const { previous: _, ...receipt } = data.receipt;
  receipt.delivery = 'release';
  data.writeReceipt(receipt);
  const { filename, run, calls } = releaseRun({ receipt });
  assert.deepEqual(uploadRelease({ root: data.root, run }), {
    filename, link: 'https://drive.google.com/file/d/verified-file_ID/view', receipt,
  });
  assert.deepEqual(calls, ['copy', 'cat', 'lsjson']);
});

test('standalone delivery refuses mismatched source, signing identity and release bytes before contacting Drive', t => {
  const data = fixture(t);
  const { previous, ...receipt } = data.receipt;
  receipt.delivery = 'release';
  for (const changes of [
    { commit: 'c'.repeat(40) }, { dirty: true }, { delivery: 'update', previous },
    { delivery: 'local-debug' }, { previous }, { applicationId: 'com.example.app' },
    { signerCertificateSha256: 'invalid' }, { versionCode: 0 }, { versionName: '../apk' },
    { bytes: 0 }, { bytes: candidateBytes.length + 1 }, { sha256: digest(previousBytes) },
  ]) {
    data.writeReceipt({ ...receipt, ...changes });
    const { run, calls } = releaseRun({ receipt });
    assert.throws(() => uploadRelease({ root: data.root, run }), /receipt/);
    assert.deepEqual(calls, []);
  }
});

test('stale, dirty, local-debug or incompatible builds cannot reach Drive', t => {
  const data = fixture(t);
  const original = structuredClone(data.receipt);
  for (const changes of [
    { commit: 'c'.repeat(40) }, { delivery: 'local-debug' }, { dirty: true },
    { versionCode: 12 }, { signerCertificateSha256: 'c'.repeat(64) },
    { previous: { ...original.previous, sha256: 'c'.repeat(64) } }, { sha256: 'c'.repeat(64) },
  ]) {
    Object.assign(data.receipt, original, changes);
    data.writeReceipt();
    const { run, calls } = releaseRun(data);
    assert.throws(() => uploadUpdate(data.previous, { root: data.root, run }), /receipt/);
    assert.deepEqual(calls, []);
  }
  Object.assign(data.receipt, original);
  data.writeReceipt();
  const { run, calls } = releaseRun({ ...data, dirty: '?? local-only\n' });
  assert.throws(() => uploadUpdate(data.previous, { root: data.root, run }), /current clean checkout/);
  assert.deepEqual(calls, []);
});

test('Drive refusal, bad read-back and unexpected metadata never return a file link', t => {
  const data = fixture(t);
  const error = Object.assign(new Error('sensitive token details'), { status: 2 });
  const cases = [
    { uploadError: error, output: /upload failed in the dedicated SmartLingo folder \(rclone exit 2\)/, calls: ['copy'] },
    { readBack: Buffer.from('bad APK fixture'), output: /read-back verification/, calls: ['copy', 'cat'] },
    { md5: digest(previousBytes, 'md5'), output: /Drive file ID could not be verified/, calls: ['copy', 'cat', 'lsjson'] },
    { md5: digest(previousBytes, 'md5'), md5Field: 'md5', output: /Drive file ID could not be verified/, calls: ['copy', 'cat', 'lsjson'] },
  ];
  for (const failure of cases) {
    const { run, calls } = releaseRun({ ...data, ...failure });
    assert.throws(() => uploadUpdate(data.previous, { root: data.root, run }), error => {
      return failure.output.test(error.message) && !error.message.includes('sensitive token details');
    });
    assert.deepEqual(calls, failure.calls);
  }
});
