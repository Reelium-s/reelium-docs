<script setup>
// the development journey: every figure comes from ../journey.mjs, the notes from docs/journey.md
import { withBase } from 'vitepress';
import { journey as j } from '../journey.mjs';
import { release } from '../release.mjs';
import { LEVEL } from './lang.mjs';
const to = (p) => withBase(p);
const n = (v) => v.toLocaleString('en-US');
const tenThousand = (v) => (v / 10000).toFixed(1);
const DAY = 86400000;
const first = Date.parse(j.from);
const span = Math.round((Date.parse(j.asOf) - first) / DAY) + 1;
const long = (iso) => iso.replaceAll('-', '.');
const totals = j.days.map(([a, b]) => a + b);
const top = Math.max(...totals);
const active = totals.filter(Boolean).sort((a, b) => a - b);
const middle = active[Math.floor(active.length / 2)];
const days = j.days.map(([code, records], i) => {
  const d = new Date(first + i * DAY);
  return { code, records, total: code + records, label: `${d.getUTCMonth() + 1}.${d.getUTCDate()}` };
});
let next = 1;
const phases = j.phases.map((p, i) => { const start = next; next += p.days; return { ...p, no: i + 1, start }; });
const written = j.code.app + j.code.cli;
const widest = Math.max(j.code.upstream, written, j.tests.lines);
const width = (v) => ({ width: `${(v / widest) * 100}%` });
const testShare = Math.round((j.tests.lines / (written + j.tests.lines)) * 100);
</script>

