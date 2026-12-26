// Run with Node.js 20+ on macOS. No SSH host, personal configuration or credentials.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const zip = fileURLToPath(new URL('../assets/downloads/sftp-transfer-check.zip', import.meta.url));
const sha = path => createHash('sha256').update(readFileSync(path)).digest('hex');
assert.equal(sha(zip), '8fb01dafb0893b5edad5b84929db8731a9d8f94bf42ac65d0acde9818786b544');
const root = mkdtempSync(join(tmpdir(), 'sftp-dotfile-'));
try {
  execFileSync('/usr/bin/tar', ['-xf', zip], { cwd: root });
  const source = join(root, 'sftp-transfer-check');
  const manifest = readFileSync(join(source, 'SHA256SUMS'), 'utf8').trimEnd()
    .split('\n').map(line => [line.slice(66), line.slice(0, 64)]);
  assert.equal(manifest.length, 5);
  const cases = [];
  for (const explicit of [false, true]) {
    const dest = join(root, explicit ? 'named' : 'glob');
    mkdirSync(dest);
    const commands = ['get *'];
    if (explicit) commands.push('get .hidden-check.txt');
    // sftp-server inherits the initial cwd; lcd only changes the client side.
    execFileSync('/usr/bin/sftp', ['-D', '/usr/libexec/sftp-server', '-b', '-'], {
      cwd: source, input: ['lcd ../' + (explicit ? 'named' : 'glob'), ...commands, ''].join('\n'),
      timeout: 10000
    });
    const files = readdirSync(dest);
    const missing = [];
    for (const [name, hash] of manifest) {
      if (!files.includes(name)) missing.push(name);
      else assert.equal(sha(join(dest, name)), hash, name);
    }
    assert.deepEqual(missing, explicit ? [] : ['.hidden-check.txt']);
    cases.push({ commands, exit: 0, matched: manifest.length - missing.length, missing });
  }
  console.log(JSON.stringify({ transport: 'local OpenSSH SFTP pipes', payloads: 5, cases }, null, 2));
} finally {
  rmSync(root, { recursive: true, force: true });
}
