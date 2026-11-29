import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repository = fileURLToPath(new URL('../', import.meta.url));
const folderId = '1ixuZ1ZR-NnYeoA15sCN9d4AQCuoLi42_';
const remote = 'smartlingo_drive:';
const applicationId = 'com.smartlingo.preview';
const sha256Pattern = /^[a-f0-9]{64}$/i;
const versionNamePattern = /^[a-z0-9][a-z0-9._-]{0,79}$/i;

function execute(command, args, options) {
  return execFileSync(command, args, { encoding: 'utf8', windowsHide: true, ...options });
}

function drive(run, operation, args, output = 'pipe') {
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^RCLONE_/i.test(key)));
  env.RCLONE_CONFIG_SMARTLINGO_DRIVE_TYPE = 'drive';
  const token = process.env.RCLONE_CONFIG_SMARTLINGO_DRIVE_TOKEN;
  if (token) env.RCLONE_CONFIG_SMARTLINGO_DRIVE_TOKEN = token;
  try {
    return run('rclone', ['--config', '/notfound', '--drive-root-folder-id', folderId,
      '--drive-skip-shortcuts', ...args], { env, stdio: ['ignore', output, 'pipe'] });
  } catch (error) {
    // Rclone errors can include credential configuration or HTTP request details.
    const status = Number.isInteger(error.status) ? ` (rclone exit ${error.status})` : '';
    throw new Error(`Google Drive ${operation} failed in the dedicated SmartLingo folder${status}. Check the workflow's Drive credentials and folder access.`);
  }
}

function withScratchFile(filename, operation) {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'smartlingo-drive-'));
  const file = path.join(scratch, filename);
  try {
    return operation(file, scratch);
  } finally {
    fs.rmSync(file, { force: true });
    fs.rmdirSync(scratch);
  }
}

function readFromDrive(run, filename, verify) {
  return withScratchFile('download.apk', downloaded => {
    const output = fs.openSync(downloaded, 'wx', 0o600);
    try {
      drive(run, 'download', ['cat', `${remote}${filename}`], output);
    } finally {
      fs.closeSync(output);
    }
    return verify(downloaded);
  });
}

function hashFile(file, algorithm = 'sha256') {
  return createHash(algorithm).update(fs.readFileSync(file)).digest('hex');
}

export function fetchPreviousApk(filename, expectedHash, target, run = execute) {
  if (!/^SmartLingo-[a-z0-9._-]{1,150}\.apk$/i.test(filename ?? '')) {
    throw new Error('Enter the exact SmartLingo APK filename from ggdrive.');
  }
  if (!sha256Pattern.test(expectedHash ?? '')) {
    throw new Error('Enter the complete SHA-256 of the APK installed on your device.');
  }
  const metadata = JSON.parse(drive(run, 'previous APK lookup', ['lsjson', '--stat', `${remote}${filename}`]));
  if (metadata?.IsDir !== false || metadata.Name !== filename) {
    throw new Error('The previous APK must be a file with the exact supplied filename in ggdrive.');
  }
  readFromDrive(run, filename, downloaded => {
    if (hashFile(downloaded) !== expectedHash.toLowerCase()) {
      throw new Error('The previous APK in ggdrive does not match the supplied SHA-256.');
    }
    fs.copyFileSync(downloaded, target, fs.constants.COPYFILE_EXCL);
  });
}

