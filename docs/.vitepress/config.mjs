import { defineConfig } from 'vitepress';
import { release } from './release.mjs';
import { headOf, sitemap } from './seo.mjs';

// GitHub Pages project site: https://reelium-s.github.io/reelium-docs/
const base = process.env.DOCS_BASE || '/reelium-docs/';

// Korean pages are at the root, English ones at the same path under /en/. One list for both menus.
const MENU = [
  ['시작하기', 'Get started', [
    ['/start/', '빠른 시작', 'Quick start'],
    ['/start/install', '다운로드와 설치', 'Download and install'],
    ['/start/setup', '첫 실행과 초기 설정', 'First run and setup'],
    ['/start/first-play', '첫 영상 재생', 'Play your first video'],
    ['/start/docker', '서버로 쓰기: 헤드리스와 Docker', 'Run as a server: headless and Docker'],
    ['/start/later', '나중에 설정 바꾸기', 'Change settings later']
  ]],
  ['사용자 가이드', 'User guide', [
    ['/guide/library', '라이브러리와 스캔', 'Libraries and scanning'],
    ['/guide/metadata', '작품 정보와 공급자', 'Metadata and providers'],
    ['/guide/browse', '작품과 배우 찾기', 'Browse works and performers'],
    ['/guide/video', '영상 정보와 판본 비교', 'Video information and versions'],
    ['/guide/playback', '재생과 자막', 'Playback and subtitles'],
    ['/guide/translation', '번역', 'Translation'],
    ['/guide/remote', '모바일과 원격 접속', 'Mobile and remote access'],
    ['/guide/privacy', '보호 모드', 'Privacy mode'],
    ['/guide/nfo-cli', 'NFO와 명령줄 도구', 'NFO and command line']
  ]],
  ['Reelium CLI (선택 도구)', 'Reelium CLI (optional)', [
    ['/cli/', 'CLI 소개', 'About the CLI'],
    ['/cli/guide', 'CLI 사용자 가이드', 'CLI user guide'],
    ['/cli/ai', 'AI 전달 가이드', 'Working with an AI agent'],
    ['/cli/commands', '명령과 JSON', 'Commands and JSON'],
    ['/cli/compatibility', '버전과 호환성', 'Versions and compatibility']
  ]],
  ['시스템과 데이터', 'System and data', [
    ['/data/', '데이터 구성과 원본 보호', 'Your data and your files'],
    ['/data/backup', '백업과 복원', 'Backup and restore'],
    ['/data/move', '다른 컴퓨터로 옮기기', 'Move to another computer'],
    ['/data/update', '업데이트와 제거', 'Update and remove']
  ]],
  ['지원과 제품 정보', 'Support and product', [
    ['/support/faq', 'FAQ와 문제 해결', 'FAQ and troubleshooting'],
    ['/support/limits', '지원 환경과 알려진 제한', 'Supported systems and limits'],
    ['/support/feedback', '사용자 지원', 'Support'],
    ['/support/changelog', '변경 이력', 'Changelog'],
    ['/journey', '개발 여정', 'Development journey (Korean)'],
    ['/support/terms', '이용 안내', 'Terms of use'],
    ['/support/license', '라이선스와 고지', 'License and notices'],
    ['/download', '다운로드 안내', 'Download']
  ]]
];
const sidebar = (en) => MENU.map(([ko, english, pages]) => ({
  text: en ? english : ko,
  items: pages.map(([path, name, englishName]) => ({ text: en ? englishName : name, link: (en ? '/en' : '') + path }))
}));
const RELEASE = 'https://github.com/Reelium-s/reelium-release';
const nav = (at, [start, guide, data, support, download], [help, faq, limits, issues, ask]) => [
  { text: start, link: `${at}/start/`, activeMatch: `^${at}/start/` },
  { text: guide, link: `${at}/guide/library`, activeMatch: `^${at}/(guide|cli)/` },
  { text: data, link: `${at}/data/`, activeMatch: `^${at}/data/` },
  { text: support, activeMatch: `^${at}/support/`, items: [
    { text: help, link: `${at}/support/feedback` },
    { text: faq, link: `${at}/support/faq` },
    { text: limits, link: `${at}/support/limits` },
    { text: issues, link: `${RELEASE}/issues/new/choose` },
    { text: ask, link: `${RELEASE}/discussions` }
  ] },
  { text: download, link: `${at}/download` }
];

export default defineConfig({
  base,
  srcExclude: ['**/cli/parts/**'],
  title: 'Reelium',
  head: [['link', { rel: 'icon', href: `${base}brand/reelium-icon.svg`, type: 'image/svg+xml' }]],
  transformHead: headOf,
  sitemap,
  locales: {
    root: {
      label: '한국어',
      lang: 'ko-KR',
      description: '내 PC의 영상을 품번으로 정리하고 찾아서 바로 재생하는 개인 영상 라이브러리. Windows, macOS, Linux, Docker',
      themeConfig: {
        nav: nav('', ['시작하기', '사용자 가이드', '데이터 관리', '지원', '다운로드'],
          ['사용자 지원 안내', 'FAQ와 문제 해결', '지원 환경과 알려진 제한', '버그 신고·기능 제안', '질문·토론']),
        sidebar: sidebar(false),
        outline: { level: [2, 3], label: '이 페이지의 내용' },
        docFooter: { prev: '이전', next: '다음' },
        sidebarMenuLabel: '메뉴',
        returnToTopLabel: '맨 위로',
        langMenuLabel: '언어 바꾸기',
        skipToContentLabel: '본문으로 건너뛰기',
        darkModeSwitchLabel: '테마',
        lightModeSwitchTitle: '라이트 테마로',
        darkModeSwitchTitle: '다크 테마로',
        notFound: { title: '페이지를 찾을 수 없습니다', quote: '주소를 확인해 주세요.', linkText: '처음으로' },
        footer: { message: 'Reelium은 오픈 소스 javinizer-go를 바탕으로 만들었습니다.', copyright: `적용 버전 ${release.version} · 공개 프리뷰 문서` }
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      description: 'A self-hosted library for the videos you own: sorted by code, easy to browse, ready to play. Windows, macOS, Linux and Docker',
      themeConfig: {
        nav: nav('/en', ['Get started', 'User guide', 'Your data', 'Support', 'Download'],
          ['Where to get help', 'FAQ and troubleshooting', 'Supported systems and limits', 'Report a bug or suggest', 'Questions and discussion']),
        sidebar: sidebar(true),
        outline: { level: [2, 3], label: 'On this page' },
        notFound: { title: 'Page not found', quote: 'Please check the address.', linkText: 'Go to the start page' },
        footer: { message: 'Reelium is built on the open source project javinizer-go.', copyright: `For version ${release.version} · public preview documentation` }
      }
    }
  },
  themeConfig: {
    logo: '/brand/reelium-symbol.svg',
    search: { provider: 'local', options: { locales: { root: { translations: {
      button: { buttonText: '검색', buttonAriaLabel: '문서 검색' },
      modal: { displayDetails: '자세히 보기', resetButtonTitle: '지우기', backButtonTitle: '닫기', noResultsText: '검색 결과가 없습니다',
        footer: { selectText: '열기', navigateText: '이동', closeText: '닫기' } }
    } } } } }
  }
});
