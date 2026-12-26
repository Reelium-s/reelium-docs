// The one place that names the Reelium CLI this site describes. It has its own versions, apart from
// those of Reelium in release.mjs. While `published` is false no page links to a file and every page
// says that it cannot be downloaded yet. To offer a release: put its files on the release page, check
// their hashes there, fill in `bytes` and `sha256` below, run scripts/cli-commands.mjs with that
// program and set `published` to true.
import contract from './cli-contract.json' with { type: 'json' };

const repo = 'https://github.com/Reelium-s/reelium-release/releases';
const version = '0.7.7-rc.1';
const tag = `cli-v${version}`; // Reelium's own tags are v<version>
const file = (end) => `reelium-cli-${version}-${end}.zip`;

if (contract.version !== version) throw new Error(`cli-contract.json is of ${contract.version}, not ${version}: run scripts/cli-commands.mjs`);

export const cli = {
  version,
  published: false,
  page: `${repo}/tag/${tag}`,
  base: `${repo}/download/${tag}/`,
  files: [
    { os: 'Windows', arch: 'x64', name: file('windows-x64'), bytes: 9111216, sha256: '77a546f6e4c7c6514d3fc5fc60bf7e7cfa75b4392d5d4d6a6bd94738c5cf9bce' },
    { os: 'macOS', arch: 'ARM64', name: file('macos-arm64'), bytes: 8615790, sha256: '4bcd027f3ca6a46713cb0b28d1cdc083306338ee8f137be8d320703ad66b293c' },
    { os: 'Linux', arch: 'x64', name: file('linux-x64'), bytes: 8892585, sha256: '28bffc88c4f20b8b75a57b57fdfdd63af51193c13ea2e4e71148c9259a5de535' },
    { os: 'Linux', arch: 'ARM64', name: file('linux-arm64'), bytes: 8242409, sha256: 'b7c3b311f6833e55b5e7a0ce882c56381267a9419dfa3ad3e8ba9d1603a74a79' }
  ],
  sums: 'SHA256SUMS.txt',
  // what a backup has to be: from the program itself, and the first Reelium that makes such a one
  formats: contract.backup_formats.join(', '),
  schemas: contract.database_schemas.map((s) => `${s.upstream}/${s.reelium}`).join(', '),
  reelium: '0.29.3',
  // the newest Reelium known to make such backups: check it at each release of Reelium
  tested: '0.30.11-rc.1'
};

if (cli.published && cli.files.some((f) => !f.bytes || !f.sha256)) throw new Error('cli.mjs: published without the size and hash of every file');
