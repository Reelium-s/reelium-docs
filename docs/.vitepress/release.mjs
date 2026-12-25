// The one place that names the release this site offers. For a new release change `version`, the
// sizes and hashes, and `previous`; the pages build every name and address from here. `published`
// stays false until the files below are on the release page and their hashes were checked there;
// until then no link points to them and the download page offers the release in `previous`.
const repo = 'https://github.com/Reelium-s/reelium-release/releases';
const version = '0.30.10-rc.1';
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
      { arch: 'x64', name: portable('.zip'), bytes: 47884168, sha256: 'f99663be69f75d1af78f4cc84ea76d2422d72db8925cdf5ea25ce4749cc25cd9' }
    ] },
    { id: 'macos', title: 'macOS', level: 'preview', needs: 'Apple Silicon', guide: '/start/install#macos', files: [
      { arch: 'ARM64', name: portable('-macos-arm64.tar.gz'), bytes: 47018093, sha256: '6b60710908c787e3392d5e147b728dc251c519656cce00d29ff0e6413fa06dcf' }
    ] },
    { id: 'linux', title: 'Linux', level: 'preview', needs: { ko: '데스크톱/헤드리스', en: 'Desktop or headless' }, guide: '/start/install#linux', files: [
      { arch: 'x64', name: portable('-linux-x64.tar.gz'), bytes: 46441310, sha256: 'c2706c09b6324134aa7fe03c566f10ec0c2b4b6ff2102294c712d9862fd0a27f' },
      { arch: 'ARM64', name: portable('-linux-arm64.tar.gz'), bytes: 42990832, sha256: 'fae05abf333894adafc68342413c34951b28eec999f2a91ed5b74c40e780bd58' }
    ] },
    { id: 'docker', title: 'Docker', level: 'preview', needs: '', guide: '/start/docker#docker', files: [
      { arch: 'amd64', name: image('amd64'), bytes: 76026215, sha256: 'f8d92fbd2f7ef7ace908bda2c9ae9f126f93470cb69059f7b25f883ae811eb96' },
      { arch: 'arm64', name: image('arm64'), bytes: 70534577, sha256: 'fc8826dc0c135e226957db1f958fb098e1b36493846599df4e461b762e7149c1' }
    ], settings: [
      { name: 'compose.yaml', bytes: 1963, sha256: '0808e96aa1191fe470a77a00bf51ac27d8869ea10001fc25fbca67ec54baff69' },
      { name: 'reelium.example.json', bytes: 375, sha256: '77cfd1b6ea856d0faccc2a033a0259474e0b36520b3bf71279641e1ba80da8b1' }
    ] }
  ],
  sums: 'SHA256SUMS.txt',
  previous: {
    version: '0.30.9-rc.1',
    page: `${repo}/tag/v0.30.9-rc.1`,
    url: `${repo}/download/v0.30.9-rc.1/reelium-portable-0.30.9-rc.1.zip`,
    bytes: 47892826,
    sha256: 'b66c7bc30c51ce67f910cd142f8ae291bb72479ce06ceed8b74c92f5c0293465'
  }
};
