import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash, X509Certificate } from 'node:crypto';
import { rootCertificates } from 'node:tls';
import { parseArguments, javaMajor, inspectPrerequisites, selectDevice, buildApk, installApk } from '../android-apk.mjs';

const packageId = 'com.smartlingo.preview';
const signer = 'a1'.repeat(32);
const bundleEntries = [
  'index.html', '_expo/index.js', 'generated-vocabulary-photos/apple.jpg',
  'learning-scenes/greetings.jpg', 'fonts/Inter.woff2',
];

function apkBadging({ id = packageId, code = 3, split = '' } = {}) {
  return `package: name='${id}' versionCode='${code}' versionName='test-preview'${split}\nsdkVersion:'24'\ntargetSdkVersion:'36'`;
}

const apkSignature = (digest = signer) => `Signer #1 certificate SHA-256 digest: ${digest}`;
const apkList = () => bundleEntries.map(entry => `assets/public/${entry}`).join('\n');

test('Android CLI rejects unsupported options and install serial injection', () => {
  assert.deepEqual(parseArguments(['build', '--local-debug']), { command: 'build', localDebug: true });
  assert.deepEqual(parseArguments(['build', '--release']), { command: 'build', release: true });
  assert.deepEqual(parseArguments(['build', '--update-from', 'old build.apk']), { command: 'build', updateFrom: 'old build.apk' });
  assert.deepEqual(parseArguments(['install', '--serial', '192.168.1.2:5555']), { command: 'install', serial: '192.168.1.2:5555' });
  assert.deepEqual(parseArguments(['install', '--serial', 'phone', '--local-debug']), { command: 'install', localDebug: true, serial: 'phone' });
  assert.deepEqual(parseArguments(['check-update', 'old build.apk', 'new build.apk']), { command: 'check-update', previous: 'old build.apk', candidate: 'new build.apk' });
  for (const args of [[], ['build'], ['build', '--install'], ['build', '--serial', 'phone'], ['build', '--update-from', 'old.json'], ['build', '--local-debug', '--update-from', 'old.apk'], ['build', '--release', '--update-from', 'old.apk'], ['build', '--release', '--local-debug'], ['install', '--serial', 'a & b'], ['install', '--serial'], ['install', '--local-debug', '--local-debug'], ['doctor', '--help'], ['check-update'], ['check-update', 'old.json'], ['check-update', 'a.apk', 'b.apk', 'c.apk']]) assert.throws(() => parseArguments(args));
});

test('prerequisite checks diagnose missing tools and reject obsolete Java', () => {
  const missing = inspectPrerequisites({ env: {}, nodeVersion: '20.0.0', exists: () => false });
  assert.equal(missing.issues.length, 4);
  const wrongJava = inspectPrerequisites({ env: { JAVA_HOME: '/jdk', ANDROID_HOME: '/sdk' }, exists: () => true, execute: () => 'java version "1.8.0_432"' });
  assert.equal(wrongJava.javaHome, undefined);
  assert.match(wrongJava.issues.join('\n'), /JDK 21/);
  assert.equal(javaMajor('openjdk version "21.0.9" 2025-10-21'), 21);
  assert.equal(javaMajor('java version "1.8.0_432"'), 8);
});

test('prerequisite checks use a complete JDK21 and identify missing API36', () => {
  const report = inspectPrerequisites({
    env: { JAVA_HOME: '/jdk', ANDROID_HOME: '/sdk' },
    npmVersion: '11.17.0',
    exists: file => !file.includes('android-36'),
    execute: () => 'openjdk version "21.0.9"',
  });
  assert.equal(report.javaHome, '/jdk');
  assert.equal(report.sdk, '/sdk');
  assert.deepEqual(report.issues, ['Missing Android SDK Platform 36 (android-36). Install it through Android Studio SDK Manager.']);
});

test('install requires an unambiguous authorised device and never accepts offline devices', () => {
  assert.equal(selectDevice('List of devices attached\nphone\tdevice\n'), 'phone');
  assert.throws(() => selectDevice('List of devices attached\n'));
  assert.throws(() => selectDevice('List of devices attached\nphone\tunauthorized\n'));
  assert.throws(() => selectDevice('List of devices attached\na\tdevice\nb\tdevice\n'));
  assert.equal(selectDevice('List of devices attached\na\tdevice\nb\tdevice\n', 'b'), 'b');
  assert.throws(() => selectDevice('List of devices attached\na\toffline\n', 'a'));
});

