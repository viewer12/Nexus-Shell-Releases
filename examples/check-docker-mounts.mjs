// Offline Linux path examples only. No daemon access, file reads or network.
// Assumes resolved paths, ordinary directories and no extra mounts in the container.
import assert from 'node:assert/strict';
import { posix as path } from 'node:path';

const mounts = [
  { Type: 'bind', Destination: '/data', Source: '/srv/app' },
  { Type: 'bind', Destination: '/data/cache', Source: '/mnt/fast' },
  { Type: 'tmpfs', Destination: '/data/cache/tmp' },
  { Type: 'volume', Destination: '/data/uploads', Name: 'uploads' },
];

function candidate(file, entries) {
  const matches = entries.filter(({ Destination: dir }) =>
    file === dir || file.startsWith(dir === '/' ? '/' : dir + '/'));
  const mount = matches.sort((a, b) => b.Destination.length - a.Destination.length)[0];
  if (!mount) return 'unmapped';
  if (mount.Type !== 'bind') return mount.Type;
  return path.join(mount.Source, path.relative(mount.Destination, file));
}

const cases = [
  ['/data/export.csv', '/srv/app/export.csv'],
  ['/data/cache', '/mnt/fast'],
  ['/data/cache/index.db', '/mnt/fast/index.db'],
  ['/data/cache-old/index.db', '/srv/app/cache-old/index.db'],
  ['/data/cache/tmp/part', 'tmpfs'],
  ['/data/uploads/photo.jpg', 'volume'],
  ['/database/index.db', 'unmapped'],
];
for (const [file, expected] of cases) {
  assert.equal(candidate(file, mounts), expected);
  assert.equal(candidate(file, [...mounts].reverse()), expected);
  console.log(file, '=>', expected);
}