function readUpdateReceipt(root, previousApk, run) {
  const directory = path.join(root, 'dist/android');
  const candidate = path.join(directory, 'SmartLingo-preview.apk');
  const receipt = JSON.parse(fs.readFileSync(path.join(directory, 'SmartLingo-preview.provenance.json'), 'utf8'));
  const env = { ...process.env };
  delete env.RCLONE_CONFIG_SMARTLINGO_DRIVE_TOKEN;
  const commit = run('git', ['rev-parse', 'HEAD'], { cwd: root, env }).trim();
  const dirty = run('git', ['status', '--porcelain'], { cwd: root, env }).trim();
  if (receipt?.schemaVersion !== 3 || receipt.delivery !== 'update' || receipt.dirty !== false ||
      dirty || !/^[a-f0-9]{40}$/.test(commit) || receipt.commit !== commit ||
      typeof receipt.sha256 !== 'string' || !sha256Pattern.test(receipt.sha256)) {
    throw new Error('Drive upload requires an update receipt from the current clean checkout.');
  }

  const previous = receipt.previous;
  if (receipt.applicationId !== applicationId || previous?.applicationId !== applicationId ||
      !sha256Pattern.test(receipt.signerCertificateSha256 ?? '') ||
      receipt.signerCertificateSha256 !== previous.signerCertificateSha256 ||
      !Number.isSafeInteger(previous.versionCode) || previous.versionCode < 1 ||
      !Number.isSafeInteger(receipt.versionCode) || receipt.versionCode <= previous.versionCode ||
      !versionNamePattern.test(receipt.versionName ?? '') || !versionNamePattern.test(previous.versionName ?? '')) {
    throw new Error('The APK receipt does not verify a same-package, same-signer update with a higher version code.');
  }
  if (hashFile(previousApk) !== previous.sha256) {
    throw new Error('The previous APK no longer matches the update receipt.');
  }
  return { candidate, receipt };
}

export function uploadUpdate(previousApk, { root = repository, run = execute } = {}) {
  const { candidate, receipt } = readUpdateReceipt(root, previousApk, run);
  const { versionName, versionCode, previous, commit, sha256, bytes } = receipt;
  const filename = `SmartLingo-${versionName}-${commit.slice(0, 12)}-${sha256.slice(0, 12)}.apk`;
  const destination = `${remote}${filename}`;
  withScratchFile(filename, (staged, directory) => {
    fs.copyFileSync(candidate, staged);
    if (fs.statSync(staged).size !== bytes || bytes < 1 || hashFile(staged) !== sha256) {
      throw new Error('The generated APK does not match the update receipt.');
    }
    // Ubuntu's rclone 1.60.1 enforces --immutable for directory copies, but not single-file copyto.
    drive(run, 'upload', ['copy', directory, remote, '--checksum', '--immutable']);
  });
  const md5 = readFromDrive(run, filename, downloaded => {
    if (fs.statSync(downloaded).size !== bytes || hashFile(downloaded) !== sha256) {
      throw new Error('The uploaded APK failed Drive read-back verification.');
    }
    return hashFile(downloaded, 'md5');
  });

  const metadata = JSON.parse(drive(run, 'metadata lookup', ['lsjson', '--stat', '--hash', destination]));
  const remoteMd5 = metadata?.Hashes?.md5 ?? metadata?.Hashes?.MD5;
  if (metadata?.IsDir !== false || metadata.Name !== filename || metadata.Size !== bytes || remoteMd5 !== md5 ||
      !/^[a-z0-9_-]+$/i.test(metadata.ID ?? '')) {
    throw new Error('The Drive file ID could not be verified for the uploaded APK.');
  }
  return { filename, link: `https://drive.google.com/file/d/${metadata.ID}/view`, receipt };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command, ...args] = process.argv.slice(2);
  try {
    if (command === 'fetch' && args.length === 3) {
      fetchPreviousApk(...args);
      console.log('Verified the previous APK SHA-256.');
    } else if (command === 'upload' && (args.length === 1 || (args.length === 2 && args[1] === '--folder-summary'))) {
      const { filename, link, receipt } = uploadUpdate(args[0]);
      const { versionName, versionCode, previous, commit, sha256, signerCertificateSha256 } = receipt;
      const location = args[1] === '--folder-summary'
        ? `Find \`${filename}\` in the [dedicated ggdrive folder](https://drive.google.com/drive/folders/${folderId}).`
        : `[Download ${filename} from ggdrive](${link})`;
      console.log([
        '## SmartLingo Android APK', '',
        location, '',
        `- Version ${versionName} (code ${versionCode})`,
        `- Verified update from ${previous.versionName} (code ${previous.versionCode})`,
        `- Source SHA \`${commit}\``,
        `- Signing certificate SHA-256 \`${signerCertificateSha256}\``,
        `- Drive read-back SHA-256 \`${sha256}\``,
      ].join('\n'));
    } else {
      throw new Error('Use fetch FILENAME SHA256 OUTPUT.apk or upload PREVIOUS.apk [--folder-summary].');
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