function fixture(t, output = 'dist/android') {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sll-apk-'));
  t.after(() => {
    assert.equal(path.dirname(path.resolve(root)), path.resolve(os.tmpdir()));
    assert.ok(path.basename(root).startsWith('sll-apk-'));
    fs.rmSync(root, { recursive: true, force: true });
  });
  fs.mkdirSync(path.join(root, 'apps/android'), { recursive: true });
  fs.writeFileSync(path.join(root, 'apps/android/capacitor.config.json'), JSON.stringify({ appId: 'com.smartlingo.preview', webDir: '../learner/dist', loggingBehavior: 'none', server: { hostname: 'localhost', androidScheme: 'https' } }));
  fs.mkdirSync(path.join(root, output), { recursive: true });
  for (const name of ['SmartLingo-preview.apk', 'SmartLingo-preview.provenance.json']) fs.writeFileSync(path.join(root, output, name), 'stale');
  return root;
}

function installFixture(t, { installed = true, unreadable = false, id, code = 2, digest, secondSigner = false, split, user = '10', delivery } = {}) {
  const root = fixture(t);
  const target = path.join(root, 'dist/android/SmartLingo-preview.apk');
  const sha256 = createHash('sha256').update(fs.readFileSync(target)).digest('hex');
  fs.writeFileSync(path.join(root, 'dist/android/SmartLingo-preview.provenance.json'), JSON.stringify({
    applicationId: packageId, sha256, ...(delivery && { schemaVersion: 3, delivery }),
  }));
  const installedPath = '/data/app/smartlingo/base.apk';
  const installs = [];
  let pulled;
  function execute(command, args) {
    const file = args.at(-1);
    if (args.includes('verify')) {
      const signature = apkSignature(file === target ? signer : digest);
      return file !== target && secondSigner ? `${signature}\nSigner #2 certificate SHA-256 digest: ${'fa'.repeat(32)}` : signature;
    }
    if (args.includes('badging')) return file === target ? apkBadging() : apkBadging({ id, code, split });
    if (args[0] === 'list') return apkList();
    if (args[0] === 'devices') return 'List of devices attached\nemulator-5570\tdevice\n';
    assert.deepEqual(args.slice(0, 2), ['-s', 'emulator-5570']);
    if (args.includes('get-current-user')) return `${user}\r\n`;
    if (args.includes('--user')) assert.equal(args[args.indexOf('--user') + 1], user);
    if (args.includes('packages')) return installed ? `package:${packageId}\r\n` : '';
    if (args.includes('path')) return unreadable ? '' : `package:${installedPath}\r\npackage:/data/app/smartlingo/split_config.en.apk\r\n`;
    if (args[2] === 'pull') {
      assert.equal(args[3], installedPath);
      pulled = file;
      fs.writeFileSync(pulled, 'installed APK');
      return '';
    }
    if (args[2] === 'install') { installs.push(args); return ''; }
    assert.fail(`Unexpected command ${command} ${args.join(' ')}`);
  }
  return {
    installs, target,
    pullRemoved: () => pulled && !fs.existsSync(path.dirname(pulled)),
    install: () => installApk('emulator-5570', { root, inspect: () => ({ issues: [], javaHome: '/jdk', sdk: '/sdk' }), execute }),
  };
}

test('an installed app is updated only after matching its signature and version', t => {
  const fixture = installFixture(t);
  fixture.install();
  assert.deepEqual(fixture.installs, [['-s', 'emulator-5570', 'install', '-r', '--user', '10', fixture.target]]);
  assert.ok(fixture.pullRemoved());
});

test('first install still succeeds when the package has no previous installation', t => {
  const fixture = installFixture(t, { installed: false, delivery: 'release' });
  fixture.install();
  assert.equal(fixture.installs.length, 1);
  assert.equal(fixture.pullRemoved(), undefined);
});

