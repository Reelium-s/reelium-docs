<script setup>
import { withBase } from 'vitepress';
const to = (p) => withBase(p);
</script>

<template>
  <div class="landing">
    <section class="hero">
      <p class="status">클로즈드 테스트 준비 중 · Windows 11 x64</p>
      <h1>흩어진 영상 폴더를,<br />찾기 쉬운 라이브러리로.</h1>
      <p class="lead">Reelium은 내 PC의 영상을 품번으로 정리해, 표지와 배우로 고르고 바로 재생하는 개인용 영상 라이브러리입니다.</p>
      <p class="actions">
        <a class="primary" :href="to('/start/')">시작하기</a>
        <a class="secondary" :href="to('/guide/library')">사용자 가이드</a>
      </p>
      <Shot name="works" dark alt="Reelium의 작품 목록 화면. 표지가 격자로 놓여 있다" caption="작품 목록. 화면의 작품과 그림은 모두 설명용으로 만든 예시입니다." />
    </section>

    <section class="flow" aria-labelledby="flow">
      <h2 id="flow">폴더를 고르면, 나머지는 차례대로</h2>
      <ol>
        <li>
          <div>
            <h3>폴더를 등록합니다</h3>
          <p>영상이 있는 폴더의 경로를 붙여 넣습니다. 파일을 옮기거나 이름을 바꿀 필요가 없습니다.</p>
          </div>
          <Shot name="crop-library" :w="1620" :h="1010" alt="시작 안내에서 영상 폴더를 등록한 화면" />
        </li>
        <li>
          <div>
            <h3>스캔하고 정보를 모읍니다</h3>
          <p>파일 이름의 품번을 읽어 작품으로 묶고, 켠 공급자에서 제목·배우·이미지를 가져옵니다. 폴더의 NFO와 이미지가 있으면 먼저 씁니다.</p>
          </div>
          <Shot name="crop-scan" :w="1620" :h="1010" alt="스캔을 마치고 발견한 영상 13개와 작품 13개를 보여 주는 화면" />
        </li>
        <li>
          <div>
            <h3>골라서 재생합니다</h3>
          <p>표지를 누르면 작품 정보가 열립니다. 브라우저나 PC의 플레이어로 바로 재생합니다.</p>
          </div>
          <Shot name="crop-detail" dark :w="1440" :h="1340" alt="작품 목록 옆에 작품 상세와 재생 단추가 열린 화면" />
        </li>
      </ol>
    </section>

    <section class="row">
      <div>
        <h2>기억나는 것으로 찾습니다</h2>
        <p>품번이 생각나지 않아도 됩니다. 배우, 장르, 내 태그로 좁히고, 즐겨찾기·평점·메모·재생 이력으로 다시 찾습니다. 직접 고친 제목과 정보는 다시 수집해도 남습니다.</p>
        <a :href="to('/guide/browse')">작품과 배우 찾기</a>
      </div>
      <Shot name="crop-performers" :w="2150" :h="1340" alt="배우 목록 화면" />
    </section>

    <section class="row flip">
      <div>
        <h2>보던 플레이어 그대로</h2>
        <p>PotPlayer(권장), VLC, MPC-BE, Windows 기본 앱 중에 고릅니다. 나뉜 파일은 순서대로 이어지고, 자막은 검색해 영상 옆에 새 파일로 받습니다. PotPlayer의 실시간 자막 번역도 함께 쓸 수 있습니다.</p>
        <a :href="to('/guide/playback')">재생과 자막</a>
      </div>
      <Shot name="crop-player" :w="1500" :h="1320" alt="재생 방식과 플레이어를 고르는 설정 화면" />
    </section>

    <section class="row">
      <div>
        <h2>소파에서는 휴대폰으로</h2>
        <p>원할 때만 켜는 기능입니다. 같은 네트워크의 휴대폰·태블릿 브라우저에서 같은 라이브러리를 봅니다. 영상을 변환하지 않으므로 브라우저가 지원하지 않는 형식은 외부 플레이어로 엽니다.</p>
        <a :href="to('/guide/remote')">모바일과 원격 접속</a>
      </div>
      <Shot name="m-works-light" phone alt="휴대폰 화면의 작품 목록" />
    </section>

    <section class="trust" aria-labelledby="trust">
      <h2 id="trust">내 파일은 내 것으로 남습니다</h2>
      <dl>
        <div><dt>원본은 읽기만 합니다</dt><dd>영상을 옮기거나 고치지 않습니다. 파일 삭제 기능은 기본으로 꺼져 있고, 켜도 비밀번호를 다시 묻습니다.</dd></div>
        <div><dt>내 PC에 저장합니다</dt><dd>클라우드 계정이 없습니다. 작품 정보와 설정은 Reelium 폴더 안에 있습니다.</dd></div>
        <div><dt>백업은 ZIP 하나</dt><dd>그 파일 하나로 복원하거나 다른 PC로 옮깁니다. 영상 파일은 백업에 들어가지 않습니다.</dd></div>
        <div><dt>남이 볼 때는 가립니다</dt><dd>보호 모드가 처음부터 켜져 있어 화면의 이미지를 흐리게 보여 줍니다.</dd></div>
      </dl>
      <p><a :href="to('/data/')">데이터 구성과 원본 보호</a></p>
    </section>

    <section class="now" aria-labelledby="now">
      <h2 id="now">지금 상태</h2>
      <table>
        <tbody>
          <tr><th>버전</th><td>0.30.1-rc.2 (정식 공개 전)</td></tr>
          <tr><th>지원 환경</th><td>Windows 11 x64. 설치 프로그램 없이 ZIP을 풀어 실행합니다.</td></tr>
          <tr><th>배포</th><td>아직 내려받을 수 없습니다. 클로즈드 테스트와 공개 일정은 정해지지 않았습니다.</td></tr>
          <tr><th>알아 두실 것</th><td>디지털 서명이 없어 Windows가 경고할 수 있습니다. 정보 수집은 외부 사이트에 의존하며 VPN이 필요하거나 실패할 수 있습니다.</td></tr>
        </tbody>
      </table>
      <p class="actions">
        <a class="primary" :href="to('/start/')">시작 방법 보기</a>
        <a class="secondary" :href="to('/support/limits')">알려진 제한</a>
      </p>
    </section>
  </div>
