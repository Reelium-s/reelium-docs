// Stops when something that must never be public is in the files to commit or in the built site.
// usage: npm run check   (after npm run docs:build)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const tracked = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { encoding: 'utf8' }).split('\0').filter((f) => f && fs.existsSync(f));
const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])) : []);
const built = walk('docs/.vitepress/dist');
const problems = [];

const FORBIDDEN_FILE = /\.(exe|dll|msi|zip|7z|db|sqlite|pem|key|mp4|mkv|avi|srt|nfo)$|(^|\/)(\.env[^/]*|credentials[^/]*|config\.yaml|reelium\.json)$/i;
const PATTERNS = {
  'secret-shaped value': /gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|sk-[A-Za-z0-9_-]{24,}/,
  'user profile path': /[\\/](Users|home)[\\/]+[A-Za-z0-9._-]+/,
  'development path': /D:[\\/]+workspace|[\\/]devenv[\\/]/i,
  'e-mail address': /[A-Za-z0-9._+-]+@[A-Za-z0-9-]+\.(com|net|org|kr|io|me)\b/,
  'IPv4 address': /\b(?!127\.0\.0\.1\b|0\.0\.0\.0\b)(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/,
  'private repository address': /Reelium-s\/(reelium-cli|reelium(?![-\w]))/i,
  'work code other than the examples': /(?<![A-Za-z0-9])(?!DEMO-|SHA-|UTF-|GHSA-|MIT-|RFC-|ISO-|CP-)[A-Z]{3,6}-\d{3,5}(?![A-Za-z0-9])/
};
// notices of other people's software must be published as written, with their authors' addresses
const NOTICE = /(third-party-notices\.txt|Manrope-OFL\.txt)$/;

for (const file of [...tracked, ...built]) {
  const name = file.replaceAll('\\', '/');
  if (FORBIDDEN_FILE.test(name)) problems.push(`${name}: a file that is never published`);
  const data = fs.readFileSync(file);
  if (name.endsWith('.png')) {
    // only pixel data and colour chunks: no text or EXIF chunk that could carry a path or a name
    for (let at = 8; at + 8 <= data.length; at += 12 + data.readUInt32BE(at)) {
      const type = data.toString('latin1', at + 4, at + 8);
      if (['tEXt', 'zTXt', 'iTXt', 'eXIf'].includes(type)) problems.push(`${name}: PNG ${type} chunk`);
    }
    continue;
  }
  // bundles of the site generator are third-party code; the pages built from our text are the .html files and *.md.*.js
  if (/dist\/.*\.(woff2?|js|css)$/.test(name) && !/\.md\.[\w-]+(\.lean)?\.js$|@localSearchIndex/.test(name)) continue;
  if (name === 'package-lock.json' || name === 'scripts/check.mjs') continue;
  data.toString('utf8').split('\n').forEach((line, n) => {
    for (const [kind, rx] of Object.entries(PATTERNS)) {
      if (kind === 'e-mail address' && NOTICE.test(name)) continue;
      if (kind === 'IPv4 address' && NOTICE.test(name)) continue;
      if (rx.test(line)) problems.push(`${name}:${n + 1}: ${kind}`); // never the value
    }
  });
}
console.log(`checked ${tracked.length} files to commit and ${built.length} built files`);
if (problems.length) { console.error([...new Set(problems)].slice(0, 40).join('\n')); process.exit(1); }
console.log('no problem found');
