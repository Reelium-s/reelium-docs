<script setup>
// a real screen of the product, taken with made-up data; `dark` when a dark take exists too
import { withBase } from 'vitepress';
const props = defineProps({ name: String, alt: String, caption: String, dark: Boolean, phone: Boolean, w: Number, h: Number });
const src = (n) => withBase(`/screens/${n}.png`);
</script>

<template>
  <figure class="shot" :class="{ phone, both: dark }">
    <a class="light" :href="src(name)" target="_blank" rel="noopener"><img :src="src(name)" :alt="alt" loading="lazy" :width="props.w ?? (phone ? 780 : 2560)" :height="props.h ?? (phone ? 1688 : 1600)" /></a>
    <a v-if="dark" class="night" :href="src(`${name}-dark`)" target="_blank" rel="noopener"><img :src="src(`${name}-dark`)" :alt="alt" loading="lazy" :width="props.w ?? (phone ? 780 : 2560)" :height="props.h ?? (phone ? 1688 : 1600)" /></a>
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>
