<script setup>
import { withBase } from 'vitepress';
import { release } from '../release.mjs';
import { cli } from '../cli.mjs';
import demo from '../cli-demo.json';
import Terminal from './Terminal.vue';
const to = (p) => withBase(p);
const features = [
  { title: '작품·배우 탐색', link: '/guide/browse', text: '품번이 떠오르지 않아도 배우, 장르, 태그, 평점, 즐겨찾기로 다시 찾습니다.' },
  { title: '플레이어와 자막', link: '/guide/playback', text: '브라우저나 쓰던 플레이어로 재생합니다. Windows는 PotPlayer, macOS와 Linux는 VLC를 권장합니다. 자막은 영상 옆 파일을 인식하고 검색해 받을 수 있습니다.' },
  { title: '로컬 AI 번역', link: '/guide/translation', text: '내 PC의 Ollama 모델로 제목과 설명을 번역합니다. Ollama와 모델은 따로 설치해야 합니다.' },
  { title: '모바일·원격 접속', link: '/guide/remote', text: '켜면 같은 네트워크나 내 VPN의 휴대폰·태블릿에서 PC의 라이브러리를 봅니다. 기본은 꺼짐입니다.' },
  { title: '보호 모드', link: '/guide/privacy', text: '주변 사람이 볼 수 있을 때 화면의 이미지와 일부 정보를 가립니다. 접근 제한 기능은 아닙니다.' },
  { title: '백업과 복원', link: '/data/backup', text: '데이터를 ZIP 하나로 백업하고 그 파일로 복원합니다. 영상 파일은 들어가지 않습니다.' }
];
const platforms = [
  { title: 'Windows', level: '기본 지원', link: '/start/install#windows', text: 'Windows 11 x64. ZIP을 풀고 바로 실행합니다. PotPlayer, VLC, MPC-BE로 재생합니다.' },
  { title: 'macOS', level: '프리뷰', link: '/start/install#macos', text: 'Apple 실리콘 Mac. macOS 26에서 확인했습니다. 브라우저나 VLC로 재생합니다.' },
  { title: 'Linux', level: '프리뷰', link: '/start/install#linux', text: 'x64와 ARM64, glibc 2.35 이상. 데스크톱에서도, 화면 없는 서버에서도 실행합니다.' },
  { title: 'Docker', level: '프리뷰', link: '/start/docker', text: 'amd64와 arm64 이미지 파일. 영상 폴더는 읽기 전용으로 연결합니다.' }
];
// the same values as docs/support/limits.md, where the search finds them
const needs = [
  ['CPU', '64비트 2코어', '64비트 4코어'],
  ['가용 메모리', '1GB', '2GB 이상'],
  ['초기 여유 공간', '1GB', '10GB 이상'],
  ['데이터 저장 장치', 'HDD', 'SSD'],
  ['전용 GPU', '필요 없음', '필요 없음']
];
const cliPoints = [
  ['오프라인 실행', '설치와 서버가 필요 없고 네트워크를 쓰지 않습니다.'],
  ['원본 보호', '원본 백업, 실행 중인 Reelium, 영상 파일은 바꾸지 않습니다.'],
  ['일괄 편집', '작품·배우 정보, 번역, 이미지, 태그를 파일 하나로 고칩니다.'],
  ['미리 보기와 검증', '적용하기 전에 결과를 확인하고, 만든 백업을 다시 검사합니다.'],
  ['JSON 자동화', '모든 결과가 JSON이라 스크립트로 반복하기 쉽습니다.']
];
const cliRoles = [
  ['AI 에이전트', '규격을 확인하고, 대상을 찾고, 변경 계획과 미리 보기 결과를 보고합니다.'],
  ['사용자', '결과를 검토하고, 적용할 범위를 승인합니다.'],
  ['Reelium CLI', '넘겨받은 변경을 검사하고, 잠금과 사용자값을 지킵니다.']
];
const cliFlow = [
  ['백업 복사', 'Reelium에서 만든 백업 ZIP을 복사합니다.'],
  ['조회와 편집', '따로 푼 작업 공간에서 찾고 고칩니다.'],
  ['미리 보기와 적용', '결과를 확인한 뒤 적용합니다.'],
  ['새 백업', '새 ZIP을 만들고 검사합니다.'],
  ['직접 복원', '반영할지 정하고 Reelium에서 복원합니다.']
];
</script>

