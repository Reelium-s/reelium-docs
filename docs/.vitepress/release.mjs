// The one place that names the release this site offers. For a new release change `version`, the
// sizes and hashes, and `previous`; the pages build every name and address from here. `published`
// stays false until the files below are on the release page and their hashes were checked there;
// until then no link points to them and the download page offers the release in `previous`.
const repo = 'https://github.com/Reelium-s/reelium-release/releases';
const version = '0.30.11-rc.1';
const portable = (end) => `reelium-portable-${version}${end}`;
const image = (arch) => `reelium-image-${version}-${arch}.tar.gz`;

export const release = {
  version,
  published: false,
  page: `${repo}/tag/v${version}`,
  all: repo,
  base: `${repo}/download/v${version}/`,
  // one card each; `level` is 'full' or 'preview', which the pages put into words; `guide` is the installation page of that platform
  platforms: [
    { id: 'windows', title: 'Windows', level: 'full', needs: 'Windows 11', guide: '/start/install#windows', files: [
      { arch: 'x64', name: portable('.zip'), bytes: 48139520, sha256: '831caad9e41c9221ca6b99bf8a8b7e05e703467bba21ef0613b0711f69b375e8' }
    ] },
    { id: 'macos', title: 'macOS', level: 'preview', needs: 'Apple Silicon', guide: '/start/install#macos', files: [
      { arch: 'ARM64', name: portable('-macos-arm64.tar.gz'), bytes: 47254336, sha256: '5f3a8f0f1c05916daad5c356462838210aebe02c9eaa7dc17fce735169511503' }
    ] },
    { id: 'linux', title: 'Linux', level: 'preview', needs: { ko: '데스크톱/헤드리스', en: 'Desktop or headless' }, guide: '/start/install#linux', files: [
      { arch: 'x64', name: portable('-linux-x64.tar.gz'), bytes: 46696286, sha256: '1746c4c9e08b25fc7e01fca3ac2846d5b807eda898f20b69e73d0c986ecbec02' },
      { arch: 'ARM64', name: portable('-linux-arm64.tar.gz'), bytes: 43182150, sha256: '24e40a0e37643dff8c786029fc2e1e6d578e88081cff868316c5dccb417fbd3c' }
    ] },
    { id: 'docker', title: 'Docker', level: 'preview', needs: '', guide: '/start/docker#docker', files: [
      { arch: 'amd64', name: image('amd64'), bytes: 76264038, sha256: '98914e9d3b958d7ab2c7a9dfdec22dc7885d39ad304a51d6be0467e0c735e559' },
      { arch: 'arm64', name: image('arm64'), bytes: 70744316, sha256: 'f76bdcd9291b47cf45b1e11027497a8dd834f235ff8c554b17a537d71cc3b0a4' }
    ], settings: [
      { name: 'compose.yaml', bytes: 1963, sha256: '0808e96aa1191fe470a77a00bf51ac27d8869ea10001fc25fbca67ec54baff69' },
      { name: 'reelium.example.json', bytes: 375, sha256: '77cfd1b6ea856d0faccc2a033a0259474e0b36520b3bf71279641e1ba80da8b1' }
    ] }
  ],
  sums: 'SHA256SUMS.txt',
  previous: {
    version: '0.30.10-rc.1',
    page: `${repo}/tag/v0.30.10-rc.1`,
    url: `${repo}/download/v0.30.10-rc.1/reelium-portable-0.30.10-rc.1.zip`,
    bytes: 47884168,
    sha256: 'f99663be69f75d1af78f4cc84ea76d2422d72db8925cdf5ea25ce4749cc25cd9'
  }
};