test('incompatible or unverifiable installed APKs stop before adb install', t => {
  const cases = [
    [{ id: 'com.other.preview' }, /Package ID mismatch/],
    [{ digest: 'bb'.repeat(32) }, /signing certificate mismatch/],
    [{ code: 3 }, /version code 3 must be higher than 3/],
    [{ code: 4 }, /version code 3 must be higher than 4/],
    [{ unreadable: true }, /Could not identify the installed/],
    [{ secondSigner: true }, /exactly one verified APK signing certificate/],
    [{ split: " split='config.en'" }, /Use the base APK/],
    [{ user: 'Unknown command' }, /Could not determine the current Android user/],
  ];
  for (const [options, problem] of cases) {
    const fixture = installFixture(t, options);
    assert.throws(fixture.install, problem);
    assert.deepEqual(fixture.installs, []);
    if (!options.unreadable && !options.user) assert.ok(fixture.pullRemoved());
  }
  const standalone = installFixture(t, { delivery: 'release', digest: 'bb'.repeat(32) });
  assert.throws(standalone.install, /signing certificate mismatch/);
  assert.deepEqual(standalone.installs, []);
  assert.ok(standalone.pullRemoved());
});

test('failed preflight invalidates a previous published APK and receipt without executing builds', t => {
  const root = fixture(t);
  assert.throws(() => buildApk({ root, updateFrom: 'previous.apk', inspect: () => ({ issues: ['missing JDK'] }), execute: () => assert.fail('must not execute') }), /missing JDK/);
  assert.equal(fs.readdirSync(path.join(root, 'dist/android')).length, 0);
});

test('doctor discovers a complete repository-local portable JDK without changing environment', t => {
  const root = fixture(t);
  const portable = path.join(root, '.cache/android-tools/jdk/official-jdk-21');
  fs.mkdirSync(path.join(portable, 'bin'), { recursive: true });
  for (const name of ['java', 'javac', 'jar', 'keytool']) fs.writeFileSync(path.join(portable, 'bin', name + (process.platform === 'win32' ? '.exe' : '')), 'fixture');
  const env = { ANDROID_HOME: '/sdk', SMARTLINGO_ANDROID_STORE_PASSWORD: 'local mock password' };
  const report = inspectPrerequisites({ root, env, execute: (_command, _args, options) => {
    assert.equal(options.env.SMARTLINGO_ANDROID_STORE_PASSWORD, undefined);
    return 'openjdk version "21.0.9"';
  } });
  assert.equal(report.javaHome, portable);
  assert.equal(env.JAVA_HOME, undefined);
});

const localOutput = 'dist/android/local-debug';

test('failed export removes stale native output and never runs Gradle or publishes', t => {
  const root = fixture(t, localOutput);
  const oldNative = path.join(root, 'apps/android/android/app/build/outputs/apk/debug/app-debug.apk');
  fs.mkdirSync(path.dirname(oldNative), { recursive: true });
  fs.writeFileSync(oldNative, 'old native APK');
  let calls = 0;
  assert.throws(() => buildApk({ root, localDebug: true, inspect: () => ({ issues: [], javaHome: '/jdk', sdk: '/sdk' }), npm: () => '/npm-cli.js', execute: (command) => {
    if (command === 'git') return '';
    calls++;
    throw new Error('export failed');
  } }), /export failed/);
  assert.equal(calls, 1);
  assert.equal(fs.existsSync(oldNative), false);
  assert.equal(fs.readdirSync(path.join(root, localOutput)).length, 0);
});

