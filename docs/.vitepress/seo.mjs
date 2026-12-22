// What search engines and link previews read, for every page and both languages.
// `indexing` is the one switch: while it is false every page says noindex and there is no sitemap.
// Turning it on needs its own approval (AGENTS.md). DOCS_INDEXING=1 builds that state to look at it.
export const indexing = false || process.env.DOCS_INDEXING === '1';
// the code of Google Search Console's "HTML tag" method: public by design, empty until there is one
const googleVerification = '';

export const site = 'https://reelium-s.github.io/reelium-docs/';
const KOREAN_ONLY = ['journey.md']; // no English text: its English page only says so

const inEnglish = (page) => page.startsWith('en/');
const original = (page) => page.replace(/^en\//, '');
const address = (page) => site + page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html');
const pointer = (page) => inEnglish(page) && KOREAN_ONLY.includes(original(page));

export function headOf({ page, title, description }) {
  const meta = (key, name, content) => ['meta', { [key]: name, content }];
  if (page === '404.md') return [meta('name', 'robots', 'noindex')];
  const head = [];
  if (!indexing || pointer(page)) head.push(meta('name', 'robots', 'noindex'));
  if (googleVerification && original(page) === 'index.md') head.push(meta('name', 'google-site-verification', googleVerification));
  head.push(['link', { rel: 'canonical', href: address(page) }]);
  const ko = original(page);
  if (!KOREAN_ONLY.includes(ko)) {
    for (const [lang, to] of [['ko', ko], ['en', `en/${ko}`], ['x-default', `en/${ko}`]]) head.push(['link', { rel: 'alternate', hreflang: lang, href: address(to) }]);
  }
  const en = inEnglish(page);
  head.push(
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'Reelium'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', address(page)),
    meta('property', 'og:locale', en ? 'en_US' : 'ko_KR'),
    meta('property', 'og:image', `${site}brand/social-${en ? 'en' : 'ko'}.png`),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('name', 'twitter:card', 'summary_large_image')
  );
  return head;
}

// addresses only: which page belongs to which is said once, by the alternate links of the head
export const sitemap = indexing ? { hostname: site, transformItems: (items) => items.filter((i) => i.url !== 'en/journey.html').map(({ url }) => ({ url })) } : undefined;
