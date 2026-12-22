<script setup>
import { computed } from 'vue';
import { useLang } from './lang.mjs';

const { pick } = useLang();

// A real run of the program. `output` is what it printed; `only` names the JSON fields whose lines
// are shown, and a line ends in "…" where the ones after it are left out.
const props = defineProps({ command: String, output: String, only: Array });
const shown = computed(() => {
  const all = props.output.split('\n');
  const kept = all.map((line, i) => i).filter((i) => props.only.some((name) => all[i].includes(`"${name}":`)));
  const indent = Math.min(...kept.map((i) => all[i].search(/\S/)));
  return kept.map((i, n) => all[i].slice(indent) + (kept[n + 1] === i + 1 ? '' : ' …')).join('\n');
});
</script>

<template>
  <div class="terminal" role="group" :aria-label="pick({ ko: '실제 실행 결과에서 발췌', en: 'Taken from a real run' })">
    <p class="bar" aria-hidden="true"><i /><i /><i /></p>
    <pre tabindex="0"><code><b>&gt; {{ command }}</b>{{ shown }}</code></pre>
  </div>
</template>

<style scoped>
/* dark in both themes, as a terminal is */
.terminal { min-width: 0; border: 1px solid #2a3040; border-radius: 10px; background: #10131a; color: #cfd5e3; overflow: hidden; }
.bar { display: flex; gap: 6px; margin: 0; padding: 12px 16px 0; }
.bar i { width: 10px; height: 10px; border-radius: 50%; background: #3a4154; }
pre { margin: 0; padding: 12px 16px 18px; overflow-x: auto; }
code { font-family: var(--vp-font-family-mono); font-size: 13px; line-height: 1.6; }
b { display: block; font-weight: 600; color: #b0a0ff; white-space: pre-wrap; overflow-wrap: anywhere; }
</style>
