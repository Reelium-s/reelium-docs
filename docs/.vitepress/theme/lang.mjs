import { useData, withBase } from 'vitepress';

// The language of the page a component is on. `pick` takes the text of both, `to` keeps a link in it.
export function useLang() {
  const en = useData().localeIndex.value === 'en';
  return {
    en,
    pick: (text) => (typeof text === 'string' ? text : en ? text.en : text.ko),
    to: (path) => withBase((en ? '/en' : '') + path)
  };
}
export const LEVEL = { full: { ko: '기본 지원', en: 'Fully supported' }, preview: { ko: '프리뷰', en: 'Preview' } };