<template>
  <div class="journey">
    <header class="hero">
      <p class="eyebrow" lang="en">From Idea to Product</p>
      <h1>개발 여정</h1>
      <p class="days"><strong>{{ span }}</strong><span>일</span></p>
      <p class="lead">직접 쓰려고 시작한 도구가<br />네 가지 환경에서 실행되는 제품이 되기까지.</p>
      <dl class="ends">
        <div><dt>{{ long(j.from) }}</dt><dd>기술 검토 시작</dd></div>
        <div><dt>{{ long(j.asOf) }}</dt><dd>{{ j.version }} 공개 프리뷰</dd></div>
      </dl>
    </header>

    <section aria-labelledby="numbers">
      <h2 id="numbers">숫자로 보는 개발</h2>
      <dl class="numbers">
        <div class="major"><dt>자체 개발 커밋</dt><dd class="figure">{{ n(j.commits.own) }}</dd><dd>기반 오픈 소스의 커밋을 뺀 수입니다.</dd></div>
        <div class="major"><dt>설계·개발 결정 기록</dt><dd class="figure">{{ n(j.decisions.total) }}</dd><dd>무엇을 왜 그렇게 만들었는지 번호를 붙여 남겼습니다.</dd></div>
        <div><dt>개발 과제</dt><dd class="figure">{{ n(j.issues.total) }}</dd><dd>{{ n(j.issues.done) }}건을 완료했고, {{ n(j.issues.dropped) }}건은 진행하지 않기로 했습니다.</dd></div>
        <div><dt>새로 쓴 프로그램 코드</dt><dd class="figure">{{ tenThousand(written) }}<small>만 줄</small></dd><dd>시험 코드와 문서는 뺐습니다.</dd></div>
        <div><dt>새로 만든 시험 파일</dt><dd class="figure">{{ n(j.tests.files) }}</dd><dd>시험 코드는 {{ tenThousand(j.tests.lines) }}만 줄입니다.</dd></div>
      </dl>
    </section>

    <section aria-labelledby="activity">
      <h2 id="activity">{{ active.length }}일간 이어진 개발과 개선</h2>
      <p class="intro">날짜별 자체 커밋입니다. 코드를 바꾼 커밋보다 설계와 검증을 기록한 커밋이 더 많습니다.</p>
      <ul class="legend">
        <li class="code">프로그램과 시험 <b>{{ n(j.commits.code) }}</b></li>
        <li class="records">설계·문서·검증 기록 <b>{{ n(j.commits.records) }}</b></li>
      </ul>
      <div class="chart" role="img" :aria-label="`${long(j.from)}부터 ${long(j.asOf)}까지 날짜별 자체 커밋 막대그래프. 하루 중앙값 ${middle}건, 가장 많은 날 ${top}건.`" :class="{ dense: days.length > 31 }" :style="{ '--n': days.length }">
        <div v-for="d in days" :key="d.label" class="day">
          <span class="count">{{ d.total || '' }}</span>
          <i v-if="d.records" class="records" :style="{ height: `${(d.records / top) * 100}%` }" />
          <i v-if="d.code" class="code" :style="{ height: `${(d.code / top) * 100}%` }" />
        </div>
      </div>
      <ol class="band" :style="{ '--n': days.length }" aria-hidden="true">
        <li v-for="p in phases" :key="p.no" :style="{ gridColumn: `${p.start} / span ${p.days}` }"><b>{{ p.no }}</b><span>{{ days[p.start - 1].label }}</span></li>
      </ol>
      <p class="chart-note">막대는 하루 동안의 커밋 수이고, 아래 번호는 다음 단계와 같습니다.</p>
    </section>

    <section aria-labelledby="evolution">
      <h2 id="evolution">제품이 되어 온 과정</h2>
      <ol class="phases">
        <li v-for="p in phases" :key="p.no">
          <span class="no" aria-hidden="true">{{ p.no }}</span>
          <p class="when">{{ p.date }}<span v-if="p.version">버전 {{ p.version }}</span></p>
          <div><h3>{{ p.title }}</h3><p>{{ p.text }}</p></div>
        </li>
      </ol>
    </section>

    <section aria-labelledby="engineering">
      <h2 id="engineering">보이지 않는 곳의 작업</h2>
      <div class="work">
        <div>
          <h3>좋은 기반 위에 쌓았습니다</h3>
          <p>Reelium은 오픈 소스 <a href="https://github.com/javinizer/javinizer-go" target="_blank" rel="noreferrer">javinizer-go</a>를 바탕으로 합니다. 라이브러리, 화면, 백업, 재생을 새로 만들었고, 기반 프로젝트의 새 버전도 세 차례 받아들였습니다.</p>
          <p>새로 쓴 코드의 {{ testShare }}%는 제품이 제대로 동작하는지 확인하는 시험 코드입니다.</p>
        </div>
        <figure>
          <ul class="scale">
            <li><p>기반 오픈 소스 프로그램 <b>{{ n(j.code.upstream) }}줄</b></p><i class="base" :style="width(j.code.upstream)" /></li>
            <li><p>새로 쓴 프로그램 <b>{{ n(written) }}줄</b></p><div><i class="app" :style="width(j.code.app)" /><i class="cli" :style="width(j.code.cli)" /></div>
              <p class="split"><span class="app">Reelium {{ n(j.code.app) }}</span><span class="cli">CLI {{ n(j.code.cli) }}</span></p></li>
            <li><p>새로 쓴 시험 코드 <b>{{ n(j.tests.lines) }}줄</b></p><i class="test" :style="width(j.tests.lines)" /></li>
          </ul>
        </figure>
      </div>
      <div class="work">
        <div>
          <h3>옮겨도 기록이 남는지 확인했습니다</h3>
          <p>예시 작품으로 만든 백업 하나를 운영체제 사이로 차례로 옮기고, 처음과 마지막을 비교했습니다. 작품 정보, 태그, 평점, 재생 기록에서 사라진 것은 없었습니다.</p>
        </div>
        <figure class="routes">
          <ol v-for="(r, i) in j.routes" :key="i"><li v-for="(s, k) in r" :key="k">{{ s }}</li></ol>
        </figure>
      </div>
      <div class="work">
        <div>
          <h3>원본을 먼저 지킵니다</h3>
          <p>기능보다 먼저 정한 원칙입니다. 영상 파일은 기본적으로 읽기만 하고, 데이터를 업그레이드하거나 복원하기 전에는 백업을 먼저 만듭니다.</p>
        </div>
        <p class="aside"><a :href="to('/data/')">원본 보호와 데이터 구성</a><a :href="to('/support/limits')">확인한 환경과 확인하지 않은 환경</a></p>
      </div>
    </section>

    <section aria-labelledby="platforms">
      <h2 id="platforms">지금, 네 가지 환경에서</h2>
      <ul class="platforms">
        <li v-for="p in release.platforms" :key="p.id">
          <h3>{{ p.title }}</h3>
          <p class="level">{{ LEVEL[p.level].ko }}</p>
          <p>{{ p.files.map((f) => f.arch).join(' · ') }}</p>
        </li>
      </ul>
      <dl class="around">
        <div><dt>웹 화면</dt><dd>PC와 휴대폰의 브라우저에서 같은 라이브러리를 봅니다.</dd></div>
        <div><dt>사용자 가이드</dt><dd>설치부터 백업까지 이 사이트에서 안내합니다.</dd></div>
        <div><dt>명령줄 도구(CLI)</dt><dd>백업 파일을 다루는 별도 선택 도구입니다. <a :href="to('/cli/')">쓰임과 공개 상태</a></dd></div>
      </dl>
      <div class="end">
        <p>지금 받을 수 있는 버전은 {{ release.version }}입니다. 정식 버전이 아닌 공개 프리뷰입니다.</p>
        <p class="actions"><a class="primary" :href="to('/download')">다운로드</a><a class="secondary" :href="to('/')">Reelium 소개</a></p>
      </div>
    </section>

    <div class="basis vp-doc"><slot /></div>
  </div>
