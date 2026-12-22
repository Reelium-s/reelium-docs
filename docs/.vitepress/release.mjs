// The one place that names the release this site offers. For a new release change `version`, the
// sizes and hashes, and `previous`; the pages build every name and address from here. `published`
// stays false until the files below are on the release page and their hashes were checked there;
// until then no link points to them and the download page offers the release in `previous`.
const repo = 'https://github.com/Reelium-s/reelium-release/releases';
const version = '0.30.3-rc.1';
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
      { arch: 'x64', name: portable('.zip'), bytes: 47823426, sha256: '79a1b92a7e51736bfe60a7696b46b7d1b9afcf1905ed380b211e78eae022a64f' }
    ] },
    { id: 'macos', title: 'macOS', level: 'preview', needs: 'Apple Silicon', guide: '/start/install#macos', files: [
      { arch: 'ARM64', name: portable('-macos-arm64.tar.gz'), bytes: 46970293, sha256: '5b6ca00023589214eec019f0640b74ffb45bc925388ebcbdc3edbe447fb71317' }
    ] },
    { id: 'linux', title: 'Linux', level: 'preview', needs: { ko: '데스크톱/헤드리스', en: 'Desktop or headless' }, guide: '/start/install#linux', files: [
      { arch: 'x64', name: portable('-linux-x64.tar.gz'), bytes: 46352145, sha256: 'd03afb100bc00882616ece72670506847d04a2b808ab681579d6f98ba9e30dfc' },
      { arch: 'ARM64', name: portable('-linux-arm64.tar.gz'), bytes: 42912641, sha256: 'b76ddf85cd71bf4b82924b0478f3d6461ca0df5af1b41de5f293a5a3c0f5217c' }
    ] },
    { id: 'docker', title: 'Docker', level: 'preview', needs: '', guide: '/start/docker#docker', files: [
      { arch: 'amd64', name: image('amd64'), bytes: 75956252, sha256: 'c67d5b5cc686b73e9916d0c1e23711879bb23111a926eac13ead9e6ea56b5c50' },
      { arch: 'arm64', name: image('arm64'), bytes: 70478038, sha256: '637f366a89dcc8e99fde784f7a0cb7cf6d7ca41867ff60ee7557d41310e6612f' }
    ], settings: [
      { name: 'compose.yaml', bytes: 1963, sha256: '0808e96aa1191fe470a77a00bf51ac27d8869ea10001fc25fbca67ec54baff69' },
      { name: 'reelium.example.json', bytes: 375, sha256: '77cfd1b6ea856d0faccc2a033a0259474e0b36520b3bf71279641e1ba80da8b1' }
    ] }
  ],
  sums: 'SHA256SUMS.txt',
  previous: {
    version: '0.30.2-rc.1',
    page: `${repo}/tag/v0.30.2-rc.1`,
    url: `${repo}/download/v0.30.2-rc.1/reelium-portable-0.30.2-rc.1.zip`,
    bytes: 47859841,
    sha256: '495e4ea97754a8fa6c1be07524f3912beb32a8b9909a8d36bf6e4501a761ab60'
  }
};