<template>
  <div class="landing">
    <section class="hero">
      <p class="status">공개 프리뷰 · {{ release.version }} · Windows, macOS, Linux, Docker</p>
      <h1><span>모으는 건 당신이.</span><span>정리는 Reelium이.</span></h1>
      <p class="lead">품번 기반 자동 정리부터 작품 정보, 배우, 즐겨찾기, 재생까지. 내 PC에 만드는 나만의 영상 라이브러리.</p>
      <p class="actions">
        <a class="primary" :href="to('/download')">다운로드</a>
        <a class="secondary" :href="to('/guide/library')">사용자 가이드</a>
      </p>
      <Shot name="works" narrow="m-works" dark alt="Reelium의 작품 목록 화면" caption="실제 화면입니다. 작품과 그림은 설명용으로 만든 예시입니다." />
    </section>

    <section aria-labelledby="flow">
      <h2 id="flow">폴더 등록부터 재생까지</h2>
      <ol class="steps">
        <li><h3>폴더를 등록합니다</h3><p>영상이 있는 폴더의 경로를 넣습니다. 파일을 옮기거나 이름을 바꿀 필요가 없습니다.</p></li>
        <li><h3>스캔하고 정보를 모읍니다</h3><p>파일 이름의 품번으로 작품을 묶고, 켠 공급자에서 제목·배우·이미지를 가져옵니다.</p></li>
        <li><h3>골라서 재생합니다</h3><p>표지를 누르면 작품 정보가 열리고, 브라우저나 PC의 플레이어로 재생합니다.</p></li>
      </ol>
      <p class="more"><a :href="to('/start/')">처음 설정 순서 보기</a></p>
      <Shot name="crop-detail" dark :w="1160" :h="1340" class="showcase" alt="작품 목록 옆에 작품 상세와 재생 단추가 열린 화면" />
    </section>

    <section aria-labelledby="can">
      <h2 id="can">Reelium으로 할 수 있는 것</h2>
      <ul class="features">
        <li v-for="f in features" :key="f.title">
          <h3><a :href="to(f.link)">{{ f.title }}</a></h3>
          <p>{{ f.text }}</p>
        </li>
      </ul>
    </section>

    <section aria-labelledby="where">
      <h2 id="where">쓰는 컴퓨터에 맞춰</h2>
      <ul class="features four">
        <li v-for="p in platforms" :key="p.title">
          <h3><a :href="to(p.link)">{{ p.title }}</a></h3>
          <p class="level">{{ p.level }}</p>
          <p>{{ p.text }}</p>
        </li>
      </ul>
      <p class="more"><a :href="to('/support/limits')">확인한 환경과 확인하지 않은 환경</a></p>
      <div class="pair">
        <div>
          <h3>PC를 바꿔도, 컬렉션은 그대로</h3>
          <p>백업 ZIP 하나로 작품 정보, 이미지, 태그, 평점, 재생 기록을 Windows, macOS, Linux, Docker 사이에서 옮깁니다. 영상 파일은 따로 옮기고 새 위치를 이어 주면 됩니다. <a :href="to('/data/move')">옮기는 순서</a></p>
        </div>
        <div>
          <h3>내 PC에서도, 홈 서버에서도</h3>
          <p>쓰는 PC에서 바로 실행하거나, 화면 없는 Linux 컴퓨터나 Docker에 두고 다른 기기의 브라우저로 봅니다. <a :href="to('/start/docker')">서버로 쓰기</a></p>
        </div>
      </div>
    </section>

    <section aria-labelledby="needs">
      <h2 id="needs">시스템 요구 사양</h2>
      <table class="now needs">
        <thead><tr><th scope="col">항목</th><th scope="col">최소</th><th scope="col">권장</th></tr></thead>
        <tbody>
          <tr v-for="[name, least, better] in needs" :key="name"><th scope="row">{{ name }}</th><td>{{ least }}</td><td>{{ better }}</td></tr>
        </tbody>
      </table>
      <p class="note">운영체제, 브라우저, 원본 영상, 추가 작품 정보와 백업 공간은 따로 필요합니다. 영상 디코딩과 로컬 AI 번역(Ollama)은 각각의 요구 사양을 따릅니다. <a :href="to('/support/limits#requirements')">자세히</a></p>
    </section>

    <section aria-labelledby="trust">
      <h2 id="trust">내 파일은 내 것으로 남습니다</h2>
      <dl class="trust">
        <div><dt>원본은 기본적으로 읽기만 합니다</dt><dd>영상을 옮기거나 고치지 않습니다. 직접 요청할 때만 영상 옆에 자막 파일을 새로 만들고, 파일 삭제를 켠 경우에만 고른 영상을 지웁니다(기본 꺼짐).</dd></div>
        <div><dt>데이터는 내 PC에</dt><dd>클라우드 계정이 필요 없습니다. 작품 정보와 설정은 내 PC에 저장합니다.</dd></div>
        <div><dt>밖으로 나가는 요청</dt><dd>작품 정보와 자막을 가져올 때는 고른 외부 사이트에 접속하며, 사이트는 품번과 접속 IP를 알 수 있습니다.</dd></div>
        <div><dt>백업은 ZIP 하나</dt><dd>그 파일 하나로 복원합니다. 다만 영상, 계정, API 키는 들어 있지 않습니다.</dd></div>
      </dl>
      <p class="more"><a :href="to('/data/')">데이터 구성과 원본 보호</a></p>
    </section>

    <section class="cli" aria-labelledby="cli">
      <h2 id="cli">라이브러리 관리, 그 이상의 자동화</h2>
      <p class="intro"><strong>Reelium CLI</strong>는 백업 데이터를 명령줄에서 분석하고 편집하는 선택 도구입니다. 반복되는 작품 정보 정리와 일괄 편집에 쓰고, AI 에이전트에게 맡길 수도 있습니다. <span>{{ cli.published ? '공개 프리뷰' : '공개 준비 중' }} · {{ cli.version }}</span></p>
      <div class="cli-main">
        <figure>
          <Terminal :command="demo.command" :output="demo.output" :only="['dry_run', 'applied', 'counts', 'requested', 'add', 'rejected']" />
          <figcaption>빠진 제목 번역 5건을 넣기 전에 미리 본 결과입니다. 5건 모두 추가할 수 있고, 아직 적용하지 않았습니다. 실제 출력에서 발췌했으며 작품은 설명용 예시입니다.</figcaption>
        </figure>
        <dl class="points">
          <div v-for="[name, text] in cliPoints" :key="name"><dt>{{ name }}</dt><dd>{{ text }}</dd></div>
        </dl>
      </div>
      <div class="agent">
        <h3>하고 싶은 일을 말로 적으면, AI 에이전트가 명령으로 옮깁니다</h3>
        <p>Claude Code, Codex처럼 명령을 실행하는 외부 에이전트와 함께 쓸 수 있습니다. CLI에 AI가 들어 있지는 않습니다.</p>
        <blockquote>한국어 제목 번역이 빠진 작품을 찾아줘. 내가 직접 고친 번역은 건드리지 말고, 적용하기 전에 검토할 수 있게 해줘.</blockquote>
        <dl>
          <div v-for="[name, text] in cliRoles" :key="name"><dt>{{ name }}</dt><dd>{{ text }}</dd></div>
        </dl>
        <p class="go"><a :href="to('/cli/ai')">복사해서 쓰는 프롬프트 보기</a></p>
      </div>
      <ol class="flow">
        <li v-for="[name, text] in cliFlow" :key="name"><h3>{{ name }}</h3><p>{{ text }}</p></li>
      </ol>
      <p class="note">복원은 합치기가 아니라 교체입니다. 백업한 뒤 Reelium에서 바꾼 내용은 복원하면 사라질 수 있습니다.</p>
      <p class="more"><a :href="to('/cli/guide')">CLI 사용자 가이드</a> · <a :href="to('/cli/ai')">AI 전달 가이드</a> · <a :href="to('/download#cli')">CLI 다운로드{{ cli.published ? '' : ' 상태' }}</a></p>
    </section>

    <section aria-labelledby="now">
      <h2 id="now">지금 상태</h2>
      <table class="now">
        <tbody>
          <tr><th>버전</th><td>{{ release.version }} (공개 프리뷰, 정식 버전 아님)</td></tr>
          <tr><th>지원 환경</th><td>Windows 11 x64(기본 지원), macOS ARM64·Linux x64/ARM64·Docker amd64/arm64(프리뷰)</td></tr>
          <tr><th>배포</th><td>GitHub 릴리스에서 내려받습니다. <a :href="to('/download')">다운로드 안내</a></td></tr>
          <tr><th>코드 서명</th><td>없습니다. Windows와 macOS가 경고를 낼 수 있습니다.</td></tr>
        </tbody>
      </table>
      <p class="more"><a :href="to('/support/limits')">알려진 제한</a> · <a :href="to('/support/faq')">FAQ</a> · <a :href="to('/support/terms')">이용 안내</a> · <a :href="to('/journey')">개발 여정</a></p>
    </section>
  </div>
