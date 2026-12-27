// The one place that names the release this site offers. For a new release change `version`, the
// sizes and hashes, and `previous`; the pages build every name and address from here. `published`
// stays false until the files below are on the release page and their hashes were checked there;
// until then no link points to them and the download page offers the release in `previous`.
const repo = 'https://github.com/Reelium-s/reelium-release/releases';
const version = '0.31.0-rc.1';
const portable = (end) => `reelium-portable-${version}${end}`;
const image = (arch) => `reelium-image-${version}-${arch}.tar.gz`;

export const release = {
  version,
  published: true,
  page: `${repo}/tag/v${version}`,
  all: repo,
  base: `${repo}/download/v${version}/`,
  // one card each; `level` is 'full' or 'preview', which the pages put into words; `guide` is the installation page of that platform
  platforms: [
    { id: 'windows', title: 'Windows', level: 'full', needs: 'Windows 11', guide: '/start/install#windows', files: [
      { arch: 'x64', name: portable('.zip'), bytes: 48230243, sha256: '37264f0b7950e3b97e3e11b4d18417da431a93db1de4c8e22037c168f6d4bb2d' }
    ] },
    { id: 'macos', title: 'macOS', level: 'preview', needs: 'Apple Silicon', guide: '/start/install#macos', files: [
      { arch: 'ARM64', name: portable('-macos-arm64.tar.gz'), bytes: 47352772, sha256: '00a69d8646e72f3094d4f33afcfda0602c5e98b1a10030cd67c9e22932578f95' }
    ] },
    { id: 'linux', title: 'Linux', level: 'preview', needs: { ko: '데스크톱/헤드리스', en: 'Desktop or headless' }, guide: '/start/install#linux', files: [
      { arch: 'x64', name: portable('-linux-x64.tar.gz'), bytes: 46728702, sha256: '171b522c680c3af30d1a9e3a9500c5608aad3167dd2de1ee263fabf85e3183e2' },
      { arch: 'ARM64', name: portable('-linux-arm64.tar.gz'), bytes: 43268026, sha256: '71fa2ed8be32b8e51100f7e7256b02b126ec23962c294c52e5232c633a63b583' }
    ] },
    { id: 'docker', title: 'Docker', level: 'preview', needs: '', guide: '/start/docker#docker', files: [
      { arch: 'amd64', name: image('amd64'), bytes: 76308130, sha256: 'a39c292a6a2bfc5e30cf3f6e8ff7a44d8cfc8165fd387abdd999e4c6438879f8' },
      { arch: 'arm64', name: image('arm64'), bytes: 70788438, sha256: 'ea48d32889c5d3e70ff1905281706a06240e6b2d7e6ce2dbcaafbad131ba0b99' }
    ], settings: [
      { name: 'compose.yaml', bytes: 1963, sha256: '0808e96aa1191fe470a77a00bf51ac27d8869ea10001fc25fbca67ec54baff69' },
      { name: 'reelium.example.json', bytes: 375, sha256: '77cfd1b6ea856d0faccc2a033a0259474e0b36520b3bf71279641e1ba80da8b1' }
    ] }
  ],
  sums: 'SHA256SUMS.txt',
  previous: {
    version: '0.30.11-rc.1',
    page: `${repo}/tag/v0.30.11-rc.1`,
    url: `${repo}/download/v0.30.11-rc.1/reelium-portable-0.30.11-rc.1.zip`,
    bytes: 48139520,
    sha256: '831caad9e41c9221ca6b99bf8a8b7e05e703467bba21ef0613b0711f69b375e8'
  }
};
