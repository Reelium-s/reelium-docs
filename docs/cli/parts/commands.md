<!-- made by scripts/cli-commands.mjs from reelium-cli 0.7.6-rc.1: do not edit -->

### 백업

| 명령 | 하는 일과 옵션 |
|---|---|
| `backup inspect` | 백업 정보와 지원 여부를 봅니다. 내용은 검사하지 않습니다<br>`--input` |
| `backup verify` | 백업의 모든 파일과 데이터베이스를 검사합니다<br>`--input` |
| `backup pack` | 작업 공간으로 새 백업 ZIP을 만듭니다<br>`--workspace` `--output` |

### 작업 공간

| 명령 | 하는 일과 옵션 |
|---|---|
| `workspace open` | 백업을 새 폴더에 풉니다<br>`--input` `--workspace` |
| `workspace status` | 편집 횟수(리비전)와 상태를 봅니다<br>`--workspace` |
| `workspace validate` | 작업 공간 전체를 검사합니다<br>`--workspace` |
| `workspace diff` | 연 백업과 달라진 항목을 봅니다<br>`--workspace` [`--limit`] [`--cursor`] |

### 작품

| 명령 | 하는 일과 옵션 |
|---|---|
| `works list` | 작품을 찾아 나열합니다<br>`--workspace` [`--query`] [`--missing`] [`--fields`] [`--limit`] [`--cursor`] [`--performer`] [`--genre`] [`--tag`] [`--id`] |
| `works get` | 작품 하나를 자세히 봅니다<br>`--workspace` `--id` [`--fields`] |
| `works update` | 작품의 수집 원본이나 사용자값을 고칩니다<br>`--workspace` `--input` [`--replace`] `--layer` `--dry-run` 또는 `--apply` |

### 배우

| 명령 | 하는 일과 옵션 |
|---|---|
| `performers list` | 배우를 찾아 나열합니다<br>`--workspace` [`--query`] [`--missing`] [`--fields`] [`--limit`] [`--cursor`] [`--id`] |
| `performers get` | 배우 하나를 자세히 봅니다<br>`--workspace` `--id` [`--fields`] |
| `performers update` | 배우의 이름과 프로필을 고칩니다<br>`--workspace` `--input` [`--replace`] [`--as-user`] [`--layer`] `--dry-run` 또는 `--apply` |
| `performers multilingual-names update` | 배우의 다른 언어 이름을 고칩니다<br>`--workspace` `--input` [`--replace`] `--dry-run` 또는 `--apply` |
| `performers aliases add` | 별칭을 더합니다<br>`--workspace` `--input` [`--as-user`] `--dry-run` 또는 `--apply` |
| `performers aliases delete` | 이 작업 공간에서 더한 별칭을 지웁니다<br>`--workspace` `--input` [`--as-user`] `--dry-run` 또는 `--apply` |
| `performers external-ids add` | 외부 식별자를 더합니다<br>`--workspace` `--input` `--dry-run` 또는 `--apply` |
| `performers external-ids delete` | 이 작업 공간에서 더한 외부 식별자를 지웁니다<br>`--workspace` `--input` `--dry-run` 또는 `--apply` |

### 장르

| 명령 | 하는 일과 옵션 |
|---|---|
| `genres list` | 장르를 나열합니다<br>`--workspace` [`--query`] [`--missing`] [`--fields`] [`--limit`] [`--cursor`] |
| `genres get` | 장르 하나를 봅니다<br>`--workspace` `--id` [`--fields`] |

### 번역

| 명령 | 하는 일과 옵션 |
|---|---|
| `translations list` | 번역의 상태와 원문을 나열합니다<br>`--workspace` [`--type`] [`--language`] [`--status`] [`--writable`] [`--fields`] [`--limit`] [`--cursor`] |
| `translations get` | 번역 하나를 봅니다<br>`--workspace` `--type` `--id` [`--language`] [`--fields`] |
| `translations update` | 번역을 등록하거나 교체합니다<br>`--workspace` `--input` [`--replace`] [`--origin`] `--dry-run` 또는 `--apply` |
| `translations delete` | 번역을 지웁니다<br>`--workspace` `--input` [`--origin`] `--dry-run` 또는 `--apply` |

### 이미지

| 명령 | 하는 일과 옵션 |
|---|---|
| `images list` | 작품이나 배우의 이미지 목록을 봅니다<br>`--workspace` [`--performer`] [`--work`] [`--fields`] [`--limit`] [`--cursor`] |
| `images add` | 내 PC의 이미지 파일을 더합니다<br>`--workspace` `--input` [`--replace`] `--dry-run` 또는 `--apply` |
| `images set-primary` | 커버, 포스터, 프로필로 쓸 이미지를 정합니다<br>`--workspace` `--input` [`--replace`] `--dry-run` 또는 `--apply` |
| `images delete` | 작품이나 배우에서 사용자가 더한 이미지를 뺍니다<br>`--workspace` `--input` `--dry-run` 또는 `--apply` |

### 외부 참조

| 명령 | 하는 일과 옵션 |
|---|---|
| `references list` | 외부 참조를 나열합니다<br>`--workspace` [`--work`] [`--type`] [`--limit`] [`--cursor`] |
| `references get` | 외부 참조 하나를 봅니다<br>`--workspace` `--work` `--id` |
| `references add` | 외부 참조를 더합니다. 주소에 접속하지 않습니다<br>`--workspace` `--input` `--dry-run` 또는 `--apply` |
| `references update` | 외부 참조의 주소, 이름, 메모를 고칩니다<br>`--workspace` `--input` `--dry-run` 또는 `--apply` |
| `references delete` | 외부 참조를 지웁니다<br>`--workspace` `--input` `--dry-run` 또는 `--apply` |
| `references order` | 외부 참조의 순서를 바꿉니다<br>`--workspace` `--input` `--dry-run` 또는 `--apply` |
| `references export` | 첨부한 토렌트 파일을 새 파일로 꺼냅니다<br>`--workspace` `--work` `--id` `--output` |

### 사용자 태그

| 명령 | 하는 일과 옵션 |
|---|---|
| `tags list` | 사용자 태그를 나열합니다<br>`--workspace` [`--query`] [`--limit`] [`--cursor`] |
| `tags get` | 사용자 태그 하나를 봅니다<br>`--workspace` `--id` |
| `tags apply` | 작품에 태그를 붙이거나 떼고, 새 태그를 만듭니다<br>`--workspace` `--input` `--dry-run` 또는 `--apply` |
| `tags update` | 태그의 이름, 색, 설명을 고칩니다<br>`--workspace` `--input` `--dry-run` 또는 `--apply` |
| `tags delete` | 이 작업 공간에서 만든 태그를 지웁니다<br>`--workspace` `--input` `--dry-run` 또는 `--apply` |

### 묶음 작업과 점검

| 명령 | 하는 일과 옵션 |
|---|---|
| `maintenance inspect` | 정비할 만한 곳을 찾아 알려 줍니다. 고치지 않습니다<br>`--workspace` [`--kind`] [`--limit`] [`--cursor`] |
| `jobs run` | 여러 편집을 한 번에 적용합니다. 모두 되거나 아무것도 바뀌지 않습니다<br>`--workspace` `--input` `--dry-run` 또는 `--apply` |

### 규격 확인

| 명령 | 하는 일과 옵션 |
|---|---|
| `version` | 버전과 지원하는 백업을 봅니다<br>옵션 없음 |
| `schema list` | 명령 목록을 봅니다<br>옵션 없음 |
| `schema get` | 명령 하나의 옵션, 필드, 입력 형식, 오류를 봅니다<br>`<명령>` |
