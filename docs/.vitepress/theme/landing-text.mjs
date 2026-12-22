// The words of the landing page. Both languages have the same keys; versions, platforms and the CLI
// run come from release.mjs, cli.mjs and cli-demo.json. The needs repeat docs/support/limits.md.
export const ko = {
  preview: '공개 프리뷰',
  title: ['모으는 건 당신이.', '정리는 Reelium이.'],
  sub: '품번 기반 JAV 컬렉션 관리, 나만의 영상 라이브러리',
  lead: '파일 이름의 품번을 읽어 작품으로 묶고, 작품 정보와 배우를 붙여 찾기 쉽게 만듭니다. 모두 내 컴퓨터에서 실행합니다.',
  download: '다운로드',
  begin: '빠른 시작',
  shot: 'Reelium의 작품 목록 화면',
  caption: '실제 화면입니다. 작품과 그림은 설명용으로 만든 예시입니다.',
  what: 'Reelium은 영상을 제공하거나 내려받는 서비스가 아닙니다. 내가 가진 영상 파일을 관리하는 소프트웨어입니다.',
  flow: '폴더 등록부터 재생까지',
  steps: [
    ['폴더를 등록합니다', '영상이 있는 폴더의 경로를 넣습니다. 파일을 옮기거나 이름을 바꿀 필요가 없습니다.'],
    ['스캔하고 정보를 모읍니다', '파일 이름의 품번으로 작품을 묶고, 켠 공급자에서 제목·배우·이미지를 가져옵니다.'],
    ['골라서 재생합니다', '표지를 누르면 작품 정보가 열리고, 브라우저나 PC의 플레이어로 재생합니다.']
  ],
  order: '처음 설정 순서 보기',
  detail: '작품 목록 옆에 작품 상세와 재생 단추가 열린 화면',
  can: '컬렉션 관리에 필요한 것',
  features: [
    ['품번 자동 인식', '/guide/library', '파일과 폴더 이름에서 품번을 읽어 작품으로 정리합니다. 읽지 못한 파일은 따로 모아 두어 직접 지정할 수 있습니다.'],
    ['여러 메타데이터 공급자', '/guide/metadata', '작품 정보를 가져올 곳 16개를 하나씩 켜고 끕니다. 처음에는 4개만 켜져 있고, 사이트 사정에 따라 실패할 수 있습니다.'],
    ['작품·배우 중심 탐색', '/guide/browse', '품번이 떠오르지 않아도 배우, 장르, 태그, 평점, 즐겨찾기로 다시 찾습니다.'],
    ['로컬 AI 번역', '/guide/translation', '내 PC의 Ollama 모델로 제목과 설명을 번역합니다. Ollama와 모델은 따로 설치해야 합니다.'],
    ['외장 디스크와 오프라인 파일', '/guide/library', '디스크를 빼도 작품 기록은 남고, 그 영상은 오프라인으로 표시합니다. 다시 연결해 스캔하면 이어집니다.'],
    ['NFO 가져오기와 내보내기', '/guide/nfo-cli', '폴더의 NFO와 이미지를 읽고, 정리한 정보를 NFO ZIP으로 내보냅니다. 다른 프로그램과의 호환은 확인하지 않았습니다.'],
    ['플레이어와 자막', '/guide/playback', '브라우저나 쓰던 플레이어로 재생합니다. 자막은 영상 옆 파일을 인식하고 검색해 받을 수 있습니다.'],
    ['모바일 웹', '/guide/remote', '켜면 같은 네트워크나 내 VPN의 휴대폰·태블릿 브라우저에서 라이브러리를 봅니다. 기본은 꺼짐입니다.'],
    ['보호 모드', '/guide/privacy', '주변 사람이 볼 수 있을 때 화면의 이미지와 일부 정보를 가립니다. 접근 제한 기능은 아닙니다.']
  ],
  trust: '내 파일은 내 것으로 남습니다',
  promises: [
    ['원본은 기본적으로 읽기만 합니다', '영상을 옮기거나 고치지 않습니다. 직접 요청할 때만 영상 옆에 자막 파일을 새로 만들고, 파일 삭제를 켠 경우에만 고른 영상을 지웁니다(기본 꺼짐, Windows만).'],
    ['데이터는 내 PC에', '클라우드 계정이 필요 없습니다. 작품 정보와 설정은 내 PC에 저장합니다.'],
    ['밖으로 나가는 요청', '작품 정보와 자막을 가져올 때는 고른 외부 사이트에 접속하며, 사이트는 품번과 접속 IP를 알 수 있습니다.'],
    ['백업은 ZIP 하나', '그 파일 하나로 복원합니다. 다만 영상, 계정, API 키는 들어 있지 않습니다.']
  ],
  data: '데이터 구성과 원본 보호',
  where: '쓰는 컴퓨터에 맞춰',
  platforms: {
    windows: 'Windows 11 x64. ZIP을 풀고 바로 실행합니다. PotPlayer, VLC, MPC-BE로 재생합니다.',
    macos: 'Apple 실리콘 Mac. macOS 26에서 확인했습니다. 브라우저나 VLC로 재생합니다.',
    linux: 'x64와 ARM64, glibc 2.35 이상. 데스크톱에서도, 화면 없는 서버에서도 실행합니다.',
    docker: 'amd64와 arm64 이미지 파일. 영상 폴더는 읽기 전용으로 연결합니다.'
  },
  checked: '확인한 환경과 확인하지 않은 환경',
  pair: [
    ['PC를 바꿔도, 컬렉션은 그대로', '백업 ZIP 하나로 작품 정보, 이미지, 태그, 평점, 재생 기록을 Windows, macOS, Linux, Docker 사이에서 옮깁니다. 영상 파일은 따로 옮기고 새 위치를 이어 주면 됩니다.', '/data/move', '옮기는 순서'],
    ['내 PC에서도, 홈 서버에서도', '쓰는 PC에서 바로 실행하거나, 화면 없는 Linux 컴퓨터나 Docker에 두고 다른 기기의 브라우저로 봅니다.', '/start/docker', '서버로 쓰기']
  ],
  needs: '시스템 요구 사양',
  needsHead: ['항목', '최소', '권장'],
  needsRows: [
    ['CPU', '64비트 2코어', '64비트 4코어'],
    ['가용 메모리', '1GB', '2GB 이상'],
    ['초기 여유 공간', '1GB', '10GB 이상'],
    ['데이터 저장 장치', 'HDD', 'SSD'],
    ['전용 GPU', '필요 없음', '필요 없음']
  ],
  needsNote: '운영체제, 브라우저, 원본 영상, 추가 작품 정보와 백업 공간은 따로 필요합니다. 영상 디코딩과 로컬 AI 번역(Ollama)은 각각의 요구 사양을 따릅니다.',
  details: '자세히',
  cli: {
    title: '라이브러리 관리, 그 이상의 자동화',
    intro: '는 백업 데이터를 명령줄에서 분석하고 편집하는 선택 도구입니다. 반복되는 작품 정보 정리와 일괄 편집에 쓰고, AI 에이전트에게 맡길 수도 있습니다.',
    soon: '공개 준비 중',
    caption: '빠진 제목 번역 5건을 넣기 전에 미리 본 결과입니다. 5건 모두 추가할 수 있고, 아직 적용하지 않았습니다. 실제 출력에서 발췌했으며 작품은 설명용 예시입니다.',
    points: [
      ['오프라인 실행', '설치와 서버가 필요 없고 네트워크를 쓰지 않습니다.'],
      ['원본 보호', '원본 백업, 실행 중인 Reelium, 영상 파일은 바꾸지 않습니다.'],
      ['일괄 편집', '작품·배우 정보, 번역, 이미지, 태그를 파일 하나로 고칩니다.'],
      ['미리 보기와 검증', '적용하기 전에 결과를 확인하고, 만든 백업을 다시 검사합니다.'],
      ['JSON 자동화', '모든 결과가 JSON이라 스크립트로 반복하기 쉽습니다.']
    ],
    agent: '하고 싶은 일을 말로 적으면, AI 에이전트가 명령으로 옮깁니다',
    agentText: 'Claude Code, Codex처럼 명령을 실행하는 외부 에이전트와 함께 쓸 수 있습니다. CLI에 AI가 들어 있지는 않습니다.',
    quote: '한국어 제목 번역이 빠진 작품을 찾아줘. 내가 직접 고친 번역은 건드리지 말고, 적용하기 전에 검토할 수 있게 해줘.',
    roles: [
      ['AI 에이전트', '규격을 확인하고, 대상을 찾고, 변경 계획과 미리 보기 결과를 보고합니다.'],
      ['사용자', '결과를 검토하고, 적용할 범위를 승인합니다.'],
      ['Reelium CLI', '넘겨받은 변경을 검사하고, 잠금과 사용자값을 지킵니다.']
    ],
    prompt: '복사해서 쓰는 프롬프트 보기',
    flow: [
      ['백업 복사', 'Reelium에서 만든 백업 ZIP을 복사합니다.'],
      ['조회와 편집', '따로 푼 작업 공간에서 찾고 고칩니다.'],
      ['미리 보기와 적용', '결과를 확인한 뒤 적용합니다.'],
      ['새 백업', '새 ZIP을 만들고 검사합니다.'],
      ['직접 복원', '반영할지 정하고 Reelium에서 복원합니다.']
    ],
    note: '복원은 합치기가 아니라 교체입니다. 백업한 뒤 Reelium에서 바꾼 내용은 복원하면 사라질 수 있습니다.',
    links: [['/cli/guide', 'CLI 사용자 가이드'], ['/cli/ai', 'AI 전달 가이드'], ['/download#cli', 'CLI 다운로드']]
  },
  now: '지금 상태',
  version: ['버전', '(공개 프리뷰, 정식 버전 아님)'],
  state: [
    ['지원 환경', 'Windows 11 x64(기본 지원), macOS ARM64·Linux x64/ARM64·Docker amd64/arm64(프리뷰)'],
    ['화면 언어', '한국어, 영어'],
    ['배포', 'GitHub 릴리스에서 내려받습니다.'],
    ['코드 서명', '없습니다. Windows와 macOS가 경고를 낼 수 있습니다.']
  ],
  links: [['/support/limits', '알려진 제한'], ['/support/faq', 'FAQ'], ['/support/feedback', '사용자 지원'], ['/support/terms', '이용 안내'], ['/journey', '개발 여정']]
};

