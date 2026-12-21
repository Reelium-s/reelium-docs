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

`noindex`는 검색 엔진 노출을 줄이는 표시일 뿐 접근 제한이 아닙니다. 주소를 아는 사람은 누구나 볼 수 있습니다. 클로즈드 테스트까지 유지합니다.
