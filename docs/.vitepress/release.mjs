// The one place that names the release this site offers. `published` stays false until the files
// below are on the release page and their hashes were checked there; until then no link points to
// them and the download page offers the release in `previous`.
const repo = 'https://github.com/Reelium-s/reelium-release/releases';

export const release = {
  version: '0.30.2-rc.1',
  published: false,
  page: `${repo}/tag/v0.30.2-rc.1`,
  base: `${repo}/download/v0.30.2-rc.1/`,
  files: [
    { os: 'Windows 11 x64', level: '기본 지원', name: 'reelium-portable-0.30.2-rc.1.zip', bytes: 47859841, sha256: '495e4ea97754a8fa6c1be07524f3912beb32a8b9909a8d36bf6e4501a761ab60' },
    { os: 'macOS (Apple 실리콘)', level: '프리뷰', name: 'reelium-portable-0.30.2-rc.1-macos-arm64.tar.gz', bytes: 46953750, sha256: 'f628fb9d8f6880182140e3608d9ba0c4cb723b4671b5ad86c8327cd903ab33d7' },
    { os: 'Linux x64', level: '프리뷰', name: 'reelium-portable-0.30.2-rc.1-linux-x64.tar.gz', bytes: 46339431, sha256: '68c2541a53e2943581861c2dd31b73cc75c6a97ab2ba467abc3d048f23aab684' },
    { os: 'Linux ARM64', level: '프리뷰', name: 'reelium-portable-0.30.2-rc.1-linux-arm64.tar.gz', bytes: 42910110, sha256: 'bda5c6d1d988cbbc1ac005ae3d29c8fc8d92661340f516bf4b9735ece19e0b54' },
    { os: 'Docker amd64', level: '프리뷰', name: 'reelium-image-0.30.2-rc.1-amd64.tar.gz', bytes: 75962461, sha256: '8c01365e42070d003b082d8ab7fe86ff58018f51196adc5bd683b4c9941174b6' },
    { os: 'Docker arm64', level: '프리뷰', name: 'reelium-image-0.30.2-rc.1-arm64.tar.gz', bytes: 70473283, sha256: '22000b4d842bc0aa9b2cae67547b9c8a2ea0ea2af7b44290461433e5d0b1faf1' }
  ],
  extras: ['compose.yaml', 'reelium.example.json', 'SHA256SUMS.txt'],
  previous: {
    version: '0.30.1-rc.2',
    page: `${repo}/tag/v0.30.1-rc.2`,
    name: 'reelium-portable-0.30.1-rc.2.zip',
    url: `${repo}/download/v0.30.1-rc.2/reelium-portable-0.30.1-rc.2.zip`,
    bytes: 47814085,
    sha256: 'ffcf21d4d900b9091e18a2eddd5f1cf69b37b82e72eb695ab84df82d0d880d0a'
  }
};
