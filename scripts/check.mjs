// Stops when something that must never be public is in the files to commit, in the built site
// or anywhere in the Git history, and when there is no built site to look at.
// usage: npm run check   (after npm run docs:build)   or: node scripts/check.mjs <built folder>
// It reads text, file names and PNG chunks. It cannot read what a picture shows: look at those.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28 });
const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])) : []);
const problems = new Set();

const FORBIDDEN_FILE = /\.(exe|dll|msi|zip|7z|db|sqlite|pem|key|mp4|mkv|avi|srt|nfo|map)$|(^|\/)(\.env[^/]*|credentials[^/]*|config\.yaml|reelium\.json)$/i;
const PATTERNS = {
  'secret-shaped value': /gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|sk-[A-Za-z0-9_-]{24,}/,
  'user profile path': /[\\/](Users|home)[\\/]+[A-Za-z0-9._-]+/,
  'development path': /D:[\\/]+workspace|[\\/]devenv[\\/]/i,
  'e-mail address': /[A-Za-z0-9._+-]+@[A-Za-z0-9-]+\.(com|net|org|kr|io|me)\b/,
  'IPv4 address': /\b(?!127\.0\.0\.1\b|0\.0\.0\.0\b)(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/,
  'private repository address': /github\.com[/:]Reelium-s\/(reelium-cli|reelium(?![-\w]))/i,
  'work code other than the examples': /(?<![A-Za-z0-9])(?!DEMO-|SHA-|UTF-|GHSA-|MIT-|RFC-|ISO-|CP-)[A-Z]{3,6}-\d{3,5}(?![A-Za-z0-9])/
};
// notices of other people's software are published as written, with their authors' addresses
const NOTICE = /(third-party-notices\.txt|Manrope-OFL\.txt)$/;
// addresses that are public by design
const PUBLIC_ADDRESS = /[\w.+-]*@users\.noreply\.github\.com|noreply@(anthropic|github)\.com/g;

function scanText(text, name, where) {
  text.split('\n').forEach((line, n) => {
    const read = line.replace(PUBLIC_ADDRESS, '');
    for (const [kind, rx] of Object.entries(PATTERNS)) {
      if ((kind === 'e-mail address' || kind === 'IPv4 address') && NOTICE.test(name)) continue;
      if (rx.test(read)) problems.add(`${where}:${n + 1}: ${kind}`); // never the value
    }
  });
}

function scan(data, name, where) {
  if (FORBIDDEN_FILE.test(name)) problems.add(`${where}: a file that is never published`);
  if (name.endsWith('.png')) {
    for (let at = 8; at + 8 <= data.length; at += 12 + data.readUInt32BE(at)) {
      const type = data.toString('latin1', at + 4, at + 8);
      if (['tEXt', 'zTXt', 'iTXt', 'eXIf'].includes(type)) problems.add(`${where}: PNG ${type} chunk`);
    }
    return;
  }
  // package-lock names public packages only; this file holds the patterns themselves
  if (name.endsWith('package-lock.json') || name.endsWith('scripts/check.mjs')) return;
  scanText(data.toString('utf8'), name, where);
}

// 1. the files to commit
const tracked = git('ls-files', '-co', '--exclude-standard', '-z').split('\0').filter((f) => f && fs.existsSync(f));
for (const f of tracked) scan(fs.readFileSync(f), f.replaceAll('\\', '/'), f);

// 2. the built site. An empty or half built folder must not pass.
const dist = process.argv[2] ?? 'docs/.vitepress/dist';
const built = walk(dist);
const names = built.map((f) => path.relative(dist, f).replaceAll('\\', '/'));
for (const [what, rx] of [['index.html', /^index\.html$/], ['404.html', /^404\.html$/], ['the English index.html', /^en\/index\.html$/], ['a page script', /^assets\/.+\.js$/], ['a style sheet', /\.css$/], ['the search index', /@localSearchIndex.+\.js$/]]) {
  if (!names.some((n) => rx.test(n))) problems.add(`built site: ${what} is missing`);
}
// Script and style bundles hold the generator's own code. They are read for everything that can
// only be ours or a mistake; two patterns that minified code matches by accident are left out.
const OURS = /\.md\.[\w-]+(\.lean)?\.js$|@localSearchIndex/;
for (const f of built) {
  const name = f.replaceAll('\\', '/');
  if (/\.woff2?$/.test(name)) continue;
  if (/\.(js|css)$/.test(name) && !OURS.test(name)) {
    const text = fs.readFileSync(f, 'utf8');
    for (const kind of ['secret-shaped value', 'user profile path', 'development path', 'private repository address', 'e-mail address', 'IPv4 address']) {
      if (PATTERNS[kind].test(text.replace(PUBLIC_ADDRESS, ''))) problems.add(`${name}: ${kind}`);
    }
    if (/sourceMappingURL=/.test(text)) problems.add(`${name}: names a source map`);
    continue;
  }
  scan(fs.readFileSync(f), name, name);
}

// 2b. both languages have every page, English pages are in English, and every page carries what a
// search engine reads. While seo.mjs keeps indexing off, a page without noindex stops the check.
const { indexing, site } = await import('../docs/.vitepress/seo.mjs');
const pages = names.filter((n) => n.endsWith('.html') && n !== '404.html');
const KOREAN_HERE = { 'en/cli/guide.html': ['예시 이름'], 'en/start/setup.html': ['언어'], 'en/support/faq.html': ['언어'] };
const taken = new Map();
for (const n of pages) {
  const html = fs.readFileSync(path.join(dist, n), 'utf8');
  const other = n.startsWith('en/') ? n.slice(3) : `en/${n}`;
  if (!pages.includes(other)) problems.add(`${n}: has no page in the other language`);
  const one = (rx) => [...html.matchAll(rx)].map((m) => m[1]);
  const title = one(/<title>([^<]*)<\/title>/g);
  const about = one(/<meta name="description" content="([^"]*)"/g);
  const canonical = one(/<link rel="canonical" href="([^"]*)"/g);
  if (title.length !== 1 || about.length !== 1 || !about[0]) problems.add(`${n}: title or description is missing or double`);
  for (const [what, v] of [['title', title[0]], ['description', about[0]]]) {
    if (taken.has(what + v)) problems.add(`${n}: the same ${what} as ${taken.get(what + v)}`);
    taken.set(what + v, n);
  }
  if (canonical.length !== 1 || canonical[0] !== site + n.replace(/(^|\/)index\.html$/, '$1')) problems.add(`${n}: wrong canonical address`);
  if (!indexing && !/<meta name="robots" content="noindex"/.test(html)) problems.add(`${n}: noindex is missing`);
  if (indexing && n !== 'en/journey.html' && /<meta name="robots"/.test(html)) problems.add(`${n}: noindex while indexing is on`);
  if (n.startsWith('en/')) {
    let text = html.slice(html.indexOf('<main')).split('</main>')[0].replace(/<[^>]*>/g, ' ');
    for (const word of KOREAN_HERE[n] ?? []) text = text.replaceAll(word, '');
    if (/[가-힣]/.test(text)) problems.add(`${n}: Korean text on an English page`);
  }
}
if (indexing !== names.includes('sitemap.xml')) problems.add(`built site: the sitemap does not fit indexing ${indexing}`);

