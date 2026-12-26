---
description: 화면 없는 Linux 서버나 Docker에서 Reelium을 실행하고 다른 기기의 브라우저로 영상 라이브러리를 보는 방법
---

# 서버로 쓰기: 헤드리스와 Docker (선택)

화면 없는 컴퓨터나 홈 서버에 Reelium을 두고 다른 기기의 브라우저로 쓰는 방법입니다. 쓰는 PC에서 바로 볼 때는 필요하지 않습니다.

::: info 프리뷰입니다
Ubuntu 22.04·24.04 계열의 가상 머신과 컨테이너, Docker 29에서 확인했습니다. 실제 서버 장비, NAS, Docker Desktop에서는 확인하지 않았습니다.
:::

서버에서는 플레이어를 실행하지 않습니다. 보고 있는 브라우저에서 재생하거나, **외부 플레이어** 주소를 그 기기의 VLC 등으로 엽니다. 영상을 변환하지 않습니다.

## 헤드리스 실행

1. [Linux 설치](install.md#linux)대로 풉니다.
2. `./reelium web`을 한 번 실행했다가 `Ctrl+C`로 끝냅니다. 옆에 `reelium.json`이 생깁니다.
3. `reelium.json`의 `"runtime"` 안 `"mode"`를 `"headless"`로 바꾸고 다시 실행합니다. 브라우저를 열지 않고 아무것도 묻지 않습니다.
4. 같은 컴퓨터의 브라우저나 SSH 터널로 `http://127.0.0.1:8765`를 열고, 터미널에 나온 초기 설정 코드를 넣습니다.

```sh
ssh -L 8765:127.0.0.1:8765 <서버>
```

`Ctrl+C`나 `SIGTERM`으로 끝냅니다. systemd 서비스 파일은 제공하지 않습니다.

## Docker

파일은 [다운로드](../download.md)에서 받습니다. 이미지(`amd64` 또는 `arm64`), `compose.yaml`, `reelium.example.json`이 필요합니다. Docker Engine과 Compose는 미리 설치되어 있어야 합니다.

### 1. 이미지 읽기

SHA-256을 확인한 뒤 읽습니다. ARM64는 `amd64`를 `arm64`로 바꿉니다.

```sh
docker load -i reelium-image-0.30.11-rc.1-amd64.tar.gz
```

`Loaded image: reelium:0.30.11-rc.1-amd64`처럼 나온 이름을 3번에서 씁니다.

### 2. 상태 폴더 만들기

데이터, 설정, 백업을 담을 폴더입니다. 컨테이너를 실행할 사용자가 소유해야 합니다.

```sh
mkdir -p ~/reelium/state
cp reelium.example.json ~/reelium/state/reelium.json
cp compose.yaml ~/reelium/
cd ~/reelium
```

### 3. `.env` 쓰기

`compose.yaml` 옆에 `.env` 파일을 만듭니다. 폴더는 전체 경로로 적습니다.

```ini
REELIUM_IMAGE=reelium:0.30.11-rc.1-amd64
REELIUM_STATE=/srv/reelium/state
REELIUM_MEDIA=/srv/videos
REELIUM_UID=1000
REELIUM_GID=1000
```

| 항목 | 넣을 값 |
|---|---|
| `REELIUM_STATE` | 2번에서 만든 상태 폴더의 전체 경로 |
| `REELIUM_MEDIA` | 영상 폴더의 전체 경로. **읽기 전용**으로 연결합니다 |
| `REELIUM_UID`, `REELIUM_GID` | 상태 폴더 소유자의 `id -u`, `id -g` |

- **일반 Docker:** 소유자의 번호를 씁니다. `0`은 그 컴퓨터의 진짜 root이므로 쓰지 마세요.
- **rootless Docker:** 둘 다 `0`으로 씁니다. 여기서 0번은 Docker를 실행한 일반 사용자입니다. `docker info`의 Security Options에 `rootless`가 있으면 rootless입니다.
- Reelium은 폴더의 소유자와 권한을 바꾸지 않습니다. 권한 오류가 나면 번호를 맞추세요. `chmod 777`은 쓰지 마세요.

### 4. 시작

```sh
docker compose up -d
docker compose logs
```

기록에 나온 초기 설정 코드를 `http://127.0.0.1:8765`에 넣습니다. 코드는 30분 동안 유효합니다. 이 기록을 남에게 보내지 마세요.

영상 폴더는 **컨테이너 안의 경로**로 등록합니다. `REELIUM_MEDIA`의 폴더는 `/media`입니다(예: `/media/movies`).

### 끝내기와 다시 시작

```sh
docker compose stop
```

컴퓨터를 다시 켠 뒤에는 저절로 시작하지 않습니다. `docker compose up -d`를 다시 실행합니다. `docker compose down`은 상태 폴더를 지우지 않습니다.

0.31.0에서는 복원하는 동안 멈추면 복원을 마친 뒤에 끝납니다. Docker는 종료 요청을 보낸 뒤 정한 시간이 지나면 강제로 끝냅니다. 함께 받은 `compose.yaml`로 만든 컨테이너는 30초(`stop_grace_period`)를 기다리며, `docker compose stop`과 `docker stop <컨테이너>`가 모두 그렇습니다. `compose.yaml` 없이 `docker run`으로 만든 컨테이너는 Docker 기본값인 10초입니다(만들 때 `--stop-timeout`으로 바꿀 수 있습니다). 오래 걸리는 복원 중에는 `docker compose stop -t 600` 또는 `docker stop -t 600 <컨테이너>`처럼 기다릴 시간(초)을 늘리세요. 강제로 끝나도 데이터는 복원 전이나 복원 후 중 하나로 남고, 남은 임시 폴더는 다음에 시작할 때 정리합니다. [복원하는 동안 끄면](../data/backup.md#stop-during-restore)

### 자막 받기

영상 폴더가 읽기 전용이라 자막 파일을 저장할 수 없습니다. 저장하려면 `compose.yaml`의 `/media`에서 `read_only: true`를 `false`로 직접 바꿉니다. 있는 파일은 그래도 덮어쓰지 않습니다.

## 다른 기기에서 접속

처음에는 그 컴퓨터에서만 열립니다. 다른 기기로 쓰는 방법과 주의할 점은 [모바일과 원격 접속](../guide/remote.md)에 있습니다.

## 할 수 없는 것

- 영상 파일 삭제(Windows에서만 됩니다)
- 서버 컴퓨터의 플레이어 실행, 영상 변환
- 컨테이너 안에서 네트워크 파일 시스템의 폴더 등록

업데이트는 [업데이트와 제거](../data/update.md#docker), 백업과 이전은 [다른 컴퓨터로 옮기기](../data/move.md)를 보세요.
