# reelium-docs

Reelium의 제품 소개와 사용자 가이드 웹사이트(VitePress)이며 **외부 사용자 문서의 정본**입니다. 사이트 주소는 <https://reelium-s.github.io/reelium-docs/>이며 배포는 사람이 수동으로 실행합니다. 관리 원칙은 [AGENTS.md](AGENTS.md)를 봅니다.

## 로컬에서 보기

```powershell
npm ci
```

```powershell
npm run docs:dev
```

개발 서버는 이 PC에서만 여세요. `--host`를 붙이지 않습니다.

```powershell
npm run docs:build
```

```powershell
npm run check
```

```powershell
npm run docs:preview
```

주소에는 GitHub Pages와 같은 `/reelium-docs/`가 붙습니다.

## 의존성

VitePress 1.6.4를 고정해 씁니다. 그 하위의 Vite 5에는 알려진 취약점이 있어 `package.json`의 `overrides`로 Vite 6.4.6을 씁니다. VitePress를 올릴 때 이 항목이 아직 필요한지 확인하고, `npm audit`와 빌드·검색·화면을 다시 확인합니다.

## 공개와 되돌리기

각 단계는 별도 승인 뒤에 사람이 합니다.

1. `npm run check`가 통과하는지 확인합니다(Git 이력 포함).
2. 저장소를 Public으로 바꿉니다. **이력 전체가 공개됩니다.**
3. Settings → Pages → Source를 **GitHub Actions**로 정합니다.
4. Actions → **Deploy to GitHub Pages** → Run workflow(main).
5. `https://reelium-s.github.io/reelium-docs/`를 확인합니다.

되돌리기: Settings → Pages에서 사이트 게시를 해제하고, 필요하면 저장소를 다시 Private으로 바꿉니다. 이미 복사되었거나 캐시에 남은 내용은 되돌릴 수 없습니다.

## 한국어와 영어

한국어는 `docs/`, 영어는 같은 경로로 `docs/en/`에 있습니다. 한쪽을 고치면 다른 쪽도 고칩니다. 버전·파일·해시는 `release.mjs`와 `cli.mjs`, 메뉴는 `config.mjs`, 소개 페이지의 글은 `theme/landing-text.mjs` 한 곳에서 두 언어가 함께 씁니다. 영어 화면은 `docs/public/screens/en/`에 같은 이름으로 둡니다. 개발 여정은 한국어만 있습니다. `check`가 짝이 없는 쪽, 겹치는 제목·설명, 영어 쪽의 한국어를 찾습니다.

## 검색 노출 켜기

승인 뒤에만 합니다. 지금은 모든 쪽이 `noindex`이고 `sitemap.xml`을 만들지 않습니다.

1. `docs/.vitepress/seo.mjs`의 `indexing`을 `true`로 바꿉니다. 미리 보려면 `DOCS_INDEXING=1`로 빌드합니다.
2. [Google Search Console](https://search.google.com/search-console)에서 **URL 접두어** 속성으로 `https://reelium-s.github.io/reelium-docs/`를 더하고 **HTML 태그** 방식을 고릅니다. 태그의 `content` 값을 `seo.mjs`의 `googleVerification`에 넣습니다(공개되는 값입니다).
3. 빌드·검사·배포한 뒤 소유권을 확인하고 `sitemap.xml`을 제출합니다.
4. URL 검사로 `/`와 `/en/`의 색인 가능 여부를 봅니다.

`robots.txt`는 두지 않습니다. 검색 엔진은 `reelium-s.github.io/robots.txt`만 읽고 `/reelium-docs/` 아래의 파일은 읽지 않습니다.

## noindex에 관하여

`noindex`는 검색 엔진 노출을 줄이는 표시일 뿐 접근 제한이 아닙니다. 주소를 아는 사람은 누구나 볼 수 있습니다. 해제는 별도 승인을 받습니다.