// 3. every commit that would become public: people, messages and every file that ever existed
const commits = git('rev-list', '--all').split('\n').filter(Boolean);
for (const c of commits) {
  const [author, committer, ...message] = git('log', '-1', '--format=%ae%n%ce%n%B', c).split('\n');
  for (const mail of [author, committer]) if (!mail.endsWith('@users.noreply.github.com') && mail !== 'noreply@github.com') problems.add(`commit ${c.slice(0, 8)}: an author address that is not a noreply address`);
  scanText(message.join('\n'), '', `commit ${c.slice(0, 8)} message`);
}
const blobs = new Map();
for (const line of git('rev-list', '--objects', '--all').split('\n')) {
  const [id, ...rest] = line.split(' ');
  if (rest.length) blobs.set(id, rest.join(' '));
}
let history = 0;
for (const [id, name] of blobs) {
  if (git('cat-file', '-t', id).trim() !== 'blob') continue;
  history++;
  scan(execFileSync('git', ['cat-file', 'blob', id], { maxBuffer: 1 << 28 }), name, `history ${id.slice(0, 8)} ${name}`);
}

console.log(`checked ${tracked.length} files, ${built.length} built files, ${commits.length} commits with ${history} past file versions`);
console.log(`refs: ${git('for-each-ref', '--format=%(refname)').split('\n').filter(Boolean).join(' ')}`);
if (problems.size) { console.error([...problems].slice(0, 40).join('\n')); process.exit(1); }
console.log('no problem found');
