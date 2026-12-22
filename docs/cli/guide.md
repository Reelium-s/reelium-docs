---
description: Reelium CLI를 설치하고 백업 사본을 열어 조회, 편집, 검사하고 새 백업을 만드는 방법
pageClass: cli-page
---

<script setup>
import { cli } from '../.vitepress/cli.mjs';
</script>

# CLI 사용자 가이드

백업을 복사해 작업 공간에 풀고, 조회하고, 고치고, 새 백업으로 만드는 순서입니다. 예시의 작품은 설명용으로 만든 것입니다.

<CliStatus />

## 설치와 실행 {#install}

1. [다운로드](../download.md#cli)에서 운영체제에 맞는 ZIP을 받습니다. 지금 받을 수 있는지도 그곳에 표시합니다.
2. ZIP이 있는 폴더에서 SHA-256을 확인합니다. 다운로드 페이지의 값과 다르면 실행하지 마세요.

::: code-group

```powershell-vue [Windows]
Get-FileHash .\reelium-cli-{{ cli.version }}-windows-x64.zip -Algorithm SHA256
```

```sh-vue [macOS]
shasum -a 256 reelium-cli-{{ cli.version }}-macos-arm64.zip
```

```sh-vue [Linux x64]
sha256sum reelium-cli-{{ cli.version }}-linux-x64.zip
```

```sh-vue [Linux ARM64]
sha256sum reelium-cli-{{ cli.version }}-linux-arm64.zip
```

:::

3. 원하는 폴더에 풉니다. 설치 프로그램, 관리자 권한, 다른 런타임, 실행 중인 Reelium은 필요 없습니다. 지울 때는 폴더를 지웁니다.
4. 푼 폴더에서 실행합니다.

::: code-group

```powershell [PowerShell]
.\reelium-cli.exe version
```

```bat [명령 프롬프트]
reelium-cli.exe version
```

```sh [macOS·Linux]
./reelium-cli version
```

:::

코드 서명이 없어 운영체제가 경고할 수 있습니다. 받은 곳과 SHA-256을 먼저 확인하세요. 보안 기능은 끄지 마세요. macOS가 실행을 막으면 **시스템 설정 → 개인정보 보호 및 보안**에서 이 파일만 허용합니다. macOS·Linux에서 실행 권한이 없다고 나오면 `chmod +x reelium-cli`를 실행합니다.

아래 예시는 `reelium-cli`로 적었습니다. 실제로는 위처럼 경로를 붙여 실행하세요. 경로에 빈칸이 있으면 따옴표로 감쌉니다.

## 1. 백업 준비 {#backup}

1. Reelium의 **설정 → 시스템**에서 **지금 백업**을 누르고 ZIP을 [내려받습니다](../data/backup.md).
2. 작업용 폴더에 `copy.zip`으로 복사합니다. 원본은 따로 둡니다.

작업용 폴더는 내 PC의 디스크에 만드세요. 네트워크 폴더나 동기화 폴더는 피합니다. 백업을 풀고 새 ZIP을 만들 만큼의 여유 공간이 필요합니다.

## 2. 검사하고 열기 {#open}

```sh
reelium-cli backup inspect --input copy.zip
reelium-cli backup verify --input copy.zip
reelium-cli workspace open --input copy.zip --workspace work1
```

| 명령 | 확인할 것 |
|---|---|
| `backup inspect` | `supported`가 `true`인지 봅니다. 아니면 [버전과 호환성](compatibility.md)을 보세요 |
| `backup verify` | `report.status`가 `PASS`인지 봅니다. `WARN` 항목은 실패가 아니지만 내용을 읽어 보세요 |
| `workspace open` | `work1`은 아직 없는 폴더여야 합니다 |

작업 공간 안의 데이터베이스 파일은 다른 도구로 열어 고치지 마세요. 그렇게 바꾼 작업 공간으로는 새 백업을 만들 수 없습니다.

## 3. 조회 {#read}

제목 번역이 없는 작품을 찾습니다.

```sh
reelium-cli works list --workspace work1 --missing title_translation --fields code,title --limit 2
```

::: details 결과 보기

```json
{
  "schema_version": 1,
  "command": "works list",
  "ok": true,
  "result": {
    "language": "ko",
    "prefers_translation": true,
    "revision": 0,
    "total": 5,
    "returned": 2,
    "next_cursor": "…",
    "items": [
      {
        "id": "demo00108",
        "code": "DEMO-108",
        "title": "初雪の降る道"
      },
      {
        "id": "demo00109",
        "code": "DEMO-109",
        "title": "夏の終わりの海"
      }
    ]
  }
}
```

`next_cursor`의 긴 값은 줄였습니다.

:::

자주 쓰는 조회입니다.

```sh
reelium-cli works list --workspace work1 --query DEMO-101
reelium-cli works get --workspace work1 --id <content_id>
reelium-cli performers list --workspace work1 --missing birth_date
reelium-cli tags list --workspace work1
reelium-cli maintenance inspect --workspace work1
```

- `--missing`에는 `cover`, `release_date`, `performers`, `title_translation` 등을 씁니다. 전체는 `schema get works.list`에 나옵니다.
- `--fields`로 필요한 필드만 받습니다.
- `maintenance inspect`가 알려 주는 것은 확인해 볼 후보입니다. 오류가 아니며, 자동으로 고치지 않습니다.

## 4. 번역 하나 고치기 {#edit}

모든 편집은 **조회 → JSON 파일 → 미리 보기 → 적용** 순서입니다. 번역이 없는 제목으로 해 봅니다.

```sh
reelium-cli translations list --workspace work1 --type title --status MISSING --writable
```

결과에서 `id`와 `source.hash`를 그대로 옮겨 `my-translation.json`을 만듭니다. `source.hash`는 어떤 원문을 보고 번역했는지 확인하는 값입니다.

```json
{
  "format": "reelium-cli-translations",
  "version": 1,
  "translator": "manual",
  "items": [
    {
      "type": "title",
      "id": "<content_id>",
      "language": "ko",
      "source_hash": "<source.hash>",
      "text": "첫눈 내리던 길"
    }
  ]
}
```

미리 봅니다. 아무것도 바뀌지 않습니다.

```sh
reelium-cli translations update --workspace work1 --input my-translation.json --dry-run
```

`counts`에서 건수를, `attention`에서 거부되거나 경고가 붙은 항목을 봅니다. 맞으면 적용합니다.

```sh
reelium-cli translations update --workspace work1 --input my-translation.json --apply
```

- 적용하면 `revision`이 1 오릅니다.
- 거부된 항목이 하나라도 있으면 아무것도 바뀌지 않습니다. 오류 코드는 `CHANGES_REJECTED`입니다.
- 이렇게 넣은 번역은 **기계 번역** 자리에 들어갑니다. 사람이 쓴 것이라도 같습니다. 사용자 번역으로 넣는 방법은 [아래](#layers)에 있습니다.
- 이미 있는 번역을 바꾸려면 `--replace`와, 지금 번역의 버전을 적은 `replaces`가 모두 필요합니다.

## 5. 확인하고 새 백업 만들기 {#pack}

```sh
reelium-cli workspace diff --workspace work1
reelium-cli workspace validate --workspace work1
reelium-cli backup pack --workspace work1 --output edited.zip
reelium-cli backup verify --input edited.zip
```

1. `diff`에서 고치려던 항목만 달라졌는지 봅니다.
2. `validate`와 마지막 `verify`의 `report.status`가 `PASS`인지 확인합니다.

새 ZIP은 작업 공간 밖의, 아직 없는 이름으로 만듭니다. `PASS`는 파일과 데이터의 구조가 맞다는 뜻입니다. 번역이나 값이 맞는지는 직접 확인하세요.

되돌리기 명령은 없습니다. 처음부터 다시 하려면 `copy.zip`을 새 작업 공간에 풉니다.

## 6. Reelium에서 복원 {#restore}

조회만 했다면 필요 없습니다. 고친 내용을 쓰려면 사용자가 직접 복원합니다.

1. **지금의 Reelium을 먼저 백업합니다.**
2. `copy.zip`의 원본 백업을 만든 뒤에 Reelium에서 바꾼 것이 있는지 떠올려 봅니다. 새 ZIP에는 그 변경이 없습니다.
3. [백업과 복원](../data/backup.md) 순서대로 `edited.zip`을 **백업 ZIP 가져오기**로 넣고 복원합니다.
4. 고친 항목을 화면에서 확인합니다.

::: warning 복원은 합치기가 아닙니다
Reelium의 데이터가 `edited.zip`의 내용으로 바뀝니다. 잃으면 안 되는 변경이 있으면 복원하지 말고, 새 백업으로 작업을 다시 하세요.
:::

## 어느 값을 고치나요? {#layers}

Reelium은 같은 제목이라도 세 가지를 따로 저장합니다. 무엇을 고칠지 먼저 정하세요.

| 값 | 뜻 | 고칠 때 |
|---|---|---|
| 수집 원본 | 공급자에서 가져온 값. 다음 수집에서 바뀔 수 있습니다 | `--layer collected` |
| 번역 | 원본에 딸린 기계 번역과 사용자 번역 | 기계 번역은 그대로, 사용자 번역은 `--origin user` |
| 사용자값 | 사용자가 직접 정한 값. 화면에서 가장 먼저 쓰입니다 | `--layer user` |

이 옵션을 주지 않은 명령은 사용자값과 사용자 번역을 바꾸지 않습니다. 잠근 항목은 어떤 옵션으로도 바뀌지 않습니다.

## 작업별 예시 {#tasks}

`<content_id>`와 `<identity>`는 `works get`, 배우의 `id`와 `identity`는 `performers get`의 값을 옮깁니다. 이 값이 작업 공간과 다르면 거부됩니다. 먼저 `--dry-run`으로 확인하고, `--apply`로 바꿔 적용하세요.

### 작품의 제목을 직접 정하기

```json
{
  "format": "reelium-cli-works",
  "version": 1,
  "layer": "user",
  "items": [
    {
      "id": "<content_id>",
      "identity": "<identity>",
      "values": { "title": { "set": "직접 정한 제목", "version": null } }
    }
  ]
}
```

```sh
reelium-cli works update --workspace work1 --input work.json --layer user --dry-run
```

`version: null`은 아직 사용자값이 없다는 뜻입니다. 있으면 지금 값의 버전을 적고 `--replace`를 더합니다.

### 배우 정보 보완하기

```json
{
  "format": "reelium-cli-performers",
  "version": 2,
  "layer": "user",
  "items": [
    {
      "id": 1,
      "identity": "<identity>",
      "names": { "korean_name": { "set": "예시 이름", "version": null } },
      "profile": { "birth_date": { "set": "1999-04", "version": null } }
    }
  ]
}
```

```sh
reelium-cli performers update --workspace work1 --input performer.json --layer user --dry-run
```

별칭과 외부 식별자는 다음 수집에서 같은 배우를 알아보는 데도 쓰입니다. 다른 배우의 것과 겹치면 거부됩니다.

### 사용자 번역으로 넣기

```json
{
  "format": "reelium-cli-translations",
  "version": 2,
  "origin": "user",
  "translator": "manual",
  "items": [
    {
      "type": "title",
      "id": "<content_id>",
      "language": "ko",
      "source_hash": "<source.hash>",
      "text": "직접 쓴 번역",
      "version": null
    }
  ]
}
```

```sh
reelium-cli translations update --workspace work1 --input user-translation.json --origin user --dry-run
```

### 태그를 만들어 여러 작품에 붙이기

```json
{
  "format": "reelium-cli-tags",
  "version": 1,
  "items": [
    { "work": "<content_id>", "identity": "<identity>" }
  ],
  "tags": [
    { "action": "create", "new": { "name": "예시 태그", "color": "#a0b0c0", "description": "" } }
  ]
}
```

```sh
reelium-cli tags apply --workspace work1 --input tags.json --dry-run
```

`items`에 작품을 더 적으면 모두에 붙습니다. 이미 있는 태그는 `"action": "add"`와 태그의 `id`, `version`으로 붙입니다. 태그 삭제는 이 작업 공간에서 만든 태그만 됩니다.

### 이미지 더하기

```json
{
  "format": "reelium-cli-images",
  "version": 2,
  "items": [
    { "work": "<content_id>", "identity": "<identity>", "role": "gallery", "file": "files/example.png" }
  ]
}
```

```sh
reelium-cli images add --workspace work1 --input images.json --dry-run
```

- 내 PC의 JPEG, PNG, WebP 파일을 씁니다. 경로는 JSON 파일이 있는 폴더를 기준으로 합니다.
- `role`은 작품이면 `cover`, `poster`, `gallery`, 배우이면 `profile`, `gallery`입니다. 배우는 `work` 대신 `"performer": 1`처럼 적습니다.
- 파일을 그대로 넣으므로 촬영 위치 같은 정보도 함께 들어갑니다.

### 외부 참조 더하기

```json
{
  "format": "reelium-cli-references",
  "version": 1,
  "items": [
    {
      "work": "<content_id>",
      "identity": "<identity>",
      "type": "url",
      "uri": "https://example.invalid/page",
      "name": "예시 주소",
      "memo": ""
    }
  ]
}
```

```sh
reelium-cli references add --workspace work1 --input references.json --dry-run
```

주소를 저장만 합니다. 접속하거나 내려받지 않습니다.

## 여러 편집을 한 번에 {#jobs}

`jobs run`은 여러 편집을 순서대로 실행하고 한 번에 적용합니다. 한 단계라도 실패하면 아무것도 바뀌지 않습니다.

```json
{
  "format": "reelium-cli-job",
  "version": 1,
  "base_revision": 0,
  "steps": [
    {
      "id": "title",
      "kind": "translations.update",
      "input": {
        "format": "reelium-cli-translations",
        "version": 1,
        "translator": "manual",
        "items": [
          { "type": "title", "id": "<content_id>", "language": "ko", "source_hash": "<source.hash>", "text": "첫눈 내리던 길" }
        ]
      }
    },
    {
      "id": "tag",
      "kind": "tags.apply",
      "input": {
        "format": "reelium-cli-tags",
        "version": 1,
        "items": [{ "work": "<content_id>", "identity": "<identity>" }],
        "tags": [{ "action": "create", "new": { "name": "번역 확인", "color": "", "description": "" } }]
      }
    }
  ]
}
```

```sh
reelium-cli workspace status --workspace work1
reelium-cli jobs run --workspace work1 --input job.json --dry-run
reelium-cli jobs run --workspace work1 --input job.json --apply
```

- `base_revision`에는 `workspace status`의 `revision`을 적습니다. 다르면 실행하지 않습니다. 같은 작업을 두 번 적용하는 실수도 막습니다.
- 각 단계의 `input`은 그 명령의 입력 파일과 같습니다. 옵션은 `"options": { "layer": "user" }`처럼 적습니다.
- 앞 단계가 만든 태그나 참조를 다음 단계에서 쓰는 방법은 `schema get jobs.run`과 `docs/CLI.md`에 있습니다.

## 스크립트에서 쓰기 {#script}

결과가 JSON이라 바로 읽을 수 있습니다. PowerShell에서 제목 번역이 없는 작품의 수를 구합니다.

```powershell
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$r = .\reelium-cli.exe works list --workspace work1 --missing title_translation --limit 1 | ConvertFrom-Json
$r.result.total
```

성공했는지는 글이 아니라 `ok`, `error.code`, [종료 코드](commands.md#result)로 판단하세요.

## 문제가 생기면 {#errors}

| `error.code` | 할 일 |
|---|---|
| `UNSUPPORTED_VERSION` | 지원하지 않는 백업입니다. [버전과 호환성](compatibility.md)을 봅니다 |
| `BACKUP_DAMAGED`, `MANIFEST_INVALID` | 백업이 손상됐습니다. 다른 백업으로 시작합니다 |
| `INPUT_INVALID` | JSON 파일의 형식이 다릅니다. `schema get`의 `input`과 맞춥니다 |
| `CHANGES_REJECTED` | `result.attention`의 `reason`을 보고 고칩니다. 바뀐 것은 없습니다 |
| `REVISION_CHANGED` | 작업 파일을 만든 뒤 작업 공간이 바뀌었습니다. 다시 조회해 만듭니다 |
| `WORKSPACE_BUSY` | 다른 명령이 쓰는 중입니다. 잠시 뒤 다시 실행합니다 |
| `WORKSPACE_MODIFIED` | CLI 밖에서 작업 공간이 바뀌었습니다. 백업을 새 작업 공간에 다시 풉니다 |
| `WORKSPACE_EXISTS`, `OUTPUT_EXISTS` | 이미 있는 이름입니다. 새 이름을 씁니다 |
| `NO_SPACE` | 디스크 공간을 비우고 다시 실행합니다 |

`attention`에 자주 나오는 거부 이유입니다.

| `reason` | 뜻 |
|---|---|
| `LOCKED` | 잠근 항목입니다 |
| `ACTIVE_TASK` | 백업할 때 Reelium이 번역하던 항목입니다. 번역이 끝난 뒤 새로 백업합니다 |
| `SOURCE_CHANGED` | 적어 둔 원문과 지금 원문이 다릅니다. 다시 조회합니다 |
| `VERSION_MISMATCH` | 조회한 뒤 값이 바뀌었습니다. 다시 조회합니다 |
| `IDENTITY_MISMATCH` | 다른 백업이나 다른 항목에서 옮긴 값입니다 |
| `DATA_ONLY` | 이미지를 뺀 백업에서는 이미지를 고칠 수 없습니다 |
