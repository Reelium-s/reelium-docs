<script setup>
// a real screen of the product, taken with made-up data. A click enlarges it; Esc or 닫기 closes.
// `dark` when a dark take exists too, `narrow` names the phone take shown on a phone instead.
import { ref } from 'vue';
import { withBase } from 'vitepress';
const props = defineProps({ name: String, alt: String, caption: String, dark: Boolean, phone: Boolean, narrow: String, w: Number, h: Number });
const src = (n) => withBase(`/screens/${n}.png`);
const dialog = ref(null);
const big = ref(null);

function enlarge(event) {
  // a modified click keeps the usual "open in a new tab"
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  const img = event.currentTarget.querySelector('img');
  big.value = { src: img.currentSrc || img.src, upright: img.naturalHeight > img.naturalWidth };
  dialog.value.showModal();
}
</script>

<template>
  <figure class="shot" :class="{ phone, both: dark, hasNarrow: narrow }">
    <a v-for="take in dark ? ['', '-dark'] : ['']" :key="take" :class="take ? 'night' : 'light'" :href="src(name + take)" :aria-label="`${alt} — 크게 보기`" @click="enlarge">
      <picture>
        <source v-if="narrow" media="(max-width: 640px)" :srcset="src(narrow + take)" />
        <img :src="src(name + take)" :alt="alt" loading="lazy" :width="props.w ?? (phone ? 780 : 2560)" :height="props.h ?? (phone ? 1688 : 1600)" />
      </picture>
    </a>
    <figcaption v-if="caption">{{ caption }}</figcaption>
    <dialog ref="dialog" class="zoom" :aria-label="alt" @click.self="dialog.close()" @close="big = null">
      <form method="dialog"><button autofocus>닫기 (Esc)</button></form>
      <div v-if="big" class="zoom-pan" tabindex="0"><img :src="big.src" :alt="alt" :class="{ upright: big.upright }" /></div>
    </dialog>
  </figure>
</template>
