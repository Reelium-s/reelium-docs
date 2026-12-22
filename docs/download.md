---
description: Windows, macOS, Linux, Docker용 Reelium 공개 프리뷰와 Reelium CLI 다운로드. 파일 크기와 SHA-256
sidebar: false
aside: false
outline: false
prev: false
next: false
pageClass: download-page
---

# 다운로드

<Downloads>

정식 버전이 아닙니다. 코드 서명과 Apple 공증이 없어 Windows와 macOS가 경고를 낼 수 있습니다. 보안 기능을 끄지 마세요. 중요한 데이터는 쓰기 전에 [백업](data/backup.md)하세요.

</Downloads>

<CliDownload />

## 받은 파일 확인 {#verify}

파일이 있는 폴더에서 실행하고, 나온 값이 위 카드의 **파일 이름과 SHA-256**에 있는 값과 같은지 봅니다. 대문자와 소문자는 구분하지 않습니다. **다르면 실행하지 마세요.**

::: code-group

```powershell [Windows]
Get-FileHash .\reelium-*.zip -Algorithm SHA256
```

```sh [macOS]
shasum -a 256 reelium-*.tar.gz
```

```sh [Linux·Docker]
sha256sum reelium-*.tar.gz
```

:::

::: tip Mac의 Safari로 받아 파일이 `.tar`로 끝난다면
Safari가 압축을 한 번 풀어 저장한 것이라 SHA-256을 비교할 수 없습니다. **Safari → 설정 → 일반**에서 **다운로드 후 '안전한' 파일 열기**를 끄고 다시 받으세요. 파일이 `.tar.gz`로 끝나면 됩니다.
:::

## 다음 할 일

| 상황 | 안내 |
|---|---|
| 처음 설치 | [빠른 시작](start/index.md), [다운로드와 설치](start/install.md) |
| 서버나 Docker에서 실행 | [서버로 쓰기: 헤드리스와 Docker](start/docker.md) |
| 쓰던 설치를 업데이트 | 새로 설치하지 말고 [업데이트](data/update.md) 순서를 따릅니다 |
| 백업을 명령줄에서 편집 | [Reelium CLI](cli/index.md) |
| 다른 컴퓨터나 운영체제로 이전 | [다른 컴퓨터로 옮기기](data/move.md) |

## 지원 환경

**기본 지원**은 새 버전마다 직접 검증하는 환경이고, **프리뷰**는 정해진 환경에서만 확인한 상태입니다. 무엇을 확인했고 무엇을 확인하지 않았는지는 [지원 환경과 알려진 제한](support/limits.md)에 있습니다.

Intel Mac, Windows ARM64, Windows 10, NAS 전용 패키지는 없습니다. 휴대폰과 태블릿에는 설치하지 않습니다. 켜 둔 Reelium에 [브라우저로 접속](guide/remote.md)합니다.

## 알아 두실 것

- 외부 공급자의 이용 허가를 보증하지 않습니다. 사용하기 전에 각 사이트의 조건을 확인하세요.
- 공개 프리뷰 이용자에 대한 개별 지원은 약속하지 않습니다. 버그 신고와 질문은 [사용자 지원](support/feedback.md)에서 받습니다.
- Docker 이미지는 레지스트리에 올리지 않았습니다. 받은 파일을 `docker load`로 읽습니다.
- GitHub가 만드는 "Source code" 압축 파일은 배포용 저장소의 파일이며 제품 소스코드가 아닙니다.