</template>

<style scoped>
.landing { max-width: 1040px; margin: 0 auto; padding: 0 24px 72px; }
section { padding-top: 80px; }
h1, h2, h3 { line-height: 1.3; letter-spacing: -0.02em; color: var(--vp-c-text-1); }
h1 { font-size: clamp(30px, 6vw, 54px); font-weight: 800; }
h1 span { display: block; }
h2 { font-size: clamp(23px, 3.2vw, 30px); font-weight: 700; text-align: center; margin-bottom: 32px; }
h3 { font-size: 17px; font-weight: 700; margin-bottom: 6px; }
p, dd, td, th { line-height: 1.7; }
.hero { text-align: center; padding-top: 56px; }
.status { font-size: 14px; color: var(--vp-c-brand-1); font-weight: 600; margin-bottom: 14px; }
.lead { max-width: 560px; margin: 18px auto 0; font-size: 17px; color: var(--vp-c-text-2); }
.actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: 24px; }
.actions a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 22px; border-radius: 8px; font-weight: 600; }
.primary { background: var(--vp-c-brand-3); color: #fff; }
.primary:hover { background: #5836d6; }
.secondary { border: 1px solid var(--vp-c-divider); color: var(--vp-c-text-1); }
.secondary:hover { border-color: var(--vp-c-brand-2); }
.hero :deep(.shot) { margin-top: 40px; }
.hero :deep(img) { box-shadow: 0 24px 60px -30px rgba(52, 40, 140, 0.45); }
.steps, .features { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px 32px; }
.steps { counter-reset: step; }
.steps li, .features li { border-top: 2px solid var(--vp-c-brand-soft); padding-top: 14px; }
.steps li { counter-increment: step; }
.steps h3::before { content: counter(step) '. '; color: var(--vp-c-brand-1); }
.steps p, .features p, .trust dd { color: var(--vp-c-text-2); margin: 0; }
.features a:hover, .more a { color: var(--vp-c-brand-1); }
.features h3 a::after { content: ' →'; color: var(--vp-c-brand-1); }
.more { text-align: center; margin-top: 20px; font-weight: 600; }
.four { grid-template-columns: repeat(4, 1fr); }
.features .level { font-size: 13px; font-weight: 600; color: var(--vp-c-text-2); margin-bottom: 4px; }
.pair { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px 48px; margin-top: 44px; }
.pair h3 { font-size: 20px; }
.pair p { color: var(--vp-c-text-2); margin: 0; }
.pair a { color: var(--vp-c-brand-1); font-weight: 600; }
.showcase { max-width: 580px; margin: 32px auto 0; }
.trust { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px 48px; }
.trust dt { font-weight: 700; margin-bottom: 4px; }
.now { width: 100%; max-width: 720px; margin: 0 auto; border-collapse: collapse; }
.now th, .now td { text-align: left; vertical-align: top; padding: 10px 12px; border-bottom: 1px solid var(--vp-c-divider); }
.now th { width: 130px; white-space: nowrap; }
.needs thead th { font-size: 14px; color: var(--vp-c-text-2); }
.note { max-width: 720px; margin: 16px auto 0; font-size: 14px; color: var(--vp-c-text-2); }
.note a { color: var(--vp-c-brand-1); font-weight: 600; }
.cli .intro { max-width: 640px; margin: -16px auto 32px; text-align: center; color: var(--vp-c-text-2); }
.intro strong { color: var(--vp-c-text-1); }
.intro span { display: block; margin-top: 6px; font-size: 14px; font-weight: 600; color: var(--vp-c-brand-1); }
.cli-main { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 28px 44px; align-items: center; }
.cli figure { margin: 0; min-width: 0; }
.cli figcaption { margin-top: 8px; font-size: 13px; line-height: 1.5; color: var(--vp-c-text-2); }
.points div + div { margin-top: 16px; }
.points dt { font-weight: 700; }
.points dd { margin: 2px 0 0; color: var(--vp-c-text-2); }
.flow { list-style: none; counter-reset: flow; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 24px; margin: 44px 0 0; padding: 0; }
.flow li { position: relative; counter-increment: flow; border-top: 2px solid var(--vp-c-brand-soft); padding-top: 14px; }
.flow li:not(:last-child)::after { content: '→'; position: absolute; top: -13px; right: -19px; line-height: 24px; color: var(--vp-c-brand-1); }
.flow h3 { font-size: 16px; }
.flow h3::before { content: counter(flow) '. '; color: var(--vp-c-brand-1); }
.flow p { margin: 0; font-size: 15px; color: var(--vp-c-text-2); }
.cli .note { text-align: center; }
.agent { margin-top: 44px; padding: 28px 32px; border-radius: 12px; background: var(--vp-c-bg-soft); }
.agent h3 { font-size: 20px; }
.agent p { margin: 0; color: var(--vp-c-text-2); }
.agent blockquote { margin: 18px 0 22px; padding: 4px 0 4px 18px; border-left: 3px solid var(--vp-c-brand-1); font-size: 17px; line-height: 1.7; }
.agent dl { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; }
.agent dt { font-weight: 700; color: var(--vp-c-brand-1); }
.agent dd { margin: 2px 0 0; font-size: 15px; color: var(--vp-c-text-2); }
.agent .go { margin-top: 12px; }
.agent .go a { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; color: var(--vp-c-brand-1); }
@media (max-width: 860px) {
  section { padding-top: 52px; }
  h2 { margin-bottom: 24px; }
  .steps, .features, .trust, .pair, .cli-main, .agent dl { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .flow { grid-template-columns: minmax(0, 1fr); gap: 18px; margin-top: 32px; }
  .flow li:not(:last-child)::after { content: none; }
  .agent { padding: 22px 20px; margin-top: 32px; }
}
@media (max-width: 480px) {
  .landing { padding-inline: 16px; }
  .actions a { flex: 1 1 40%; justify-content: center; padding: 0 12px; }
  .now th { width: auto; padding-inline: 4px; }
  .now td { padding-inline: 8px; }
  .needs thead th + th { padding-inline: 8px; }
}
</style>
