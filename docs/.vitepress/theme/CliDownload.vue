<script setup>
import { withBase } from 'vitepress';
import { cli } from '../cli.mjs';
import { useCopy } from './copy.mjs';

const { said, done, copy } = useCopy();
const size = (n) => `${(n / 1048576).toFixed(1)} MiB`;
</script>

<template>
  <section class="cli-download" aria-labelledby="cli">
    <div class="about">
      <p class="kind">선택 도구</p>
      <h2 id="cli">Reelium CLI</h2>
      <p class="version"><strong>{{ cli.version }}</strong><span>{{ cli.published ? '공개 프리뷰' : '공개 준비 중' }}</span></p>
      <p>백업 ZIP을 명령줄에서 조회하고 편집하는 별도 도구입니다. Reelium을 쓰는 데는 필요하지 않습니다.</p>
      <p class="links"><a :href="withBase('/cli/')">CLI 소개</a><a :href="withBase('/cli/guide')">사용자 가이드</a><a :href="withBase('/cli/ai')">AI 전달 가이드</a></p>
    </div>

    <div class="get">
      <div class="files">
        <template v-for="f in cli.files" :key="f.name">
          <a v-if="cli.published" class="file" :href="cli.base + f.name"><strong>{{ f.os }} {{ f.arch }}<span class="visually-hidden"> CLI 다운로드</span></strong><small>ZIP · {{ size(f.bytes) }}</small></a>
          <p v-else class="file wait"><strong>{{ f.os }} {{ f.arch }}</strong><small>공개 준비 중</small></p>
        </template>
      </div>
      <dl>
        <div><dt>다루는 백업</dt><dd>데이터베이스 버전(DB Schema) <strong>{{ cli.schemas }}</strong>, 백업 형식(Backup Format) <strong>{{ cli.formats }}</strong>. 두 조건을 모두 만족해야 합니다. Reelium {{ cli.reelium }}부터 {{ cli.tested }}까지의 백업이 여기에 해당합니다. <a :href="withBase('/cli/compatibility')">버전과 호환성</a></dd></div>
        <div><dt>설치</dt><dd>압축을 풀고 바로 실행합니다. <a :href="withBase('/cli/guide#install')">설치와 실행</a></dd></div>
      </dl>
      <details v-if="cli.published">
        <summary><span class="visually-hidden">Reelium CLI </span>파일 이름과 SHA-256</summary>
        <dl v-for="f in cli.files" :key="f.name" class="hashes">
          <dt>{{ f.os }} {{ f.arch }} · {{ size(f.bytes) }}</dt>
          <dd><code>{{ f.name }}</code><button type="button" :aria-label="`${f.name} 파일 이름 복사`" @click="copy(f.name, '파일 이름을', $event)">{{ done === f.name ? '복사됨' : '복사' }}</button></dd>
          <dd><code>{{ f.sha256 }}</code><button type="button" :aria-label="`${f.name} SHA-256 복사`" @click="copy(f.sha256, 'SHA-256을', $event)">{{ done === f.sha256 ? '복사됨' : '복사' }}</button></dd>
        </dl>
        <p class="links"><a :href="cli.base + cli.sums">{{ cli.sums }}</a><a :href="cli.page">CLI 이 버전의 전체 파일</a></p>
      </details>
      <p v-else class="later">파일, 용량, SHA-256은 공개할 때 여기에 표시합니다.</p>
    </div>
    <p class="said" role="status">{{ said }}</p>
  </section>
</template>

<style scoped>
.cli-download { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 28px 48px; margin-top: 44px; padding-top: 32px; border-top: 1px solid var(--vp-c-divider); }
.kind { margin: 0; font-size: 14px; font-weight: 600; color: var(--vp-c-text-2); }
.vp-doc .about h2 { margin: 2px 0 0; padding: 0; border: 0; font-size: 24px; line-height: 1.3; }
.about p { margin: 10px 0 0; color: var(--vp-c-text-2); }
.about .kind { margin: 0; }
.about .version { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 6px; color: var(--vp-c-text-1); }
.version span { font-size: 14px; font-weight: 600; color: var(--vp-c-brand-1); }
.links { display: flex; flex-wrap: wrap; gap: 0 20px; font-size: 14px; }
.links a { display: inline-flex; align-items: center; min-height: 44px; }
.files { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.vp-doc .file { display: flex; flex-direction: column; justify-content: center; gap: 2px; margin: 0; min-height: 60px; padding: 8px 12px; border: 1px solid var(--vp-c-brand-2); border-radius: 8px; text-align: center; line-height: 1.35; text-decoration: none; }
.vp-doc a.file:hover { background: var(--vp-c-brand-soft); }
.vp-doc .wait { border: 1px dashed var(--vp-c-divider); color: var(--vp-c-text-2); }
.file small { font-size: 13px; }
.vp-doc dl { margin: 18px 0 0; font-size: 14px; }
dl div { display: grid; grid-template-columns: 90px minmax(0, 1fr); gap: 8px; }
dl div + div { margin-top: 8px; }
dt { font-weight: 600; line-height: 1.6; }
dd { margin: 0; line-height: 1.6; color: var(--vp-c-text-2); }
.later { margin: 14px 0 0; font-size: 14px; color: var(--vp-c-text-2); }
.vp-doc details { margin: 12px 0 0; border-top: 1px solid var(--vp-c-divider); }
.vp-doc summary { margin: 0; padding: 12px 0 0; min-height: 44px; font-size: 14px; font-weight: 500; line-height: 32px; cursor: pointer; }
.hashes dd { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.hashes dd + dd { margin-top: 6px; }
.hashes code { min-width: 0; overflow-wrap: anywhere; line-height: 1.5; }
.hashes button { flex: none; min-width: 64px; min-height: 44px; border: 1px solid var(--vp-c-divider); border-radius: 8px; font-weight: 600; color: var(--vp-c-text-1); }
.hashes button:hover { border-color: var(--vp-c-brand-2); }
.said { position: fixed; z-index: 20; left: 50%; bottom: 24px; transform: translateX(-50%); width: max-content; max-width: calc(100vw - 32px); margin: 0; padding: 10px 18px; border-radius: 8px; background: var(--vp-c-text-1); color: var(--vp-c-bg); font-size: 14px; line-height: 1.5; }
.said:empty { visibility: hidden; padding: 0; }
@media (max-width: 767px) {
  .cli-download { grid-template-columns: minmax(0, 1fr); }
}
</style>
