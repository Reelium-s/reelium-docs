<script setup>
import { release } from '../release.mjs';
import { cli } from '../cli.mjs';
import demo from '../cli-demo.json';
import Terminal from './Terminal.vue';
import { useLang, LEVEL } from './lang.mjs';
import { ko, en } from './landing-text.mjs';
const { pick, to } = useLang();
const t = pick({ ko, en });
</script>

<template>
  <div class="landing">
    <section class="hero">
      <p class="status">{{ t.preview }} · {{ release.version }} · Windows, macOS, Linux, Docker</p>
      <h1><span v-for="line in t.title" :key="line">{{ line }}</span></h1>
      <p class="sub">{{ t.sub }}</p>
      <p class="lead">{{ t.lead }}</p>
      <p class="actions">
        <a class="primary" :href="to('/download')">{{ t.download }}</a>
        <a class="secondary" :href="to('/start/')">{{ t.begin }}</a>
      </p>
      <Shot name="works" narrow="m-works" dark :alt="t.shot" :caption="t.caption" />
      <p class="what">{{ t.what }}</p>
    </section>

    <section aria-labelledby="flow">
      <h2 id="flow">{{ t.flow }}</h2>
      <ol class="steps">
        <li v-for="[name, text] in t.steps" :key="name"><h3>{{ name }}</h3><p>{{ text }}</p></li>
      </ol>
      <p class="more"><a :href="to('/start/')">{{ t.order }}</a></p>
      <Shot name="crop-detail" dark :w="1160" :h="1340" class="showcase" :alt="t.detail" />
    </section>

    <section aria-labelledby="can">
      <h2 id="can">{{ t.can }}</h2>
      <ul class="features">
        <li v-for="[name, link, text] in t.features" :key="name">
          <h3><a :href="to(link)">{{ name }}</a></h3>
          <p>{{ text }}</p>
        </li>
      </ul>
    </section>

    <section aria-labelledby="trust">
      <h2 id="trust">{{ t.trust }}</h2>
      <dl class="trust">
        <div v-for="[name, text] in t.promises" :key="name"><dt>{{ name }}</dt><dd>{{ text }}</dd></div>
      </dl>
      <p class="more"><a :href="to('/data/')">{{ t.data }}</a></p>
    </section>

    <section aria-labelledby="where">
      <h2 id="where">{{ t.where }}</h2>
      <ul class="features four">
        <li v-for="p in release.platforms" :key="p.id">
          <h3><a :href="to(p.guide)">{{ p.title }}</a></h3>
          <p class="level">{{ pick(LEVEL[p.level]) }}</p>
          <p>{{ t.platforms[p.id] }}</p>
        </li>
      </ul>
      <p class="more"><a :href="to('/support/limits')">{{ t.checked }}</a></p>
      <div class="pair">
        <div v-for="[name, text, link, more] in t.pair" :key="name">
          <h3>{{ name }}</h3>
          <p>{{ text }} <a :href="to(link)">{{ more }}</a></p>
        </div>
      </div>
    </section>

    <section aria-labelledby="needs">
      <h2 id="needs">{{ t.needs }}</h2>
      <table class="now needs">
        <thead><tr><th v-for="name in t.needsHead" :key="name" scope="col">{{ name }}</th></tr></thead>
        <tbody>
          <tr v-for="[name, least, better] in t.needsRows" :key="name"><th scope="row">{{ name }}</th><td>{{ least }}</td><td>{{ better }}</td></tr>
        </tbody>
      </table>
      <p class="note">{{ t.needsNote }} <a :href="to('/support/limits#requirements')">{{ t.details }}</a></p>
    </section>

    <section class="cli" aria-labelledby="cli">
      <h2 id="cli">{{ t.cli.title }}</h2>
      <p class="intro"><strong>Reelium CLI</strong>{{ t.cli.intro }} <span>{{ cli.published ? t.preview : t.cli.soon }} · {{ cli.version }}</span></p>
      <div class="cli-main">
        <figure>
          <Terminal :command="demo.command" :output="demo.output" :only="['dry_run', 'applied', 'counts', 'requested', 'add', 'rejected']" />
          <figcaption>{{ t.cli.caption }}</figcaption>
        </figure>
        <dl class="points">
          <div v-for="[name, text] in t.cli.points" :key="name"><dt>{{ name }}</dt><dd>{{ text }}</dd></div>
        </dl>
      </div>
      <div class="agent">
        <h3>{{ t.cli.agent }}</h3>
        <p>{{ t.cli.agentText }}</p>
        <blockquote>{{ t.cli.quote }}</blockquote>
        <dl>
          <div v-for="[name, text] in t.cli.roles" :key="name"><dt>{{ name }}</dt><dd>{{ text }}</dd></div>
        </dl>
        <p class="go"><a :href="to('/cli/ai')">{{ t.cli.prompt }}</a></p>
      </div>
      <ol class="flow">
        <li v-for="[name, text] in t.cli.flow" :key="name"><h3>{{ name }}</h3><p>{{ text }}</p></li>
      </ol>
      <p class="note">{{ t.cli.note }}</p>
      <p class="more"><template v-for="([link, name], i) in t.cli.links" :key="link"><template v-if="i"> · </template><a :href="to(link)">{{ name }}</a></template></p>
    </section>

    <section aria-labelledby="now">
      <h2 id="now">{{ t.now }}</h2>
      <table class="now">
        <tbody>
          <tr><th>{{ t.version[0] }}</th><td>{{ release.version }} {{ t.version[1] }}</td></tr>
          <tr v-for="[name, text] in t.state" :key="name"><th>{{ name }}</th><td>{{ text }}</td></tr>
        </tbody>
      </table>
      <p class="more"><template v-for="([link, name], i) in t.links" :key="link"><template v-if="i"> · </template><a :href="to(link)">{{ name }}</a></template></p>
    </section>
  </div>
