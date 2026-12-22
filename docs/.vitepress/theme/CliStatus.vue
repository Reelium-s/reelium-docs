<script setup>
import { cli } from '../cli.mjs';
import { useLang } from './lang.mjs';
const { pick, to } = useLang();
</script>

<template>
  <div v-if="cli.published" class="custom-block tip">
    <p class="custom-block-title">{{ pick({ ko: '공개 프리뷰', en: 'Public preview' }) }} · {{ cli.version }}</p>
    <p><a :href="to('/download#cli')">{{ pick({ ko: '다운로드', en: 'Download it here' }) }}</a>{{ pick({ ko: '에서 받습니다. 정식 버전이 아닙니다.', en: '. This is not a final release.' }) }}</p>
  </div>
  <div v-else class="custom-block info">
    <p class="custom-block-title">{{ pick({ ko: '공개를 준비하고 있습니다', en: 'Not released yet' }) }}</p>
    <p>{{ pick({ ko: `아직 내려받을 수 없습니다. 이 문서는 공개할 ${cli.version}의 사용법을 미리 정리한 것입니다.`, en: `There is nothing to download yet. These pages describe the coming ${cli.version}.` }) }}</p>
  </div>
</template>
