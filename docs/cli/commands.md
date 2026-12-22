---
description: Reelium CLI의 전체 명령과 옵션, JSON 결과 형식, 종료 코드
pageClass: cli-page
---

<script setup>
import { cli } from '../.vitepress/cli.mjs';
</script>

# 명령과 JSON

<CliStatus />

이 표는 CLI {{ cli.version }}에서 직접 뽑았습니다. 필드와 입력 형식의 전체 규격은 쓰고 있는 프로그램이 알려 줍니다. 이 문서와 다르면 프로그램이 맞습니다.

```sh
reelium-cli --help
reelium-cli schema list
reelium-cli schema get works.list
```

`schema get`에는 명령 이름의 빈칸을 점으로 바꿔 씁니다. 옵션, 고를 수 있는 필드와 필터, 입력 파일의 JSON Schema, 오류 코드가 나옵니다. 배포 파일의 `docs/CLI.md`에는 설명이, `examples`에는 입력 예제가 있습니다.

## 결과 읽기 {#result}

모든 명령은 표준 출력으로 JSON 문서 하나를 냅니다. 진행 상황은 표준 오류로 나옵니다. `--help`만 일반 글입니다.

| 필드 | 뜻 |
|---|---|
| `ok` | 성공하면 `true` |
| `result` | 명령의 결과 |
| `error.code` | 실패한 이유. 스크립트는 글이 아니라 이 값과 종료 코드로 판단합니다 |

| 종료 코드 | 뜻 |
|---|---|
| 0 | 성공 |
| 2 | 사용법이나 입력 파일이 잘못됨 |
| 3 | 백업이 없거나 손상됨 |
| 4 | 지원하지 않는 버전 |
| 5 | 작업 공간이나 출력 파일의 문제 |
| 6 | 디스크 공간이나 읽기·쓰기 오류 |
| 7 | 없는 항목 |
| 8 | 거부된 항목이 있어 아무것도 바꾸지 않음 |
| 130 | 취소함 |
| 1 | 그 밖의 오류 |

목록은 기본 100건씩 나옵니다. `next_cursor`가 있으면 같은 명령에 `--cursor`로 넘겨 다음 쪽을 읽습니다. 편집한 뒤에는 처음부터 다시 읽습니다.

## 고치는 명령

- 고칠 내용은 `--input`의 JSON 파일로 줍니다.
- `--dry-run`은 결과만 보여 주고, `--apply`는 작업 공간에 적용합니다. 둘 중 하나를 꼭 씁니다.
- 한 항목이라도 거부되면 그 명령은 아무것도 바꾸지 않습니다.

## 전체 명령

`[ ]`로 묶은 옵션은 생략할 수 있습니다. 상황에 따라 필요한 옵션도 있으니 `schema get`으로 확인하세요.

<!--@include: ./parts/commands.md-->
