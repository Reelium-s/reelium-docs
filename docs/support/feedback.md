---
description: Reelium과 Reelium CLI의 버그 신고, 기능 제안, 사용 질문, 보안 신고 창구와 올리면 안 되는 것
---

# 사용자 지원

Reelium, Reelium CLI와 이 문서에 대한 문의는 공식 배포 저장소의 GitHub에서 받습니다. 한국어와 영어로 쓸 수 있고, 글을 올리려면 GitHub 계정이 필요합니다.

| 하려는 일 | 가는 곳 |
|---|---|
| 먼저 찾아보기 | [FAQ와 문제 해결](faq.md), [지원 환경과 알려진 제한](limits.md) |
| 버그 신고, 기능 제안 | [GitHub Issues에서 양식 고르기](https://github.com/Reelium-s/reelium-release/issues/new/choose) |
| 사용 방법 질문 | [GitHub Discussions의 Q&A](https://github.com/Reelium-s/reelium-release/discussions/categories/q-a) |
| 보안 취약점 | [비공개 신고](https://github.com/Reelium-s/reelium-release/security/advisories/new). 공개 글로 올리지 마세요. |

::: info 답변과 일정은 약속하지 않습니다
공개 프리뷰의 지원은 가능한 범위에서 하며 최신 버전을 먼저 봅니다. 답변 시점, 수정, 제안의 반영을 보장하지 않습니다. [지원 정책](https://github.com/Reelium-s/reelium-release/blob/main/SUPPORT.md)
:::

## 적어 주실 내용

버그 신고 양식이 아래 항목을 차례로 묻습니다. 미리 정리해 두면 편합니다.

```text
Reelium 버전(설정 > 시스템):
운영체제와 버전, 실행 방식(일반·헤드리스·Docker):
브라우저, 플레이어, 저장장치 종류:
어느 화면·기능:
무엇을 하려고 했나:
어떻게 했나(순서대로):
기대한 것:
실제로 나온 것(화면의 문구 그대로):
얼마나 자주: 항상 / 가끔 / 한 번 / 모름
얼마나 불편한가: 못 씀 / 돌아가면 가능 / 사소함
```

## 올리기 전에

GitHub에 올린 글과 첨부는 누구나 볼 수 있고, 지워도 다른 곳에 남은 사본은 없앨 수 없습니다.

로그는 `userdata/data/logs`에 있습니다. Docker는 상태 폴더의 `userdata`를 보세요. 로그와 화면 캡처에서 파일 이름, 폴더 경로, 작품 제목, 품번, 배우 이름, 사용자 이름을 지우고 필요한 줄만 올리세요.

::: danger 올리지 마세요
비밀번호, API 키, 초기 설정 코드, 외부 플레이어용 주소, 영상 파일과 그 이름·경로, 실제 작품의 이미지, `userdata` 폴더, 설정 파일, 백업 ZIP. Reelium 프로그램은 피드백이나 오류를 자동으로 보내지 않습니다.
:::
