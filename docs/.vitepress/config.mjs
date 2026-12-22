import { defineConfig } from 'vitepress';
import { release } from './release.mjs';

// GitHub Pages project site: https://reelium-s.github.io/reelium-docs/
const base = process.env.DOCS_BASE || '/reelium-docs/';

const sidebar = [
  { text: '시작하기', items: [
    { text: '빠른 시작', link: '/start/' },
    { text: '다운로드와 설치', link: '/start/install' },
    { text: '첫 실행과 초기 설정', link: '/start/setup' },
    { text: '첫 영상 재생', link: '/start/first-play' },
    { text: '서버로 쓰기: 헤드리스와 Docker', link: '/start/docker' },
    { text: '나중에 설정 바꾸기', link: '/start/later' }
  ] },
  { text: '사용자 가이드', items: [
    { text: '라이브러리와 스캔', link: '/guide/library' },
    { text: '작품 정보와 공급자', link: '/guide/metadata' },
    { text: '작품과 배우 찾기', link: '/guide/browse' },
    { text: '재생과 자막', link: '/guide/playback' },
    { text: '번역', link: '/guide/translation' },
    { text: '모바일과 원격 접속', link: '/guide/remote' },
    { text: '보호 모드', link: '/guide/privacy' },
    { text: 'NFO와 명령줄 도구', link: '/guide/nfo-cli' }
  ] },
  { text: 'Reelium CLI (선택 도구)', items: [
    { text: 'CLI 소개', link: '/cli/' },
    { text: 'CLI 사용자 가이드', link: '/cli/guide' },
    { text: 'AI 전달 가이드', link: '/cli/ai' },
    { text: '명령과 JSON', link: '/cli/commands' },
    { text: '버전과 호환성', link: '/cli/compatibility' }
  ] },
  { text: '시스템과 데이터', items: [
    { text: '데이터 구성과 원본 보호', link: '/data/' },
    { text: '백업과 복원', link: '/data/backup' },
    { text: '다른 컴퓨터로 옮기기', link: '/data/move' },
    { text: '업데이트와 제거', link: '/data/update' }
  ] },
  { text: '지원과 제품 정보', items: [
    { text: 'FAQ와 문제 해결', link: '/support/faq' },
    { text: '지원 환경과 알려진 제한', link: '/support/limits' },
    { text: '피드백 보내기', link: '/support/feedback' },
    { text: '변경 이력', link: '/support/changelog' },
    { text: '개발 여정', link: '/journey' },
    { text: '이용 안내', link: '/support/terms' },
    { text: '라이선스와 고지', link: '/support/license' },
    { text: '다운로드 안내', link: '/download' }
  ] }
];

export default defineConfig({
  base,
  lang: 'ko-KR',
  srcExclude: ['cli/parts/**'],
  title: 'Reelium',
  description: '내 PC의 영상을 정리해 두고 찾아서 바로 재생하는 개인 영상 라이브러리. Windows, macOS, Linux, Docker',
  head: [
    ['link', { rel: 'icon', href: `${base}brand/reelium-icon.svg`, type: 'image/svg+xml' }],
    // the site is under review: keep it out of search engines until its publication is approved
    ['meta', { name: 'robots', content: 'noindex' }]
  ],
  themeConfig: {
    logo: '/brand/reelium-symbol.svg',
    nav: [
      { text: '시작하기', link: '/start/', activeMatch: '^/start/' },
      { text: '사용자 가이드', link: '/guide/library', activeMatch: '^/(guide|cli)/' },
      { text: '데이터 관리', link: '/data/', activeMatch: '^/data/' },
      { text: 'FAQ', link: '/support/faq', activeMatch: '^/support/' },
      { text: '다운로드', link: '/download' }
    ],
    sidebar,
    outline: { level: [2, 3], label: '이 페이지의 내용' },
    docFooter: { prev: '이전', next: '다음' },
    sidebarMenuLabel: '메뉴',
    returnToTopLabel: '맨 위로',
    darkModeSwitchLabel: '테마',
    lightModeSwitchTitle: '라이트 테마로',
    darkModeSwitchTitle: '다크 테마로',
    notFound: { title: '페이지를 찾을 수 없습니다', quote: '주소를 확인해 주세요.', linkText: '처음으로' },
    search: { provider: 'local', options: { translations: {
      button: { buttonText: '검색', buttonAriaLabel: '문서 검색' },
      modal: { displayDetails: '자세히 보기', resetButtonTitle: '지우기', backButtonTitle: '닫기', noResultsText: '검색 결과가 없습니다',
        footer: { selectText: '열기', navigateText: '이동', closeText: '닫기' } }
    } } },
    footer: { message: 'Reelium은 오픈 소스 javinizer-go를 바탕으로 만들었습니다.', copyright: `적용 버전 ${release.version} · 공개 프리뷰 문서` }
  }
});
