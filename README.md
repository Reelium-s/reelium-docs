# reelium-docs

Reelium의 제품 소개와 사용자 가이드 웹사이트(VitePress). 지금은 **Private 검수 후보**이며 GitHub Pages는 켜지 않았습니다. 관리 원칙은 [AGENTS.md](AGENTS.md)를 봅니다.

## 로컬에서 보기

```powershell
npm ci
```

```powershell
npm run docs:dev
```

개발 서버는 이 PC에서만 여세요. `--host`를 붙이지 않습니다(개발 도구에 알려진 취약점이 있으며 빌드 결과물에는 영향이 없습니다).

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
