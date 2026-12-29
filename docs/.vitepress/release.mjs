// The one place that names the release this site offers. For a new release change `version`, the
// sizes and hashes, and `previous`; the pages build every name and address from here. `published`
// stays false until the files below are on the release page and their hashes were checked there;
// until then no link points to them and the download page offers the release in `previous`.
const repo = 'https://github.com/Reelium-s/reelium-release/releases';
const version = '0.32.0-rc.2';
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
      { arch: 'x64', name: portable('.zip'), bytes: 46961341, sha256: 'c7ba542b93ef2b05848e66bfa3ff853a06d780caa7d91fb406bf5c795fd28563' }
    ] },
    { id: 'macos', title: 'macOS', level: 'preview', needs: 'Apple Silicon', guide: '/start/install#macos', files: [
      { arch: 'ARM64', name: portable('-macos-arm64.tar.gz'), bytes: 46511388, sha256: '012efad81714b7cb9f2bac6a0db4d449dcd1a79448dce4b030e86d29d8b146f7' }
    ] },
    { id: 'linux', title: 'Linux', level: 'preview', needs: { ko: '데스크톱/헤드리스', en: 'Desktop or headless' }, guide: '/start/install#linux', files: [
      { arch: 'x64', name: portable('-linux-x64.tar.gz'), bytes: 45562996, sha256: 'bd6a0e65e8d71acea8b3df8ea09d28f341c8e7101974ca2583765e7fa1e03dfa' },
      { arch: 'ARM64', name: portable('-linux-arm64.tar.gz'), bytes: 42409956, sha256: 'd823be4bc6f41f3e64f2c37b6611151a594ac2cf56db4a727f06a1dc2a856a49' }
    ] },
    { id: 'docker', title: 'Docker', level: 'preview', needs: '', guide: '/start/docker#docker', files: [
      { arch: 'amd64', name: image('amd64'), bytes: 75206263, sha256: '779d1967c07a395bfd921b3599b63468faba452195ecd266f2073bbf4c6edd55' },
      { arch: 'arm64', name: image('arm64'), bytes: 70030434, sha256: 'f78de63d72f55f0994198301eb901202d9efc7d63059a5fe16ca9b3e9db50f5d' }
    ], settings: [
      { name: 'compose.yaml', bytes: 1963, sha256: '0808e96aa1191fe470a77a00bf51ac27d8869ea10001fc25fbca67ec54baff69' },
      { name: 'reelium.example.json', bytes: 375, sha256: '77cfd1b6ea856d0faccc2a033a0259474e0b36520b3bf71279641e1ba80da8b1' }
    ] }
  ],
  sums: 'SHA256SUMS.txt',
  previous: {
    version: '0.31.0-rc.1',
    page: `${repo}/tag/v0.31.0-rc.1`,
    url: `${repo}/download/v0.31.0-rc.1/reelium-portable-0.31.0-rc.1.zip`,
    bytes: 48230243,
    sha256: '37264f0b7950e3b97e3e11b4d18417da431a93db1de4c8e22037c168f6d4bb2d'
  }
};