</template>

<style scoped>
.landing { max-width: 1120px; margin: 0 auto; padding: 0 24px 96px; }
section { padding-top: 96px; }
h1, h2, h3 { line-height: 1.3; letter-spacing: -0.02em; color: var(--vp-c-text-1); }
h1 { font-size: clamp(32px, 6vw, 56px); font-weight: 800; }
h2 { font-size: clamp(24px, 3.2vw, 32px); font-weight: 700; }
h3 { font-size: 18px; font-weight: 700; margin-bottom: 6px; }
p, dd, td, th { line-height: 1.75; }
.hero { text-align: center; padding-top: 72px; }
.status { font-size: 14px; color: var(--vp-c-brand-1); font-weight: 600; margin-bottom: 16px; }
.lead { max-width: 620px; margin: 20px auto 0; font-size: 18px; color: var(--vp-c-text-2); }
.actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: 28px; }
.actions a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 22px; border-radius: 8px; font-weight: 600; }
.primary { background: var(--vp-c-brand-3); color: #fff; }
.primary:hover { background: #5836d6; }
.secondary { border: 1px solid var(--vp-c-divider); color: var(--vp-c-text-1); }
.secondary:hover { border-color: var(--vp-c-brand-2); }
.hero :deep(.shot) { margin-top: 48px; }
.hero :deep(img) { box-shadow: 0 24px 60px -30px rgba(52, 40, 140, 0.45); }
.flow h2, .trust h2, .now h2 { text-align: center; margin-bottom: 40px; }
.flow ol { list-style: none; padding: 0; display: grid; gap: 40px; counter-reset: step; }
.flow li { counter-increment: step; border-top: 2px solid var(--vp-c-brand-soft); padding-top: 24px; display: grid; grid-template-columns: 2fr 3fr; gap: 48px; align-items: start; }
.flow li > * { margin-block: 0; }
.flow li h3 { margin-top: 0; }
.flow li h3::before { content: counter(step) '. '; color: var(--vp-c-brand-1); }
.flow li p { color: var(--vp-c-text-2); }
.row { display: grid; grid-template-columns: 2fr 3fr; gap: 48px; align-items: center; }
.row p { color: var(--vp-c-text-2); margin: 14px 0; }
.row a, .trust p a { color: var(--vp-c-brand-1); font-weight: 600; }
.row.flip { grid-template-columns: 3fr 2fr; }
.flip > div { order: 2; }
.trust dl { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px 48px; }
.trust dt { font-weight: 700; margin-bottom: 4px; }
.trust dd { margin: 0; color: var(--vp-c-text-2); }
.trust p { text-align: center; margin-top: 28px; }
.now table { width: 100%; max-width: 760px; margin: 0 auto; border-collapse: collapse; }
.now th, .now td { text-align: left; vertical-align: top; padding: 12px; border-bottom: 1px solid var(--vp-c-divider); }
.now th { width: 130px; white-space: nowrap; }
@media (max-width: 860px) {
  section { padding-top: 64px; }
  .flow li, .row, .row.flip, .trust dl { grid-template-columns: 1fr; }
  .flow li { gap: 12px; }
  .row { gap: 8px; }
  .flip > div { order: 0; }
}
@media (max-width: 480px) {
  .landing { padding-inline: 16px; }
  .actions a { flex: 1 1 100%; justify-content: center; }
  .now tr, .now th, .now td { display: block; width: auto; }
  .now th { border: 0; padding-bottom: 0; }
  .now td { padding-top: 4px; }
}
</style>
