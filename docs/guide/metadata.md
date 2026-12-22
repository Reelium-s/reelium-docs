---
description: 외부 공급자 16곳과 폴더의 NFO에서 제목, 배우, 이미지 같은 작품 정보를 모으는 방법
---

# 작품 정보와 공급자

## 수집

작업 화면이나 파일 관리에서 **미수집 수집** 또는 **이 품번 수집**을 누릅니다. 스캔 뒤 자동 수집을 켤 수도 있습니다. 실패한 항목은 작업 화면에서 원인을 보고 다시 시도합니다.

<Shot name="guide-collected" alt="시작 안내의 수집 단계" />

- 영상 폴더의 NFO와 이미지 파일이 있으면 읽어 옵니다.
- **직접 고친 값**은 다시 수집해도 남습니다. 항목을 잠그면 수집·번역·이미지 갱신이 바꾸지 않습니다.

::: warning 신뢰하지 않는 NFO는 넣지 마세요
NFO가 이 PC의 다른 이미지 경로를 적어 두면 그 이미지를 가져올 수 있습니다.
:::

## 외부 공급자

**설정 → 외부 공급자**에서 하나씩 켜고 끕니다. 새로 설치하면 R18.dev, LibreDMM, JAVBus, JAV321만 켜져 있습니다.

<Shot name="set-providers" alt="외부 공급자 설정 화면" />

- 나머지(FC2, DMM, JAVLibrary, JavDB, MGStage, JAVStash, AVEntertainment, Caribbeancom, DL Getchu, Tokyo Hot, XCity, AV Channel)는 꺼져 있습니다. 대부분은 실제 사이트에서 시험하지 않았습니다.
- **수집 언어:** R18.dev, JAVBus, JAVLibrary, JAVStash, AVEntertainment, Caribbeancom, Tokyo Hot은 공급자의 **설정**에서 언어를 고릅니다.
- **JAVStash API 키:** 공급자의 **설정**에서 등록·변경·삭제합니다. 저장한 키는 화면에 다시 보이지 않습니다. 키는 데이터 폴더의 `configs/config.yaml`에 **평문**으로 저장되고 백업에는 담기지 않습니다.

::: warning 외부 사이트에 관하여
공급자에 보내는 것은 품번이며, 사이트는 접속한 IP를 알 수 있습니다. 지역에 따라 VPN이 필요할 수 있고 사이트가 바뀌면 실패할 수 있습니다. 각 사이트의 이용 조건은 직접 확인하세요. Reelium은 이용 허가를 보증하지 않습니다.
:::