</template>

<style scoped>
.journey { --code: #6a48f0; --records: #b9adf6; --base: #c3c7d1; --cli: #2f1f86; max-width: 1040px; margin: 0 auto; padding: 0 24px 72px; }
.dark .journey { --code: #9a85ff; --records: #51468d; --base: #3d4453; --cli: #d9d1ff; }
section { padding-top: 104px; }
h1, h2, h3 { line-height: 1.3; letter-spacing: -0.02em; color: var(--vp-c-text-1); }
h2 { font-size: clamp(23px, 3.2vw, 30px); font-weight: 700; }
h3 { font-size: 18px; font-weight: 700; }
p, dd, li { line-height: 1.7; }
ol, ul { list-style: none; margin: 0; padding: 0; }
dl, dd, figure { margin: 0; }
.intro, .work p, .phases p, .numbers dd, .around dd, .platforms p { color: var(--vp-c-text-2); }

.hero { padding-top: 44px; text-align: center; }
.eyebrow { font-size: 15px; font-weight: 600; color: var(--vp-c-brand-1); }
h1 { margin-top: 6px; font-size: clamp(24px, 3.4vw, 34px); font-weight: 700; }
.days { display: flex; justify-content: center; align-items: baseline; margin: 4px 0 0; line-height: 1; color: var(--vp-c-text-1); }
.days strong { font-size: clamp(148px, 24vw, 264px); font-weight: 800; letter-spacing: -0.06em; line-height: 0.95; font-variant-numeric: tabular-nums; }
.days span { margin-left: 0.25em; font-size: clamp(32px, 5vw, 60px); font-weight: 700; }
.lead { margin-top: 12px; font-size: clamp(18px, 2.4vw, 24px); font-weight: 600; line-height: 1.55; color: var(--vp-c-text-1); }
.ends { display: flex; justify-content: space-between; margin-top: 36px; padding-top: 16px; position: relative; border-top: 2px solid var(--code); text-align: left; }
.ends::before, .ends::after { content: ''; position: absolute; top: -7px; width: 12px; height: 12px; border-radius: 50%; background: var(--code); }
.ends::before { left: 0; } .ends::after { right: 0; }
.ends div:last-child { text-align: right; }
.ends dt { font-weight: 700; font-variant-numeric: tabular-nums; }
.ends dd { font-size: 14px; color: var(--vp-c-text-2); }

.numbers { display: grid; grid-template-columns: repeat(6, 1fr); gap: 44px 40px; margin-top: 36px; }
.numbers > div { grid-column: span 2; padding-top: 16px; border-top: 1px solid var(--vp-c-divider); }
.numbers .major { grid-column: span 3; border-top: 2px solid var(--code); }
.numbers dt { font-weight: 600; }
.numbers dd { font-size: 15px; }
.numbers .figure { margin: 2px 0 4px; font-size: clamp(38px, 5vw, 52px); font-weight: 800; line-height: 1.15; letter-spacing: -0.04em; color: var(--vp-c-text-1); }
.numbers .major .figure { margin-bottom: 14px; font-size: clamp(56px, 9.4vw, 104px); line-height: 1.05; }
.figure small { margin-left: 4px; font-size: 0.45em; font-weight: 700; letter-spacing: -0.02em; }

.intro { margin-top: 10px; }
.legend { display: flex; flex-wrap: wrap; gap: 4px 24px; font-size: 14px; color: var(--vp-c-text-2); }
.legend { margin-top: 20px; }
.legend li::before, .split span::before { content: ''; display: inline-block; width: 11px; height: 11px; margin-right: 8px; border-radius: 3px; background: var(--c); }
.legend b, .scale b { margin-left: 2px; color: var(--vp-c-text-1); }
.legend .code, .split .app { --c: var(--code); } .legend .records { --c: var(--records); } .split .cli { --c: var(--cli); }
.chart, .band { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); column-gap: clamp(2px, 0.7vw, 7px); }
.chart { height: 300px; margin-top: 12px; padding-top: 24px; border-bottom: 1px solid var(--vp-c-divider); }
.day { display: flex; flex-direction: column; justify-content: flex-end; min-width: 0; height: 100%; }
.day i { display: block; flex: none; }
.day .records { background: var(--records); border-radius: 3px 3px 0 0; }
.day .code { background: var(--code); }
.count { margin-bottom: 4px; font-size: 12px; line-height: 1.2; text-align: center; color: var(--vp-c-text-2); font-variant-numeric: tabular-nums; }
.dense .count { display: none; }
.band { margin-top: 10px; }
.band li { display: flex; flex-direction: column; align-items: flex-start; border-top: 3px solid var(--code); padding-top: 4px; font-size: 12px; line-height: 1.4; }
.band b { font-size: 15px; color: var(--vp-c-text-1); }
.band span { color: var(--vp-c-text-2); font-variant-numeric: tabular-nums; }
.chart-note { margin-top: 12px; font-size: 14px; color: var(--vp-c-text-2); }

.phases { margin-top: 28px; }
.phases li { display: grid; grid-template-columns: 56px 190px 1fr; gap: 0 24px; align-items: baseline; padding: 22px 0; border-top: 1px solid var(--vp-c-divider); }
.phases li:last-child { border-bottom: 1px solid var(--vp-c-divider); }
.no { font-size: 30px; font-weight: 800; line-height: 1; color: var(--vp-c-brand-1); }
.phases .when { font-weight: 600; color: var(--vp-c-text-1); font-variant-numeric: tabular-nums; }
.when span { display: block; font-size: 14px; font-weight: 400; color: var(--vp-c-text-2); }
.phases h3 { margin-bottom: 4px; }

.work { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 64px; align-items: center; margin-top: 44px; }
.work h3 { margin-bottom: 8px; font-size: 20px; }
.work a, .around a { font-weight: 600; color: var(--vp-c-brand-1); }
.work a:hover, .around a:hover { text-decoration: underline; }
.work p + p { margin-top: 10px; }
.scale { display: grid; gap: 16px; font-size: 15px; }
.scale li > p { margin: 0 0 6px; }
.scale div { display: flex; gap: 2px; }
.scale i { display: block; height: 28px; border-radius: 4px; }
.scale .base { background: var(--base); } .scale i.app, .scale .test { background: var(--code); } .scale i.cli { background: var(--cli); }
.scale .split { display: flex; flex-wrap: wrap; gap: 0 20px; margin: 6px 0 0; font-size: 14px; }
.routes { display: grid; gap: 18px; }
.routes ol { display: flex; flex-wrap: wrap; gap: 4px 0; font-size: 15px; font-weight: 600; }
.routes li:not(:last-child)::after { content: '→'; margin: 0 9px; font-weight: 400; color: var(--vp-c-brand-1); }
.aside { display: flex; flex-direction: column; }
.aside a { display: flex; align-items: center; min-height: 44px; }

.platforms { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px 32px; margin-top: 32px; }
.platforms h3 { font-size: clamp(24px, 3vw, 32px); font-weight: 800; }
.platforms .level { margin-top: 4px; font-weight: 600; }
.around { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px 40px; margin-top: 40px; padding-top: 24px; border-top: 1px solid var(--vp-c-divider); }
.around dt { font-weight: 700; }
.around dd { font-size: 15px; }
.end { margin-top: 64px; text-align: center; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: 18px; }
.actions a { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 22px; border-radius: 8px; font-weight: 600; }
.primary { background: var(--vp-c-brand-3); color: #fff; }
.primary:hover { background: #5836d6; }
.secondary { border: 1px solid var(--vp-c-divider); color: var(--vp-c-text-1); }
.secondary:hover { border-color: var(--vp-c-brand-2); }

.basis { margin-top: 88px; font-size: 14px; }
.basis :deep(h2) { margin: 0; font-size: 18px; }
.basis :deep(p), .basis :deep(li) { line-height: 1.7; color: var(--vp-c-text-2); }

@media (max-width: 860px) {
  section { padding-top: 72px; }
  .work { grid-template-columns: minmax(0, 1fr); gap: 18px; margin-top: 40px; }
  .platforms { grid-template-columns: repeat(2, 1fr); }
  .around { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .phases li { grid-template-columns: 40px 150px 1fr; gap: 0 16px; }
  .count { display: none; }
  .band li:first-child span { display: none; }
}
@media (max-width: 600px) {
  .journey { padding-inline: 16px; }
  .hero { padding-top: 24px; }
  section { padding-top: 52px; }
  .ends { margin-top: 28px; }
  .numbers { gap: 20px; margin-top: 20px; }
  .numbers > div { padding-top: 12px; }
  .numbers .major .figure { margin-bottom: 8px; }
  .numbers > div:not(.major) { display: grid; grid-template-columns: 1fr auto; column-gap: 16px; align-items: center; }
  .numbers > div:not(.major) .figure { grid-column: 2; grid-row: 1 / span 2; margin: 0; }
  .numbers > div, .numbers .major { grid-column: 1 / -1; }
  .chart { height: 220px; }
  .band { font-size: 11px; }
  .band span { display: none; }
  .phases li { grid-template-columns: 32px 1fr; }
  .phases { margin-top: 18px; }
  .phases li { padding: 15px 0; }
  .phases li > div { grid-column: 2; margin-top: 2px; }
  .phases h3 { margin-bottom: 2px; }
  .phases li p, .work p { line-height: 1.6; }
  .work { gap: 14px; margin-top: 30px; }
  .platforms { gap: 20px; margin-top: 20px; }
  .around { margin-top: 28px; }
  .end { margin-top: 40px; }
  .basis { margin-top: 56px; }
  .when span { display: inline; margin-left: 10px; }
  .no { font-size: 24px; }
  .actions a { flex: 1 1 40%; padding: 0 12px; }
}
</style>