test('a successful command without a freshly generated APK cannot publish stale output', t => {
  const root = fixture(t, localOutput);
  fs.mkdirSync(path.join(root, 'apps/learner/dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'apps/learner/dist/index.html'), '<html></html>');
  const commands = [];
  assert.throws(() => buildApk({ root, localDebug: true, inspect: () => ({ issues: [], javaHome: '/jdk', sdk: '/sdk' }), npm: () => '/npm-cli.js', execute: (command, args) => {
    if (command !== 'git') commands.push(args);
    if (args.includes('export')) fs.writeFileSync(path.join(root, 'apps/learner/dist/index.html'), '<html>fresh</html>');
    return '';
  } }), /fresh debug APK/);
  assert.equal(commands.length, 3);
  assert.equal(commands.some(args => args.includes('install')), false);
  assert.equal(fs.readdirSync(path.join(root, localOutput)).length, 0);
});

test('a successful export command that leaves no fresh index cannot sync old learner files', t => {
  const root = fixture(t, localOutput);
  fs.mkdirSync(path.join(root, 'apps/learner/dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'apps/learner/dist/index.html'), '<html>stale</html>');
  let calls = 0;
  assert.throws(() => buildApk({ root, localDebug: true, inspect: () => ({ issues: [], javaHome: '/jdk', sdk: '/sdk' }), npm: () => '/npm-cli.js', execute: (command) => {
    if (command !== 'git') calls++;
    return '';
  } }), /Fresh learner export/);
  assert.equal(calls, 1);
  assert.equal(fs.readdirSync(path.join(root, localOutput)).length, 0);
});

test('a remotely served shell config fails before export or assembly', t => {
  const root = fixture(t, localOutput);
  const configFile = path.join(root, 'apps/android/capacitor.config.json');
  const config = JSON.parse(fs.readFileSync(configFile));
  config.server.url = 'http://localhost:8081';
  fs.writeFileSync(configFile, JSON.stringify(config));
  assert.throws(() => buildApk({ root, localDebug: true, inspect: () => assert.fail('must not preflight'), execute: () => assert.fail('must not execute') }), /no remote navigation/);
  assert.equal(fs.readdirSync(path.join(root, localOutput)).length, 0);
});

test('failed signature verification prevents publication after assembly', t => {
  const root = fixture(t, localOutput);
  fs.mkdirSync(path.join(root, 'apps/learner/dist'), { recursive: true });
  const sourceApk = path.join(root, 'apps/android/android/app/build/outputs/apk/debug/app-debug.apk');
  assert.throws(() => buildApk({ root, localDebug: true, inspect: () => ({ issues: [], javaHome: '/jdk', sdk: '/sdk' }), npm: () => '/npm-cli.js', execute: (command, args) => {
    if (args.includes('export')) fs.writeFileSync(path.join(root, 'apps/learner/dist/index.html'), '<html>fresh</html>');
    if (args.includes('assembleDebug')) { fs.mkdirSync(path.dirname(sourceApk), { recursive: true }); fs.writeFileSync(sourceApk, 'unsigned'); }
    if (args.includes('verify')) throw new Error('signature invalid');
    return '';
  } }), /signature invalid/);
  assert.equal(fs.readdirSync(path.join(root, localOutput)).length, 0);
});

test('a source commit changed during assembly cannot claim the resulting APK', t => {
  const root = fixture(t, localOutput);
  const webExport = path.join(root, 'apps/learner/dist');
  const sourceApk = path.join(root, 'apps/android/android/app/build/outputs/apk/debug/app-debug.apk');
  let commit = 'before-build';
  const execute = (command, args, { cwd } = {}) => {
    if (args[0] === 'rev-parse') return commit;
    if (args.includes('export')) {
      fs.mkdirSync(webExport, { recursive: true });
      fs.writeFileSync(path.join(webExport, 'index.html'), 'fresh export');
    }
    if (args.includes('assembleDebug')) {
      fs.mkdirSync(path.dirname(sourceApk), { recursive: true });
      fs.writeFileSync(sourceApk, 'signed APK');
      commit = 'after-build';
    }
    if (args.includes('verify')) return apkSignature();
    if (args.includes('badging')) return apkBadging();
    if (args[0] === 'list') return apkList();
    if (args[0] === '--extract') {
      const destination = path.join(cwd, 'assets/public');
      fs.mkdirSync(destination, { recursive: true });
      fs.copyFileSync(path.join(webExport, 'index.html'), path.join(destination, 'index.html'));
    }
    return '';
  };
  assert.throws(() => buildApk({ root, localDebug: true, inspect: () => ({ issues: [], javaHome: '/jdk', sdk: '/sdk' }), npm: () => '/npm-cli.js', execute }), /source changed during APK assembly/);
  assert.deepEqual(fs.readdirSync(path.join(root, localOutput)), []);
});

test('bridge logging must be disabled before any private learner backup can be packaged', t => {
  const root = fixture(t, localOutput);
  const configFile = path.join(root, 'apps/android/capacitor.config.json');
  const config = JSON.parse(fs.readFileSync(configFile));
  delete config.loggingBehavior;
  fs.writeFileSync(configFile, JSON.stringify(config));
  assert.throws(() => buildApk({ root, localDebug: true, inspect: () => assert.fail('must not preflight'), execute: () => assert.fail('must not execute') }), /disabled bridge logging/);
});

function buildFixture(t, { baselineSigner, candidateSigner, candidateCode = 13, localDebug = false, release = false } = {}) {
  const root = fixture(t);
  const privateFiles = fixture(t);
  const previous = path.join(privateFiles, 'previous.apk');
  const keystore = path.join(privateFiles, 'test.keystore');
  const certificate = rootCertificates[0];
  const digest = new X509Certificate(certificate).fingerprint256.replaceAll(':', '').toLowerCase();
  if (!release) fs.writeFileSync(previous, 'previous signed APK');
  fs.writeFileSync(keystore, 'unused mock key');
  const processEnvironment = {
    SMARTLINGO_ANDROID_KEYSTORE: keystore,
    SMARTLINGO_ANDROID_KEY_ALIAS: 'test-alias',
    SMARTLINGO_ANDROID_STORE_PASSWORD: 'mock-store pass',
    SMARTLINGO_ANDROID_KEY_PASSWORD: 'mock-key pass',
  };
  const target = path.join(root, 'dist/android/SmartLingo-preview.apk');
  const sourceApk = path.join(root, 'apps/android/android/app/build/outputs/apk/debug/app-debug.apk');
  const webExport = path.join(root, 'apps/learner/dist');
  const calls = [];
  function execute(command, args, { cwd, env } = {}) {
    calls.push(args);
    for (const password of [processEnvironment.SMARTLINGO_ANDROID_STORE_PASSWORD, processEnvironment.SMARTLINGO_ANDROID_KEY_PASSWORD]) {
      assert.equal(args.includes(password), false);
    }
    if (args[0] === '-exportcert') {
      assert.equal(env.SMARTLINGO_ANDROID_STORE_PASSWORD, processEnvironment.SMARTLINGO_ANDROID_STORE_PASSWORD);
      assert.equal(env.SMARTLINGO_ANDROID_KEY_PASSWORD, undefined);
      return certificate;
    }
    if (args.includes('sign')) {
      assert.equal(env.SMARTLINGO_ANDROID_KEY_PASSWORD, processEnvironment.SMARTLINGO_ANDROID_KEY_PASSWORD);
      assert.equal(args.at(-1), sourceApk);
      fs.writeFileSync(args[args.indexOf('--out') + 1], 'signed candidate APK');
      return '';
    }
    assert.ok(Object.keys(processEnvironment).every(key => env[key] === undefined));
    if (args[0] === 'rev-parse') return 'test-commit';
    if (args.includes('export')) {
      fs.mkdirSync(webExport, { recursive: true });
      fs.writeFileSync(path.join(webExport, 'index.html'), 'fresh export');
    }
    if (args.includes('assembleDebug')) {
      fs.mkdirSync(path.dirname(sourceApk), { recursive: true });
      fs.writeFileSync(sourceApk, 'Gradle debug APK');
    }
    if (args.includes('verify')) return apkSignature(args.at(-1) === previous ? baselineSigner ?? digest : candidateSigner ?? digest);
    if (args.includes('badging')) return apkBadging({ code: args.at(-1) === previous ? 12 : candidateCode });
    if (args[0] === 'list') return apkList();
    if (args[0] === '--extract') {
      const destination = path.join(cwd, 'assets/public');
      fs.mkdirSync(destination, { recursive: true });
      fs.copyFileSync(path.join(webExport, 'index.html'), path.join(destination, 'index.html'));
    }
    return '';
  }
  const buildMode = release ? { release } : localDebug ? { localDebug } : { updateFrom: previous };
  return { root, previous, target, digest, calls, build: (options = {}) => buildApk({
    root, ...buildMode, processEnvironment,
    inspect: () => ({ issues: [], javaHome: '/jdk', javaVersion: '21', sdk: '/sdk', node: '24.19.0', npmVersion: '11.17.0' }),
    npm: () => '/npm-cli.js', execute, ...options,
  }) };
}

test('a delivery build uses the previous APK signer and records both verified package identities', t => {
  const update = buildFixture(t);
  const { provenance, target } = update.build();
  assert.equal(target, update.target);
  assert.equal(fs.readFileSync(target, 'utf8'), 'signed candidate APK');
  assert.equal(provenance.delivery, 'update');
  assert.equal(provenance.versionCode, 13);
  assert.equal(provenance.signerCertificateSha256, update.digest);
  assert.deepEqual(provenance.previous, {
    applicationId: packageId, versionCode: 12, versionName: 'test-preview', signerCertificateSha256: update.digest,
    sha256: createHash('sha256').update(fs.readFileSync(update.previous)).digest('hex'),
  });
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(path.dirname(target), 'SmartLingo-preview.provenance.json'), 'utf8')), provenance);
});

test('delivery stops before export when the previous APK or its original key is unavailable', t => {
  const mismatch = buildFixture(t, { baselineSigner: signer });
  assert.throws(mismatch.build, /signing certificate mismatch/);
  assert.ok(!mismatch.calls.some(args => args.includes('export')));
  assert.ok(!fs.existsSync(mismatch.target));
  assert.ok(fs.existsSync(mismatch.previous));

  const missing = buildFixture(t);
  assert.throws(() => missing.build({ processEnvironment: {} }), /original signing key/);
  assert.throws(() => missing.build({ updateFrom: path.join(missing.root, 'missing.apk') }), /previous APK is missing/);
  assert.ok(!missing.calls.some(args => args.includes('export')));
  assert.ok(!fs.existsSync(missing.target));
});

test('delivery rejects a final signer mismatch and equal or lower version codes', t => {
  for (const [options, error] of [
    [{ candidateSigner: signer }, /signing certificate mismatch/],
    [{ candidateCode: 12 }, /version code 12 must be higher than 12/],
    [{ candidateCode: 11 }, /version code 11 must be higher than 12/],
  ]) {
    const update = buildFixture(t, options);
    assert.throws(update.build, error);
    assert.ok(!fs.existsSync(update.target));
    assert.ok(!fs.existsSync(path.join(path.dirname(update.target), 'SmartLingo-preview.provenance.json')));
  }
});

test('standalone release builds with the configured key without a previous APK', t => {
  const release = buildFixture(t, { release: true });
  const { provenance, target } = release.build();
  assert.equal(target, release.target);
  assert.equal(provenance.schemaVersion, 3);
  assert.equal(provenance.delivery, 'release');
  assert.equal(provenance.applicationId, packageId);
  assert.equal(provenance.versionCode, 13);
  assert.equal(provenance.signerCertificateSha256, release.digest);
  assert.equal(Object.hasOwn(provenance, 'previous'), false);
  assert.equal(release.calls.some(args => args.includes(release.previous)), false);
  assert.equal(fs.readFileSync(target, 'utf8'), 'signed candidate APK');
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(path.dirname(target), 'SmartLingo-preview.provenance.json'), 'utf8')), provenance);
});

test('standalone release rejects a missing signing key and a different final signer', t => {
  const release = buildFixture(t, { release: true, candidateSigner: signer });
  assert.throws(() => release.build({ processEnvironment: {} }), /signing key/);
  assert.ok(!release.calls.some(args => args.includes('export')));
  assert.throws(release.build, /built APK must match the configured signing key/);
  assert.deepEqual(fs.readdirSync(path.dirname(release.target)), []);
});

test('an old APK in the output directory is preserved and local debug uses a separate destination', t => {
  const update = buildFixture(t, { localDebug: true });
  assert.throws(() => update.build({ localDebug: false, updateFrom: update.target }), /Keep the previous APK outside generated build folders/);
  assert.equal(fs.readFileSync(update.target, 'utf8'), 'stale');
  const result = update.build();
  assert.equal(result.provenance.delivery, 'local-debug');
  assert.equal(result.target, path.join(update.root, localOutput, 'SmartLingo-preview.apk'));
  assert.equal(fs.readFileSync(update.target, 'utf8'), 'stale');
  assert.ok(!update.calls.some(args => args.includes('sign') || args[0] === '-exportcert'));
});