export const en = {
  preview: 'Public preview',
  title: ['Your collection.', 'Your library.'],
  sub: 'A self-hosted JAV collection manager',
  lead: 'Reelium reads the code in each file name, groups your videos into works, and adds titles and performers so you can find them again. It all runs on your own computer.',
  download: 'Download',
  begin: 'Quick start',
  shot: 'The list of works in Reelium',
  caption: 'A real screen. The works and pictures are made-up examples.',
  what: 'Reelium does not provide or download videos. It is software for managing the video files you already own.',
  flow: 'From folder to playback',
  steps: [
    ['Add a folder', 'Enter the path of the folder that holds your videos. There is no need to move or rename files.'],
    ['Scan and collect', 'Reelium groups files by the code in their names and gets titles, performers and images from the providers you turn on.'],
    ['Pick and play', 'Click a cover to open the work, then play it in the browser or in a player on your PC.']
  ],
  order: 'See the setup steps',
  detail: 'The details of a work with its play button, open beside the list',
  can: 'Built for managing a collection',
  features: [
    ['Recognizes codes', '/guide/library', 'Reads the code from file and folder names and sorts videos into works. Files it cannot read are listed separately, so you can set the code yourself.'],
    ['Multiple metadata providers', '/guide/metadata', 'Turn 16 sources on or off one by one. Four are on at first. A source can fail when its site changes or limits access.'],
    ['Browse by work or performer', '/guide/browse', 'Forgot the code? Find a video by performer, genre, tag, rating or favorites.'],
    ['Local AI translation', '/guide/translation', 'Translates titles and descriptions with an Ollama model on your own PC. You install Ollama and the model separately.'],
    ['External and offline disks', '/guide/library', 'Unplug a disk and its works stay in the library, with the videos shown as offline. Plug it in and scan to pick up where you left off.'],
    ['NFO import and export', '/guide/nfo-cli', 'Reads the NFO files and images in your folders and exports your metadata as a ZIP of NFO files. Compatibility with other programs has not been verified.'],
    ['Players and subtitles', '/guide/playback', 'Play in the browser or in the player you already use. Reelium picks up subtitles beside a video and can search for more.'],
    ['Mobile web', '/guide/remote', 'Once you turn it on, browse the library from a phone or tablet on your network or VPN. Off by default.'],
    ['Privacy mode', '/guide/privacy', 'Covers images and some details when others may see your screen. It is not access control.']
  ],
  trust: 'Your files stay yours',
  promises: [
    ['Originals are read-only by default', 'Reelium does not move or change your videos. It adds a subtitle file beside a video only when you ask, and deletes a video you picked only if you turned deletion on (off by default, Windows only).'],
    ['Your data stays on your PC', 'No cloud account is needed. Metadata and settings are stored on your own computer.'],
    ['Requests that leave your PC', 'Getting metadata or subtitles contacts the outside sites you chose. Those sites can see the code and your IP address.'],
    ['A backup is one ZIP', 'That single file is all you need to restore. It does not contain your videos, account or API keys.']
  ],
  data: 'Your data and your files',
  where: 'Runs where you need it',
  platforms: {
    windows: 'Windows 11 x64. Unpack the ZIP and run it. Plays with PotPlayer, VLC or MPC-BE.',
    macos: 'Macs with Apple silicon. Checked on macOS 26. Plays in the browser or VLC.',
    linux: 'x64 and ARM64, glibc 2.35 or later. Runs on a desktop or on a server without a screen.',
    docker: 'Image files for amd64 and arm64. Your video folder is mounted read-only.'
  },
  checked: 'What has and has not been checked',
  pair: [
    ['New PC, same collection', 'One backup ZIP carries metadata, images, tags, ratings and play history between Windows, macOS, Linux and Docker. Move the video files yourself, then point Reelium to their new place.', '/data/move', 'How to move'],
    ['On your PC or a home server', 'Run it on the PC you use, or leave it on a Linux machine without a screen or in Docker and open it from another device’s browser.', '/start/docker', 'Run as a server']
  ],
  needs: 'System requirements',
  needsHead: ['Item', 'Minimum', 'Recommended'],
  needsRows: [
    ['CPU', '64-bit, 2 cores', '64-bit, 4 cores'],
    ['Available memory', '1 GB', '2 GB or more'],
    ['Free space at the start', '1 GB', '10 GB or more'],
    ['Data storage', 'HDD', 'SSD'],
    ['Dedicated GPU', 'Not needed', 'Not needed']
  ],
  needsNote: 'The operating system, the browser, your videos, growing metadata and backups need room of their own. Video decoding and local AI translation (Ollama) have their own requirements.',
  details: 'Details',
  cli: {
    title: 'Automate the tidying',
    intro: ' is an optional tool that inspects and edits backup data from the command line. Use it for repetitive metadata work and bulk edits, or hand the job to an AI agent.',
    soon: 'Not released yet',
    caption: 'A preview before adding five missing title translations. All five can be added and nothing has been applied yet. Taken from real output; the works are made-up examples.',
    points: [
      ['Works offline', 'No installation, no server, no network access.'],
      ['Leaves originals alone', 'Your original backup, the running Reelium and your videos are not changed.'],
      ['Bulk edits', 'Change works, performers, translations, images and tags with one file.'],
      ['Preview and verify', 'See the result before you apply it, then check the new backup.'],
      ['JSON output', 'Every result is JSON, so it is easy to script.']
    ],
    agent: 'Say what you want done and let an AI agent write the commands',
    agentText: 'It works with outside agents that can run commands, such as Claude Code or Codex. The CLI itself contains no AI.',
    quote: 'Find the works that have no English title translation. Leave the translations I edited alone, and let me review everything before you apply it.',
    roles: [
      ['The AI agent', 'checks the format, finds the items, and reports its plan and the preview.'],
      ['You', 'review the result and approve what is applied.'],
      ['Reelium CLI', 'checks the changes it is given and protects locked items and your own values.']
    ],
    prompt: 'See a prompt you can copy',
    flow: [
      ['Copy a backup', 'Copy a backup ZIP made by Reelium.'],
      ['Read and edit', 'Work in a separate workspace.'],
      ['Preview and apply', 'Check the result, then apply it.'],
      ['Make a new backup', 'Create a new ZIP and verify it.'],
      ['Restore it yourself', 'Decide whether to restore it in Reelium.']
    ],
    note: 'Restoring replaces your data; it does not merge. Changes made in Reelium after the backup can be lost.',
    links: [['/cli/guide', 'CLI user guide'], ['/cli/ai', 'Working with an AI agent'], ['/download#cli', 'Download the CLI']]
  },
  now: 'Where things stand',
  version: ['Version', '(public preview, not a final release)'],
  state: [
    ['Systems', 'Windows 11 x64 (primary); macOS ARM64, Linux x64/ARM64, Docker amd64/arm64 (preview)'],
    ['Interface', 'English and Korean. It follows the language of your browser.'],
    ['Where to get it', 'From GitHub Releases.'],
    ['Code signing', 'None. Windows and macOS may show a warning.']
  ],
  links: [['/support/limits', 'Known limits'], ['/support/faq', 'FAQ'], ['/support/feedback', 'Support'], ['/support/terms', 'Terms of use'], ['/journey', 'Development journey (Korean)']]
};
