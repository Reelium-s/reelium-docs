import { ref } from 'vue';

// One copy button behaviour for the file names and hashes of the download page.
export function useCopy(en) {
  const said = ref('');
  const done = ref('');
  let timer;
  async function copy(text, what, event) {
    const shown = event.currentTarget.parentElement.querySelector('code');
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(text);
      done.value = text;
      said.value = en ? `Copied the ${what}` : `${what} 복사했습니다`;
    } catch {
      // the browser refused: leave the text selected so that it can be copied by hand
      getSelection().selectAllChildren(shown);
      done.value = '';
      said.value = en ? 'Could not copy. The text is selected: copy it yourself' : '복사하지 못해 글자를 선택해 두었습니다. 직접 복사하세요';
    }
    timer = setTimeout(() => { done.value = ''; said.value = ''; }, 4000);
  }
  return { said, done, copy };
}
