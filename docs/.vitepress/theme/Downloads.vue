<script setup>
import { release } from '../release.mjs';
const size = (n) => `${(n / 1048576).toFixed(1)} MiB`;
const old = release.previous;
</script>

<template>
  <div v-if="!release.published" class="custom-block info">
    <p class="custom-block-title">{{ release.version }} 파일은 아직 게시하지 않았습니다</p>
    <p>아래 표는 준비 중인 파일입니다. 지금 받을 수 있는 것은 Windows용 {{ old.version }}입니다.</p>
    <p><a class="download-btn" :href="old.url"><strong>Windows 다운로드</strong>&nbsp;({{ old.version }}, {{ size(old.bytes) }})</a></p>
    <p>SHA-256 <code>{{ old.sha256 }}</code> · <a :href="old.page">릴리스 페이지</a></p>
  </div>
  <ul class="files">
    <li v-for="f in release.files" :key="f.name">
      <div class="head">
        <strong>{{ f.os }}</strong><span class="level" :class="{ main: f.level === '기본 지원' }">{{ f.level }}</span>
        <a v-if="release.published" class="download-btn" :href="release.base + f.name" :aria-label="`${f.os} 파일 받기`">받기</a>
        <span v-else class="wait">게시 전</span>
      </div>
      <p><code>{{ f.name }}</code> · {{ size(f.bytes) }}</p>
      <p class="sha">SHA-256 <code>{{ f.sha256 }}</code></p>
    </li>
  </ul>
  <p v-if="release.published">Docker는 <template v-for="(n, i) in release.extras.slice(0, 2)" :key="n"><template v-if="i">, </template><a :href="release.base + n">{{ n }}</a></template>도 함께 받습니다. 해시 목록은 <a :href="release.base + release.extras[2]">{{ release.extras[2] }}</a>, 전체 파일은 <a :href="release.page">GitHub 릴리스 페이지</a>에 있습니다.</p>
</template>

<style scoped>
.vp-doc .files { list-style: none; padding: 0; margin: 20px 0; }
.files li { margin: 0; padding: 14px 0; border-top: 1px solid var(--vp-c-divider); }
.files li:last-child { border-bottom: 1px solid var(--vp-c-divider); }
.files p { margin: 4px 0 0; line-height: 1.6; font-size: 14px; }
.head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 44px; }
.level { padding: 1px 9px; border: 1px solid var(--vp-c-divider); border-radius: 999px; font-size: 12px; color: var(--vp-c-text-2); }
.level.main { border-color: transparent; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-weight: 600; }
.head .download-btn, .wait { margin-left: auto; }
.wait { font-size: 14px; color: var(--vp-c-text-2); }
code { overflow-wrap: anywhere; }
</style>
