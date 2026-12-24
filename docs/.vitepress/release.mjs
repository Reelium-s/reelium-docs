// The one place that names the release this site offers. For a new release change `version`, the
// sizes and hashes, and `previous`; the pages build every name and address from here. `published`
// stays false until the files below are on the release page and their hashes were checked there;
// until then no link points to them and the download page offers the release in `previous`.
const repo = 'https://github.com/Reelium-s/reelium-release/releases';
const version = '0.30.9-rc.1';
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
      { arch: 'x64', name: portable('.zip'), bytes: 47892826, sha256: 'b66c7bc30c51ce67f910cd142f8ae291bb72479ce06ceed8b74c92f5c0293465' }
    ] },
    { id: 'macos', title: 'macOS', level: 'preview', needs: 'Apple Silicon', guide: '/start/install#macos', files: [
      { arch: 'ARM64', name: portable('-macos-arm64.tar.gz'), bytes: 47016986, sha256: '2116e3e68976620e3a687f21393e868e27be859fce64f2308bae719fa2451e63' }
    ] },
    { id: 'linux', title: 'Linux', level: 'preview', needs: { ko: '데스크톱/헤드리스', en: 'Desktop or headless' }, guide: '/start/install#linux', files: [
      { arch: 'x64', name: portable('-linux-x64.tar.gz'), bytes: 46457887, sha256: 'b9bf5f8967292dc94ff86ff3022826c4410ee6c9172e955803c5dd734515dc2a' },
      { arch: 'ARM64', name: portable('-linux-arm64.tar.gz'), bytes: 43006183, sha256: '5a66f1e72dcf54dd022fd2d1996a2441ecf4dcc7785a7241dea95baf3f0f7b29' }
    ] },
    { id: 'docker', title: 'Docker', level: 'preview', needs: '', guide: '/start/docker#docker', files: [
      { arch: 'amd64', name: image('amd64'), bytes: 76012115, sha256: '711a6a479f3af8b22e98a233ff219eb302f151d4e7fe30b4922009b0f5cfc582' },
      { arch: 'arm64', name: image('arm64'), bytes: 70522023, sha256: '7c0cf6682ed1194957a2b4ad4cb42b1dd6d98d1450a57c88d78f15ebebb4d789' }
    ], settings: [
      { name: 'compose.yaml', bytes: 1963, sha256: '0808e96aa1191fe470a77a00bf51ac27d8869ea10001fc25fbca67ec54baff69' },
      { name: 'reelium.example.json', bytes: 375, sha256: '77cfd1b6ea856d0faccc2a033a0259474e0b36520b3bf71279641e1ba80da8b1' }
    ] }
  ],
  sums: 'SHA256SUMS.txt',
  previous: {
    version: '0.30.8-rc.2',
    page: `${repo}/tag/v0.30.8-rc.2`,
    url: `${repo}/download/v0.30.8-rc.2/reelium-portable-0.30.8-rc.2.zip`,
    bytes: 47871640,
    sha256: '4080c306b618d2fc73b406f0e3d6c10d5037d33e4de39ac83940ce6e6b5beb6c'
  }
};
