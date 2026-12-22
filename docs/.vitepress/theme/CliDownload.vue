<script setup>
import { cli } from '../cli.mjs';
import { useCopy } from './copy.mjs';
import { useLang } from './lang.mjs';

const { en, pick, to } = useLang();
const t = pick({
  ko: {
    copyName: (f) => `${f} 파일 이름 복사`, copyHash: (f) => `${f} SHA-256 복사`, name: '파일 이름을', hash: 'SHA-256을', copy: '복사', copied: '복사됨', sums: '파일 이름과 SHA-256',
    kind: '선택 도구', preview: '공개 프리뷰', soon: '공개 준비 중', about: '백업 ZIP을 명령줄에서 조회하고 편집하는 별도 도구입니다. Reelium을 쓰는 데는 필요하지 않습니다.',
    links: ['CLI 소개', '사용자 가이드', 'AI 전달 가이드'], get: 'CLI 다운로드', backups: '다루는 백업',
    needs: ['데이터베이스 버전(DB Schema)', '백업 형식(Backup Format)', '두 조건을 모두 만족해야 합니다.', `Reelium ${cli.reelium}부터 ${cli.tested}까지의 백업이 여기에 해당합니다.`],
    compatibility: '버전과 호환성', install: '설치', unpack: '압축을 풀고 바로 실행합니다.', run: '설치와 실행', all: 'CLI 이 버전의 전체 파일', later: '파일, 용량, SHA-256은 공개할 때 여기에 표시합니다.'
  },
  en: {
    copyName: (f) => `Copy the file name ${f}`, copyHash: (f) => `Copy the SHA-256 of ${f}`, name: 'file name', hash: 'SHA-256', copy: 'Copy', copied: 'Copied', sums: 'File name and SHA-256',
    kind: 'Optional tool', preview: 'Public preview', soon: 'Not released yet', about: 'A separate command line tool that reads and edits backup ZIPs. You do not need it to use Reelium.',
    links: ['About the CLI', 'User guide', 'Working with an AI agent'], get: 'CLI download', backups: 'Backups',
    needs: ['Database version (DB schema)', 'backup format', 'Both have to match.', `Backups of Reelium ${cli.reelium} to ${cli.tested} do.`],
    compatibility: 'Versions and compatibility', install: 'Install', unpack: 'Unpack it and run it.', run: 'Install and run', all: 'All files of this CLI version', later: 'Files, sizes and SHA-256 values will be listed here at the release.'
  }
});
const { said, done, copy } = useCopy(en);
const size = (n) => `${(n / 1048576).toFixed(1)} MiB`;
</script>

<template>
  <section class="cli-download" aria-labelledby="cli">
    <div class="about">
      <p class="kind">{{ t.kind }}</p>
      <h2 id="cli">Reelium CLI</h2>
      <p class="version"><strong>{{ cli.version }}</strong><span>{{ cli.published ? t.preview : t.soon }}</span></p>
      <p>{{ t.about }}</p>
      <p class="links"><a v-for="(path, i) in ['/cli/', '/cli/guide', '/cli/ai']" :key="path" :href="to(path)">{{ t.links[i] }}</a></p>
    </div>

    <div class="get">
      <div class="files">
        <template v-for="f in cli.files" :key="f.name">
          <a v-if="cli.published" class="file" :href="cli.base + f.name"><strong>{{ f.os }} {{ f.arch }}<span class="visually-hidden"> {{ t.get }}</span></strong><small>ZIP · {{ size(f.bytes) }}</small></a>
          <p v-else class="file wait"><strong>{{ f.os }} {{ f.arch }}</strong><small>{{ t.soon }}</small></p>
        </template>
      </div>
      <dl>
        <div><dt>{{ t.backups }}</dt><dd>{{ t.needs[0] }} <strong>{{ cli.schemas }}</strong>, {{ t.needs[1] }} <strong>{{ cli.formats }}</strong>. {{ t.needs[2] }} {{ t.needs[3] }} <a :href="to('/cli/compatibility')">{{ t.compatibility }}</a></dd></div>
        <div><dt>{{ t.install }}</dt><dd>{{ t.unpack }} <a :href="to('/cli/guide#install')">{{ t.run }}</a></dd></div>
      </dl>
      <details v-if="cli.published">
        <summary><span class="visually-hidden">Reelium CLI </span>{{ t.sums }}</summary>
        <dl v-for="f in cli.files" :key="f.name" class="hashes">
          <dt>{{ f.os }} {{ f.arch }} · {{ size(f.bytes) }}</dt>
          <dd><code>{{ f.name }}</code><button type="button" :aria-label="t.copyName(f.name)" @click="copy(f.name, t.name, $event)">{{ done === f.name ? t.copied : t.copy }}</button></dd>
          <dd><code>{{ f.sha256 }}</code><button type="button" :aria-label="t.copyHash(f.name)" @click="copy(f.sha256, t.hash, $event)">{{ done === f.sha256 ? t.copied : t.copy }}</button></dd>
        </dl>
        <p class="links"><a :href="cli.base + cli.sums">{{ cli.sums }}</a><a :href="cli.page">{{ t.all }}</a></p>
      </details>
      <p v-else class="later">{{ t.later }}</p>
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
