<script setup>
import { ref } from 'vue';
import { withBase } from 'vitepress';
import { release } from '../release.mjs';

const old = release.previous;
const size = (n) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KiB` : `${(n / 1048576).toFixed(1)} MiB`);
const format = (name) => (name.endsWith('.tar.gz') ? 'TAR.GZ' : name.split('.').pop().toUpperCase());

const said = ref('');
const done = ref('');
let timer;
async function copy(text, what, event) {
  const shown = event.currentTarget.parentElement.querySelector('code');
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(text);
    done.value = text;
    said.value = `${what} 복사했습니다`;
  } catch {
    // the browser refused: leave the text selected so that it can be copied by hand
    getSelection().selectAllChildren(shown);
    done.value = '';
    said.value = '복사하지 못해 글자를 선택해 두었습니다. 직접 복사하세요';
  }
  timer = setTimeout(() => { done.value = ''; said.value = ''; }, 4000);
}
</script>

<template>
  <div class="downloads">
    <p class="version">
      <strong>{{ release.version }}</strong><span>{{ release.published ? '공개 프리뷰' : '게시 전' }}</span>
    </p>
    <div class="lead"><slot /></div>

    <div v-if="!release.published" class="custom-block info">
      <p class="custom-block-title">{{ release.version }} 파일은 아직 게시하지 않았습니다</p>
      <p>아래는 준비 중인 파일입니다. 지금 받을 수 있는 것은 Windows용 {{ old.version }}입니다.</p>
      <p><a class="download-btn" :href="old.url"><strong>Windows 다운로드</strong>&nbsp;({{ old.version }}, {{ size(old.bytes) }})</a></p>
      <p>SHA-256 <code>{{ old.sha256 }}</code> · <a :href="old.page">릴리스 페이지</a></p>
    </div>

    <ul class="cards">
      <li v-for="p in release.platforms" :key="p.id" class="card">
        <div class="head">
          <!-- drawn for this page: no platform's logo is used -->
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <g v-if="p.id === 'windows'"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M6 6.5h.01M9 6.5h.01" /></g>
            <g v-else-if="p.id === 'macos'"><rect x="5" y="5" width="14" height="10" rx="1.5" /><path d="M2.5 19h19M10 19l.5-1h3l.5 1" /></g>
            <g v-else-if="p.id === 'linux'"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m7 9 3 3-3 3M12.5 15H17" /></g>
            <g v-else><path d="M12 3 4 7v10l8 4 8-4V7zM4 7l8 4 8-4M12 11v10" /></g>
          </svg>
          <div>
            <h2 :id="p.id">{{ p.title }}</h2>
            <p><span class="level" :class="{ main: p.level === '기본 지원' }">{{ p.level }}</span><template v-if="p.needs"> · {{ p.needs }}</template></p>
          </div>
        </div>

        <div class="buttons">
          <template v-for="f in p.files" :key="f.name">
            <a v-if="release.published" class="download-btn" :href="release.base + f.name">
              <strong><span class="visually-hidden">{{ p.title }} </span>{{ f.arch }} 다운로드</strong><small>{{ format(f.name) }} · {{ size(f.bytes) }}</small>
            </a>
            <p v-else class="wait"><strong>{{ f.arch }}</strong><small>게시 전 · {{ size(f.bytes) }}</small></p>
          </template>
        </div>

        <div v-if="p.settings" class="settings">
          <p>함께 받을 설정 파일</p>
          <template v-for="f in p.settings" :key="f.name">
            <span><a v-if="release.published" :href="release.base + f.name">{{ f.name }}</a><template v-else>{{ f.name }}</template><small>{{ size(f.bytes) }}</small></span>
          </template>
        </div>

        <p class="guide"><a :href="withBase(p.guide)">{{ p.title }} 설치 방법</a></p>

        <details>
          <summary><span class="visually-hidden">{{ p.title }} </span>파일 이름과 SHA-256</summary>
          <dl v-for="f in [...p.files, ...(p.settings ?? [])]" :key="f.name">
            <dt>{{ f.arch ?? '설정 파일' }} · {{ size(f.bytes) }}</dt>
            <dd><code>{{ f.name }}</code><button type="button" :aria-label="`${f.name} 파일 이름 복사`" @click="copy(f.name, '파일 이름을', $event)">{{ done === f.name ? '복사됨' : '복사' }}</button></dd>
            <dd><code>{{ f.sha256 }}</code><button type="button" :aria-label="`${f.name} SHA-256 복사`" @click="copy(f.sha256, 'SHA-256을', $event)">{{ done === f.sha256 ? '복사됨' : '복사' }}</button></dd>
          </dl>
        </details>
      </li>
    </ul>

    <p class="more">
      <template v-if="release.published"><a :href="release.base + release.sums">{{ release.sums }}</a><a :href="release.page">이 버전의 전체 파일</a></template>
      <a :href="release.all">이전 버전</a>
    </p>
    <p class="said" role="status">{{ said }}</p>
  </div>
</template>

<style scoped>
.version { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 12px 0 0; font-size: 18px; }
.version span { font-size: 14px; font-weight: 600; color: var(--vp-c-brand-1); }
.lead { max-width: 720px; color: var(--vp-c-text-2); }
.lead :deep(p) { margin: 8px 0 0; }
.vp-doc .cards { list-style: none; padding: 0; margin: 28px 0 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.vp-doc .card { margin: 0; padding: 24px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg); }
.dark .vp-doc .card, .dark .card { background: var(--vp-c-bg-soft); }
.head { display: flex; align-items: center; gap: 14px; }
.head svg { flex: none; width: 40px; height: 40px; fill: none; stroke: var(--vp-c-brand-1); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.vp-doc .head h2 { margin: 0; padding: 0; border: 0; font-size: 20px; line-height: 1.3; }
.head p { margin: 2px 0 0; font-size: 14px; line-height: 1.5; color: var(--vp-c-text-2); }
.level { font-weight: 600; }
.level.main { color: var(--vp-c-brand-1); }
.buttons { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 10px; margin-top: 18px; }
.vp-doc .buttons .download-btn, .wait { display: flex; flex-direction: column; justify-content: center; gap: 2px; margin: 0; min-height: 60px; padding: 8px 12px; border-radius: 8px; text-align: center; line-height: 1.35; }
.wait { border: 1px dashed var(--vp-c-divider); color: var(--vp-c-text-2); }
.buttons small { font-size: 13px; }
.settings { display: flex; flex-wrap: wrap; align-items: center; gap: 0 18px; margin-top: 12px; font-size: 14px; }
.settings p { flex-basis: 100%; margin: 0; line-height: 1.5; color: var(--vp-c-text-2); }
.settings span, .settings a { display: inline-flex; align-items: center; min-height: 44px; }
.settings small { margin-left: 6px; font-size: 13px; color: var(--vp-c-text-2); }
.guide { margin: 8px 0 0; font-size: 14px; }
.guide a { display: inline-flex; align-items: center; min-height: 44px; }
.vp-doc details { margin: 4px 0 0; border-top: 1px solid var(--vp-c-divider); }
.vp-doc summary { margin: 0; padding: 12px 0 0; min-height: 44px; font-size: 14px; font-weight: 500; line-height: 32px; cursor: pointer; }
.vp-doc dl { margin: 12px 0 0; font-size: 13px; }
dt { font-weight: 600; }
dd { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 0; }
dd code { min-width: 0; overflow-wrap: anywhere; line-height: 1.5; }
dd button { flex: none; min-width: 64px; min-height: 44px; border: 1px solid var(--vp-c-divider); border-radius: 8px; font-weight: 600; color: var(--vp-c-text-1); }
dd + dd { margin-top: 6px; }
dd button:hover { border-color: var(--vp-c-brand-2); }
.more { display: flex; flex-wrap: wrap; gap: 0 24px; margin: 12px 0 0; font-size: 14px; }
.more a { display: inline-flex; align-items: center; min-height: 44px; }
.said { position: fixed; z-index: 20; left: 50%; bottom: 24px; transform: translateX(-50%); width: max-content; max-width: calc(100vw - 32px); margin: 0; padding: 10px 18px; border-radius: 8px; background: var(--vp-c-text-1); color: var(--vp-c-bg); font-size: 14px; line-height: 1.5; }
.said:empty { visibility: hidden; padding: 0; }
@media (max-width: 767px) {
  .vp-doc .cards { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .vp-doc .card { padding: 20px 16px; }
}
</style>
