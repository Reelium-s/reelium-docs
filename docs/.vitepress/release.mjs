// The one place that names the release this site offers. For a new release change `version`, the
// sizes and hashes, and `previous`; the pages build every name and address from here. `published`
// stays false until the files below are on the release page and their hashes were checked there;
// until then no link points to them and the download page offers the release in `previous`.
const repo = 'https://github.com/Reelium-s/reelium-release/releases';
const version = '0.30.2-rc.1';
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
      { arch: 'x64', name: portable('.zip'), bytes: 47859841, sha256: '495e4ea97754a8fa6c1be07524f3912beb32a8b9909a8d36bf6e4501a761ab60' }
    ] },
    { id: 'macos', title: 'macOS', level: 'preview', needs: 'Apple Silicon', guide: '/start/install#macos', files: [
      { arch: 'ARM64', name: portable('-macos-arm64.tar.gz'), bytes: 46953750, sha256: 'f628fb9d8f6880182140e3608d9ba0c4cb723b4671b5ad86c8327cd903ab33d7' }
    ] },
    { id: 'linux', title: 'Linux', level: 'preview', needs: { ko: '데스크톱/헤드리스', en: 'Desktop or headless' }, guide: '/start/install#linux', files: [
      { arch: 'x64', name: portable('-linux-x64.tar.gz'), bytes: 46339431, sha256: '68c2541a53e2943581861c2dd31b73cc75c6a97ab2ba467abc3d048f23aab684' },
      { arch: 'ARM64', name: portable('-linux-arm64.tar.gz'), bytes: 42910110, sha256: 'bda5c6d1d988cbbc1ac005ae3d29c8fc8d92661340f516bf4b9735ece19e0b54' }
    ] },
    { id: 'docker', title: 'Docker', level: 'preview', needs: '', guide: '/start/docker#docker', files: [
      { arch: 'amd64', name: image('amd64'), bytes: 75962461, sha256: '8c01365e42070d003b082d8ab7fe86ff58018f51196adc5bd683b4c9941174b6' },
      { arch: 'arm64', name: image('arm64'), bytes: 70473283, sha256: '22000b4d842bc0aa9b2cae67547b9c8a2ea0ea2af7b44290461433e5d0b1faf1' }
    ], settings: [
      { name: 'compose.yaml', bytes: 1963, sha256: '0808e96aa1191fe470a77a00bf51ac27d8869ea10001fc25fbca67ec54baff69' },
      { name: 'reelium.example.json', bytes: 375, sha256: '77cfd1b6ea856d0faccc2a033a0259474e0b36520b3bf71279641e1ba80da8b1' }
    ] }
  ],
  sums: 'SHA256SUMS.txt',
  previous: {
    version: '0.30.1-rc.2',
    page: `${repo}/tag/v0.30.1-rc.2`,
    url: `${repo}/download/v0.30.1-rc.2/reelium-portable-0.30.1-rc.2.zip`,
    bytes: 47814085,
    sha256: 'ffcf21d4d900b9091e18a2eddd5f1cf69b37b82e72eb695ab84df82d0d880d0a'
  }
};
