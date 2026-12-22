<script setup>
import { withBase } from 'vitepress';
import { cli } from '../cli.mjs';
</script>

<template>
  <div v-if="cli.published" class="custom-block tip">
    <p class="custom-block-title">공개 프리뷰 · {{ cli.version }}</p>
    <p><a :href="withBase('/download#cli')">다운로드</a>에서 받습니다. 정식 버전이 아닙니다.</p>
  </div>
  <div v-else class="custom-block info">
    <p class="custom-block-title">공개를 준비하고 있습니다</p>
    <p>아직 내려받을 수 없습니다. 이 문서는 공개할 {{ cli.version }}의 사용법을 미리 정리한 것입니다.</p>
  </div>
</template>
