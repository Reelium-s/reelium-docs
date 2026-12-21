# 다운로드

::: warning 공개 프리뷰입니다
정식 버전이 아닙니다. 코드 서명이 없어 Windows가 경고를 낼 수 있습니다. 보안 기능을 끄지 마세요. 중요한 데이터는 쓰기 전에 [백업](data/backup.md)하세요.
:::

<p><a class="download-btn" href="https://github.com/Reelium-s/reelium-release/releases/download/v0.30.1-rc.2/reelium-portable-0.30.1-rc.2.zip"><strong>Windows 다운로드</strong> (reelium-portable-0.30.1-rc.2.zip)</a></p>

| 항목 | 내용 |
|---|---|
| 버전 | 0.30.1-rc.2 (공개 프리뷰) |
| 지원 환경 | Windows 11 x64만 |
| 형태 | 포터블 ZIP. 설치 프로그램과 디지털 서명이 없습니다 |
| 크기 | 47,814,085 bytes (약 45.6 MiB) |
| SHA-256 | `ffcf21d4d900b9091e18a2eddd5f1cf69b37b82e72eb695ab84df82d0d880d0a` |
| 릴리스 | [GitHub 릴리스 페이지](https://github.com/Reelium-s/reelium-release/releases/tag/v0.30.1-rc.2) |

## 받은 파일 확인

PowerShell에서 ZIP이 있는 폴더로 이동해 실행합니다.

```powershell
Get-FileHash ".\reelium-portable-0.30.1-rc.2.zip" -Algorithm SHA256
```

나온 값이 위 SHA-256(릴리스의 `SHA256SUMS.txt`와 같습니다)과 다르면 실행하지 마세요.

## 처음 설치하는 경우

새 폴더에 풀고 `reelium.exe`를 실행합니다. 순서는 [빠른 시작](start/index.md)과 [다운로드와 설치](start/install.md)에 있습니다.

## 쓰던 설치를 업데이트하는 경우

새로 설치하지 말고 [업데이트](data/update.md) 순서를 따릅니다. 먼저 백업하고 Reelium을 완전히 끈 뒤 쓰던 폴더에 덮어씁니다.

## 알아 두실 것

- 개발 PC에서만 검증했습니다. 다른 PC와 보안 프로그램의 반응은 확인하지 않았습니다. [알려진 제한](support/limits.md)
- 외부 공급자의 이용 허가를 보증하지 않습니다. 사용하기 전에 각 사이트의 조건을 확인하세요.
- 공개 프리뷰 이용자에 대한 개별 지원은 약속하지 않습니다.
- GitHub가 만드는 "Source code" 압축 파일은 배포용 저장소의 파일이며 제품 소스코드가 아닙니다.
