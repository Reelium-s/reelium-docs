// The figures of the development journey page: a snapshot counted on `asOf`, not live data. To renew
// it, count again as the page's "집계 기준" says, then change the values here; the layout follows.
// Renew it at a major milestone (a stable release, a new platform), not at every version: the version a
// visitor can download comes from release.mjs by itself. Change the date in docs/journey.md with `asOf`.
// Only finished totals belong in this file: no commit list, issue title or address of a private repository.
export const journey = {
  from: '2026-11-26',
  asOf: '2026-12-22',
  version: '0.30.2-rc.1',
  commits: { own: 1019, code: 367, records: 652 },
  decisions: { total: 473, app: 383, cli: 90 },
  // `done` was closed as completed, `dropped` as not planned; the rest is open
  issues: { total: 119, done: 98, dropped: 6 },
  tests: { files: 519, lines: 83695 },
  // lines of program code, without blank lines, comments, tests, documents and data; `upstream` is every
  // file that came from the base project, with the lines Reelium changed in it
  code: { upstream: 219808, app: 90580, cli: 16883 },
  // one entry per day (Korean time) from `from`: commits that change the program or its tests, commits of records only
  days: [
    [0, 0], [6, 7], [13, 39], [10, 12], [16, 37], [22, 17], [19, 53], [10, 38], [13, 35], [5, 85],
    [3, 22], [28, 39], [14, 7], [7, 3], [7, 5], [18, 16], [10, 16], [10, 9], [15, 28], [43, 42],
    [8, 8], [6, 12], [25, 27], [16, 15], [12, 19], [19, 25], [12, 36]
  ],
  // `days` is how many days the phase takes on the chart; together they cover every day above
  phases: [
    { days: 1, date: '11.26', title: '아이디어와 기술 검토', text: '오픈 소스 javinizer-go를 바탕으로 원하는 라이브러리를 만들 수 있는지, 이미지 보관·번역·재생을 먼저 시험했습니다.' },
    { days: 10, date: '11.27 – 12.06', title: '첫 동작 버전', text: '폴더 스캔, 작품 정보 수집, 이미지 보관, 백업, 웹 화면, 플레이어 재생까지 한 흐름으로 이었습니다.' },
    { days: 2, date: '12.07 – 12.08', title: '실제로 쓰기 시작', version: '0.3', text: '폴더 하나로 옮기고 되돌릴 수 있는 포터블 구조를 갖추고, 실제 라이브러리에서 쓰기 시작했습니다.' },
    { days: 4, date: '12.09 – 12.12', title: '써 보며 다듬기', version: '0.4 – 0.6', text: '실제로 쓰면서 불편했던 작품·배우 화면, 이미지 관리, 번역을 고쳤습니다.' },
    { days: 3, date: '12.13 – 12.15', title: '더 많은 곳에서', version: '0.7 – 0.23', text: '자막 검색, 여러 언어 번역, 모바일 화면, 보호 모드를 더했습니다. Linux·Docker 실행과 별도 명령줄 도구(CLI)도 이때 시작했습니다.' },
    { days: 2, date: '12.16 – 12.17', title: '화면을 하나의 기준으로', version: '0.24', text: '화면마다 달랐던 배치와 동작을 공통 디자인 기준으로 통일했습니다.' },
    { days: 3, date: '12.18 – 12.20', title: '관리와 이전', version: '0.25 – 0.29', text: '파일 이동 추적, 작품 정보 편집, 백업·복원을 고도화하고 NFO 가져오기와 내보내기를 더했습니다.' },
    { days: 2, date: '12.21 – 12.22', title: '공개 프리뷰', version: '0.30', text: '첫 설정 안내와 사용자 가이드를 갖추고 Windows, macOS, Linux, Docker용 파일을 공개했습니다.' }
  ],
  // the two round trips of one backup that were really made, with made-up works
  routes: [
    ['Windows', 'Linux x64', 'Docker amd64', 'Windows'],
    ['Windows', 'macOS ARM64', 'Linux ARM64', 'Docker ARM64', 'Windows']
  ]
};
