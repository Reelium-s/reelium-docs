// The one place that names the release this site offers. For a new release change `version`, the
// sizes and hashes, and `previous`; the pages build every name and address from here. `published`
// stays false until the files below are on the release page and their hashes were checked there;
// until then no link points to them and the download page offers the release in `previous`.
const repo = 'https://github.com/Reelium-s/reelium-release/releases';
const version = '0.30.8-rc.2';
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
      { arch: 'x64', name: portable('.zip'), bytes: 47871640, sha256: '4080c306b618d2fc73b406f0e3d6c10d5037d33e4de39ac83940ce6e6b5beb6c' }
    ] },
    { id: 'macos', title: 'macOS', level: 'preview', needs: 'Apple Silicon', guide: '/start/install#macos', files: [
      { arch: 'ARM64', name: portable('-macos-arm64.tar.gz'), bytes: 47063315, sha256: '82a94986834864c61a15bcea1680bf731cd238031fcbc72eddcefe8c2e527d4f' }
    ] },
    { id: 'linux', title: 'Linux', level: 'preview', needs: { ko: '데스크톱/헤드리스', en: 'Desktop or headless' }, guide: '/start/install#linux', files: [
      { arch: 'x64', name: portable('-linux-x64.tar.gz'), bytes: 46433866, sha256: '8d87ca552d16e3c40554bac868dcb5888453ad27b5a5532ea2010d6eac6e5a7a' },
      { arch: 'ARM64', name: portable('-linux-arm64.tar.gz'), bytes: 42977867, sha256: 'c2e36b403bf1b555b6f049eb194d93891a754c6fdd54118d06dddd9984c92eeb' }
    ] },
    { id: 'docker', title: 'Docker', level: 'preview', needs: '', guide: '/start/docker#docker', files: [
      { arch: 'amd64', name: image('amd64'), bytes: 76008296, sha256: '256e2e1a1091c51b07c46131bda5aa37185cce444643e77187b54ce7ee8f9eb3' },
      { arch: 'arm64', name: image('arm64'), bytes: 70518445, sha256: 'b49216af852af360b2c3871992c78bbb36341da9ea35c22dc28be1a6496c1d38' }
    ], settings: [
      { name: 'compose.yaml', bytes: 1963, sha256: '0808e96aa1191fe470a77a00bf51ac27d8869ea10001fc25fbca67ec54baff69' },
      { name: 'reelium.example.json', bytes: 375, sha256: '77cfd1b6ea856d0faccc2a033a0259474e0b36520b3bf71279641e1ba80da8b1' }
    ] }
  ],
  sums: 'SHA256SUMS.txt',
  previous: {
    version: '0.30.4-rc.1',
    page: `${repo}/tag/v0.30.4-rc.1`,
    url: `${repo}/download/v0.30.4-rc.1/reelium-portable-0.30.4-rc.1.zip`,
    bytes: 47868566,
    sha256: '79af3b41951a84990d2c84ec9e04d378bd6c30cc05804e84d2d2aa9a03af694f'
  }
};
