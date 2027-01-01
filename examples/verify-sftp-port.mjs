// Only tests local argument parsing. The stand-in never opens a connection.
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, writeFileSync, unlinkSync, rmdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'sftp-port-'));
const stub = join(dir, 'print-arguments');
try {
  writeFileSync(stub, '#!/bin/sh\nprintf "arg:%s\\n" "$@" >&2\n', {mode: 0o700, flag: 'wx'});
  const results = [];
  for (const [flag, expectedHost, expectedPort] of [
    ['-p', '2200', null],
    ['-P', 'example-target', '2200'],
  ]) {
    const run = spawnSync('/usr/bin/sftp',
      ['-S', stub, '-F', '/dev/null', flag, '2200', 'example-target'],
      {encoding: 'utf8', timeout: 5000});
    if (run.error) throw run.error;
    // The stub exits without speaking SFTP, so a failed handshake is expected.
    const args = run.stderr.split(/\r?\n/).filter(s => s.startsWith('arg:')).map(s => s.slice(4));
    assert.equal(args.at(-1), 'sftp', 'Expected OpenSSH subsystem invocation');
    const host = args.at(-2);
    const port = args.join(' ').match(/(?:^| )-o *Port[= ](\d+)\b/i)?.[1] ?? null;
    assert.equal(host, expectedHost);
    assert.equal(port, expectedPort);
    results.push({flag, host, explicitPort: port});
  }
  console.table(results);
} finally {
  unlinkSync(stub);
  rmdirSync(dir);
}
