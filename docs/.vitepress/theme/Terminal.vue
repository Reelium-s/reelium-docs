<script setup>
// A real run of the program: `command` and `output` are kept as they were.
defineProps({ command: String, output: String });
</script>

<template>
  <div class="terminal" role="group" aria-label="실제 실행 결과">
    <p class="bar" aria-hidden="true"><i /><i /><i /></p>
    <pre tabindex="0"><code><b>&gt; {{ command }}</b>{{ output }}</code></pre>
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
