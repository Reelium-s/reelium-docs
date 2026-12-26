---
description: Windows 11, macOS(Apple 실리콘), Linux에 Reelium을 설치하는 방법. 압축을 풀어 바로 실행하며 관리자 권한이 필요 없습니다.
---

# 다운로드와 설치

Reelium은 설치 프로그램이 없습니다. 압축을 푼 폴더가 프로그램 전체입니다. 관리자 권한과 계정 가입이 필요 없습니다. 파일은 [다운로드](../download.md)에서 받고, 실행하기 전에 [SHA-256을 확인](../download.md#verify)하세요.

새 폴더에 풀고, 압축 파일 안에서 바로 실행하지 마세요. 영상이 들어 있는 폴더 안에는 풀지 마세요. 설치 폴더에 영상이나 다른 파일을 넣지 않는 것을 권장합니다.

## Windows {#windows}

1. ZIP 전체를 새 폴더에 풉니다(예: `D:\Reelium`). `Program Files`에는 풀지 마세요.
2. `reelium.exe`를 더블클릭합니다. 검은 창이 뜨고 브라우저가 열립니다.

::: warning "Windows의 PC 보호" 창이 나올 수 있습니다
이 프로그램에는 디지털 서명이 없습니다. 받은 곳을 믿을 수 있고 SHA-256이 같을 때만 **추가 정보 → 실행**을 누르세요. SmartScreen이나 백신을 끄지 마세요. 보안 프로그램이 막으면 실행하지 마세요.
:::

## macOS (Apple 실리콘, 프리뷰) {#macos}

1. 파일을 받은 폴더에서 터미널을 열고 새 폴더에 풉니다. Safari로 받은 파일이 `.tar`로 끝나면 [다시 받는 방법](../download.md#verify)을 먼저 보세요.

```sh
mkdir ~/Reelium
tar -xzf reelium-portable-0.30.11-rc.1-macos-arm64.tar.gz -C ~/Reelium
```

2. Finder에서 `Reelium` 폴더의 `reelium`을 더블클릭합니다. 터미널 창이 열리고 이어서 브라우저가 열립니다. 터미널에서 `cd ~/Reelium && ./reelium`으로 실행해도 됩니다.

::: warning "'reelium'을(를) 열지 않음" 창이 나올 수 있습니다
이 프로그램에는 Apple의 공증이 없습니다. **완료**로 창을 닫고("휴지통으로 이동"은 누르지 않습니다), 받은 곳을 믿을 수 있고 SHA-256이 같을 때만 **시스템 설정 → 개인정보 보호 및 보안** 아래쪽에서 reelium의 **그래도 열기**를 누르세요. macOS의 보안 기능 전체를 끄지 마세요.
:::

영상 폴더나 외장 디스크에 접근해도 되는지 물으면 허용합니다. 거절했다면 **시스템 설정 → 개인정보 보호 및 보안 → 파일 및 폴더**에서 터미널을 허용합니다.

## Linux (x64·ARM64, 프리뷰) {#linux}

glibc 2.35 이상이 필요합니다. `ldd --version`의 첫 줄로 확인합니다. ARM64는 아래의 `x64`를 `arm64`로 바꿉니다.

```sh
mkdir ~/Reelium
tar -xzf reelium-portable-0.30.11-rc.1-linux-x64.tar.gz -C ~/Reelium
cd ~/Reelium && ./reelium
```

`permission denied`가 나오면 `chmod +x reelium`을 한 번 실행합니다. 화면이 없는 컴퓨터라면 [서버로 쓰기](docker.md)를 보세요.

## Docker {#docker}

설치 순서가 다릅니다. [서버로 쓰기: 헤드리스와 Docker](docker.md#docker)를 따르세요.

## 실행 중에는

열린 창(Windows의 검은 창, macOS·Linux의 터미널)이 Reelium입니다. 쓰는 동안 닫지 말고, 끝낼 때는 그 창에서 `Ctrl+C`를 누르세요. macOS도 Command가 아니라 `Ctrl+C`입니다.

이 안내의 다른 쪽에서 `reelium.exe`나 `.\reelium.exe`라고 적은 것은 macOS와 Linux에서 `reelium`, `./reelium`입니다. "검은 창"은 터미널 창입니다.

다음: [첫 실행과 초기 설정](setup.md)
