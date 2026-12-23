import { execFileSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';

const git = (...args) => execFileSync('git', args, { maxBuffer: 8 * 1024 * 1024 });
const allowed = /^(?:(?:src|tests|scripts|docs|examples|\.github)\/[^\\]+|assets\/[a-z\d-]+\.png|[A-Z_]+(?:\.de)?\.md|LICENSE|NOTICE|\.gitignore|\.gitattributes|\.env\.example)$/;
const disallowed = /(?:^|\/)(?:bin|obj|artifacts|node_modules|\.env(?!\.example$)|workspace\.json|workspace\.lock)(?:\/|$)|\.(?:dll|exe|zip|db|sqlite|pem|pfx|key)$/i;
const screenshots = new Set(['docs/screenshots/AION-Chats.jpg', 'docs/screenshots/AION-Projects.jpg']);
const sensitive = [
  /-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----/,
  /\b(?:github_pat_[A-Za-z0-9_]{20,}|gh[pousr]_[A-Za-z0-9]{24,}|sk-[A-Za-z0-9_-]{20,})\b/,
  /(?:mysql|postgres(?:ql)?|mongodb(?:\+srv)?):\/\/[^\s:@]+:[^\s@]+@/i,
  /(?:secret|password|api[_-]?key)\s*[:=]\s*["'][A-Za-z0-9+/=_-]{20,}["']/i,
  /(?:[A-Z]:[\\/](?:Users[\\/]|M&K Industries[\\/]))|\b[\w.+-]+@(?:gmail|outlook|hotmail)\.[a-z]+\b/i,
];
let checked = 0;
const seen = new Set();
function inspect(path, bytes) {
  if (!allowed.test(path) || disallowed.test(path)) throw new Error('Review unexpected path: ' + path);
  if (bytes.length > 3 * 1024 * 1024) throw new Error('Review oversized file: ' + path);
  if (path.endsWith('.png')) {
    if (bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') throw new Error('Invalid PNG: ' + path);
  } else if (screenshots.has(path)) {
    if (bytes.subarray(0, 3).toString('hex') !== 'ffd8ff' || bytes.subarray(-2).toString('hex') !== 'ffd9')
      throw new Error('Invalid JPEG screenshot: ' + path);
  } else {
    if (bytes.includes(0)) throw new Error('Unexpected binary: ' + path);
    if (!path.endsWith('/audit.mjs') && sensitive.some(pattern => pattern.test(bytes.toString('utf8'))))
      throw new Error('Review suspected secret or private data in: ' + path);
  }
  checked++;
}

for (const commit of git('rev-list', '--all').toString().trim().split(/\s+/).filter(Boolean)) {
  for (const descriptor of git('ls-tree', '-rz', commit).toString().split('\0').filter(Boolean)) {
    const [info, path] = descriptor.split('\t');
    const [mode, kind, oid] = info.split(' ');
    if (kind !== 'blob' || mode === '120000') throw new Error('Review link or submodule: ' + path);
    const key = oid + ':' + path;
    if (seen.has(key)) continue;
    inspect(path, git('cat-file', 'blob', oid));
    seen.add(key);
  }
}
for (const path of git('ls-files', '-z', '--cached', '--others', '--exclude-standard').toString().split('\0').filter(Boolean)) {
  if (!statSync(path).isFile()) throw new Error('Review special path: ' + path);
  inspect(path, readFileSync(path));
}
console.log('PASS release-path and sensitive-data checks, ' + checked + ' current and historical file entries.');