</template>

<style scoped>
.landing { max-width: 1040px; margin: 0 auto; padding: 0 24px 72px; }
section { padding-top: 80px; }
h1, h2, h3 { line-height: 1.3; letter-spacing: -0.02em; color: var(--vp-c-text-1); }
h1 { font-size: clamp(30px, 6vw, 54px); font-weight: 800; }
h1 span { display: block; }
h2 { font-size: clamp(23px, 3.2vw, 30px); font-weight: 700; text-align: center; margin-bottom: 32px; }
h3 { font-size: 17px; font-weight: 700; margin-bottom: 6px; }
p, dd, td, th { line-height: 1.7; }
.hero { text-align: center; padding-top: 56px; }
.status { font-size: 14px; color: var(--vp-c-brand-1); font-weight: 600; margin-bottom: 14px; }
.lead { max-width: 560px; margin: 18px auto 0; font-size: 17px; color: var(--vp-c-text-2); }
.actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: 24px; }
.actions a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 22px; border-radius: 8px; font-weight: 600; }
.primary { background: var(--vp-c-brand-3); color: #fff; }
.primary:hover { background: #5836d6; }
.secondary { border: 1px solid var(--vp-c-divider); color: var(--vp-c-text-1); }
.secondary:hover { border-color: var(--vp-c-brand-2); }
.hero :deep(.shot) { margin-top: 40px; }
.hero :deep(img) { box-shadow: 0 24px 60px -30px rgba(52, 40, 140, 0.45); }
.steps, .features { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px 32px; }
.steps { counter-reset: step; }
.steps li, .features li { border-top: 2px solid var(--vp-c-brand-soft); padding-top: 14px; }
.steps li { counter-increment: step; }
.steps h3::before { content: counter(step) '. '; color: var(--vp-c-brand-1); }
.steps p, .features p, .trust dd { color: var(--vp-c-text-2); margin: 0; }
.features a:hover, .more a { color: var(--vp-c-brand-1); }
.features h3 a::after { content: ' →'; color: var(--vp-c-brand-1); }
.what { max-width: 640px; margin: 28px auto 0; padding: 12px 18px; border-radius: 10px; background: var(--vp-c-bg-soft); font-size: 15px; color: var(--vp-c-text-2); }
.sub { margin-top: 14px; font-size: clamp(18px, 2.6vw, 22px); font-weight: 600; line-height: 1.45; color: var(--vp-c-text-1); }
.more { text-align: center; margin-top: 20px; font-weight: 600; }
.four { grid-template-columns: repeat(4, 1fr); }
.features .level { font-size: 13px; font-weight: 600; color: var(--vp-c-text-2); margin-bottom: 4px; }
.pair { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px 48px; margin-top: 44px; }
.pair h3 { font-size: 20px; }
.pair p { color: var(--vp-c-text-2); margin: 0; }
.pair a { color: var(--vp-c-brand-1); font-weight: 600; }
.showcase { max-width: 580px; margin: 32px auto 0; }
.trust { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px 48px; }
.trust dt { font-weight: 700; margin-bottom: 4px; }
.now { width: 100%; max-width: 720px; margin: 0 auto; border-collapse: collapse; }
.now th, .now td { text-align: left; vertical-align: top; padding: 10px 12px; border-bottom: 1px solid var(--vp-c-divider); }
.now th { width: 130px; white-space: nowrap; }
.needs thead th { font-size: 14px; color: var(--vp-c-text-2); }
.note { max-width: 720px; margin: 16px auto 0; font-size: 14px; color: var(--vp-c-text-2); }
.note a { color: var(--vp-c-brand-1); font-weight: 600; }
.cli .intro { max-width: 640px; margin: -16px auto 32px; text-align: center; color: var(--vp-c-text-2); }
.intro strong { color: var(--vp-c-text-1); }
.intro span { display: block; margin-top: 6px; font-size: 14px; font-weight: 600; color: var(--vp-c-brand-1); }
.cli-main { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 28px 44px; align-items: center; }
.cli figure { margin: 0; min-width: 0; }
.cli figcaption { margin-top: 8px; font-size: 13px; line-height: 1.5; color: var(--vp-c-text-2); }
.points div + div { margin-top: 16px; }
.points dt { font-weight: 700; }
.points dd { margin: 2px 0 0; color: var(--vp-c-text-2); }
.flow { list-style: none; counter-reset: flow; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 24px; margin: 44px 0 0; padding: 0; }
.flow li { position: relative; counter-increment: flow; border-top: 2px solid var(--vp-c-brand-soft); padding-top: 14px; }
.flow li:not(:last-child)::after { content: '→'; position: absolute; top: -13px; right: -19px; line-height: 24px; color: var(--vp-c-brand-1); }
.flow h3 { font-size: 16px; }
.flow h3::before { content: counter(flow) '. '; color: var(--vp-c-brand-1); }
.flow p { margin: 0; font-size: 15px; color: var(--vp-c-text-2); }
.cli .note { text-align: center; }
.agent { margin-top: 44px; padding: 28px 32px; border-radius: 12px; background: var(--vp-c-bg-soft); }
.agent h3 { font-size: 20px; }
.agent p { margin: 0; color: var(--vp-c-text-2); }
.agent blockquote { margin: 18px 0 22px; padding: 4px 0 4px 18px; border-left: 3px solid var(--vp-c-brand-1); font-size: 17px; line-height: 1.7; }
.agent dl { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; }
.agent dt { font-weight: 700; color: var(--vp-c-brand-1); }
.agent dd { margin: 2px 0 0; font-size: 15px; color: var(--vp-c-text-2); }
.agent .go { margin-top: 12px; }
.agent .go a { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; color: var(--vp-c-brand-1); }
@media (max-width: 860px) {
  section { padding-top: 52px; }
  h2 { margin-bottom: 24px; }
  .steps, .features, .trust, .pair, .cli-main, .agent dl { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .flow { grid-template-columns: minmax(0, 1fr); gap: 18px; margin-top: 32px; }
  .flow li:not(:last-child)::after { content: none; }
  .agent { padding: 22px 20px; margin-top: 32px; }
}
@media (max-width: 480px) {
  .landing { padding-inline: 16px; }
  .actions a { flex: 1 1 40%; justify-content: center; padding: 0 12px; }
  .now th { width: auto; padding-inline: 4px; white-space: normal; }
  .now td { padding-inline: 8px; }
  .needs thead th + th { padding-inline: 8px; }
}
</style>
