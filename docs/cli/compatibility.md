---
description: Reelium CLI가 다루는 백업 형식과 데이터베이스 버전, 실행 환경
pageClass: cli-page
---

<script setup>
import { cli } from '../.vitepress/cli.mjs';
</script>

# 버전과 호환성

<CliStatus />

CLI가 내 백업을 다룰 수 있는지는 Reelium의 버전 번호가 아니라 **백업 형식**과 **데이터베이스 버전**으로 정해집니다.

## 다루는 백업

| 항목 | CLI {{ cli.version }} |
|---|---|
| 백업 형식(Backup Format) | {{ cli.formats }} |
| 데이터베이스 버전(DB Schema) | {{ cli.schemas }} |
| 이 백업을 만드는 Reelium | {{ cli.reelium }} ~ {{ cli.tested }} |
| 백업 종류 | **지금 백업**으로 만든 ZIP |

- 언어팩을 쓰면 형식 5, 쓰지 않으면 형식 4입니다. 둘 다 다룹니다.
- 이미지를 빼고 만든 백업도 열 수 있습니다. 다만 이미지는 고칠 수 없습니다.
- 데이터베이스 버전 30/30은 Reelium 0.29.3~0.30.10, 30/31은 아직 공개하지 않은 0.30.11부터 만듭니다. 이 CLI는 둘 다 다루며 백업의 버전을 바꾸지 않습니다.
- 데이터베이스 버전이 다른 백업은 `backup inspect`로 정보만 봅니다. 검사, 편집, 새 백업 만들기는 하지 않습니다.

## 내 백업 확인하기

```sh
reelium-cli version
reelium-cli backup inspect --input copy.zip
```

`backup inspect` 결과의 `supported`가 `true`이면 쓸 수 있습니다. `false`이면 `unsupported_guidance`에 할 일이 나옵니다.

| 상황 | 할 일 |
|---|---|
| 더 오래된 Reelium의 백업 | [업데이트](../data/update.md) 순서로 Reelium을 올린 뒤 새로 백업합니다 |
| 더 새로운 Reelium의 백업 | 그 백업을 지원하는 CLI를 씁니다 |

CLI에는 데이터베이스를 올리거나 검사를 건너뛰는 기능이 없습니다.

### CLI 버전별로 다루는 백업 {#by-version}

| CLI | 30/30 백업 (Reelium 0.29.3~0.30.10) | 30/31 백업 (Reelium 0.30.11부터) |
|---|---|---|
| 0.7.7 | 검사, 편집, 새 백업 만들기 | 검사, 편집, 새 백업 만들기 |
| 0.7.5, 0.7.6 | 검사, 편집, 새 백업 만들기 | `backup inspect`로 기본 정보만 |

Reelium을 0.30.11로 올리기 전에 CLI를 0.7.7로 바꿔 두면 앞뒤의 백업을 모두 다룰 수 있습니다.

영상 정보(해상도, 길이 등)는 CLI로 보거나 고칠 수 없습니다. 백업을 고쳐 다시 만들어도 들어 있던 영상 정보는 그대로 남습니다.

## CLI를 실행하는 환경

| 환경 | 상태 |
|---|---|
| Windows x64 | 배포 파일을 풀어 실행을 확인했습니다 |
| Linux x64 | 배포 파일을 풀어 실행을 확인했습니다 |
| Linux ARM64 | 가상 머신에서 배포 파일을 풀어 실행을 확인했습니다 |
| macOS (Apple 실리콘) | macOS 26에서 배포 파일을 풀어 실행을 확인했습니다 |
| 그 밖의 환경 (Intel Mac, Windows ARM64 등) | 파일이 없습니다 |

CLI가 없는 환경의 백업도 다룰 수 있습니다. 예를 들어 Mac이나 Docker에서 만든 백업을 Windows에서 고치고, 새 ZIP을 다시 원래 환경에서 복원합니다. 만들어 낸 예시 자료로 Windows, macOS, Linux, Docker 사이에서 고친 값과 나머지 데이터가 유지되는 것을 확인했습니다.

코드 서명과 Apple 공증은 없습니다.

## 버전이 섞이지 않게

- 한 작업 공간은 한 버전의 CLI로만 씁니다. 버전을 바꾸면 백업을 새 작업 공간에 다시 풉니다.
- CLI와 Reelium은 따로 업데이트합니다. Reelium을 올린 뒤에는 새 백업으로 `backup inspect`를 먼저 실행하세요.
