---
title: "Copilot 에이전트가 두 개 보인다면? 공유와 조직 배포 경로 점검"
date: 2026-12-01T00:00:00 KST
categories:
  - Copilot
tags:
  - CopilotStudio
  - Microsoft365Copilot
  - Agent365
  - Teams
  - Governance
  - AppManifest
  - Deployment
excerpt: "동일한 Copilot 에이전트가 두 개 나타나는 이유는 제작자 공유와 조직 배포 경로의 중첩일 수 있습니다. Microsoft Copilot Studio CAT의 재현 사례를 바탕으로 통합 게시와 ZIP 업로드, 권한·설치·버전 관리의 차이와 안전한 정리 방법을 설명합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot 에이전트가 두 개 보인다면? 공유와 조직 배포 경로 점검

Copilot에서 같은 이름과 아이콘을 가진 에이전트가 두 개 검색된다면 사용자는 어느 것을 추가해야 할지 혼란스럽습니다. 관리 센터에서도 같은 이름의 항목이 두 줄 보이면, 제작자가 에이전트를 두 번 만들었거나 게시 버튼을 잘못 눌렀다고 생각하기 쉽습니다.

Microsoft Copilot Studio Customer Advisory Team의 기술 블로그 **The Custom Engine**은 날씨 에이전트를 이용해 이 상황을 재현했습니다. 핵심은 에이전트 프로젝트의 복제가 아니라 **제작자 공유와 조직 게시라는 서로 다른 배포 경로가 같은 사용자에게 겹치는 것**이었습니다.

이 글은 **2026년 12월 1일 최초 발행되고 12월 14일 수정된 원문**을 바탕으로 재구성했습니다. 관찰 범위는 원문에서 사용한 **Microsoft Copilot harness와 Teams + Microsoft 365 채널 경험**입니다. 모든 에이전트 유형·테넌트에서 레지스트리 항목 수가 똑같다고 일반화해서는 안 됩니다.

![이름과 아이콘이 같은 에이전트 카드 두 개가 검색되는 원문 사례](/mwkorea/assets/images/2026-12-01-CopilotStudioDuplicateAgentCase/image1.png)

---

## 먼저 구분할 네 가지: 실행, 사용 권한, 검색, 설치

Copilot Studio에서 **Publish**하면 설정한 채널에서 에이전트를 실행할 수 있게 됩니다. 하지만 그것만으로 조직 스토어에 등록되거나 모든 사용자에게 설치되는 것은 아닙니다.

| 구분 | 확인할 질문 |
|---|---|
| 게시된 실행 버전 | 초안 저장만 했는가, 실제 Publish까지 했는가? |
| 사용 권한 | 대상 사용자가 에이전트에 접근할 권한을 가지고 있는가? |
| 검색·발견 | 직접 링크, Shared with you, 조직 스토어 중 어디에서 찾는가? |
| 설치·고정 | 사용자가 직접 추가하는가, 관리자가 사전 설치하거나 고정하는가? |

특히 **공유 링크를 전달하는 것 자체가 권한을 부여하지는 않습니다.** 이미 사용 권한이 있는 사람이 에이전트를 열고 추가하도록 돕는 경로입니다. 관리 센터에 등록돼 있다는 사실도 조직 스토어에 게시됐다는 증거는 아닙니다. Agent 365의 거버넌스 인벤토리와 사용자 배포 카탈로그를 구분해야 합니다.

## 제작자 공유와 조직 게시의 차이

### 제작자가 팀에 공유하는 경로

제작자는 Copilot Studio의 메인 도구 모음에서 **Publish 옆의 Share**를 선택해 사용자나 보안 그룹을 명시적으로 추가할 수 있습니다. 이렇게 공유받은 사용자는 **Shared with you**에서 에이전트를 찾을 수 있습니다.

반면 **Org-wide sharing for use access**는 조직 전체의 사용 접근을 허용하는 설정입니다. 이 설정만 켠다고 모든 사람의 Shared with you에 카드가 표시되지는 않습니다. **사용할 수 있음과 목록에서 발견할 수 있음은 별개**입니다.

![명시적으로 공유된 에이전트가 Shared with you에 표시된 화면](/mwkorea/assets/images/2026-12-01-CopilotStudioDuplicateAgentCase/image2.png)

### 조직이 승인하고 배포하는 경로

원문에서 사용한 채널의 조직 게시 경로는 **Availability options → Show to everyone in my org → Submit to org catalog**였습니다. 관리자는 Microsoft 365 관리 센터의 **Agents → All agents → Requests**에서 요청을 검토하고 **Publish to store**를 선택합니다.

Studio 메뉴에 “everyone”이 들어가 있어도 실제 배포 대상을 반드시 전 직원으로 정해야 하는 것은 아닙니다. 관리자는 전체 또는 특정 사용자·그룹으로 설치 가능 대상을 정할 수 있으며, **사전 설치는 별도 선택 사항**입니다.

![조직 게시된 에이전트가 Built by your org에 표시된 화면](/mwkorea/assets/images/2026-12-01-CopilotStudioDuplicateAgentCase/image3.png)

| 항목 | 제작자 공유 | 조직 게시 |
|---|---|---|
| 검색 경로 | 권한이 있는 사용자의 직접 링크, 명시적 공유 대상의 Shared with you | Copilot의 Built by your org, Teams의 Built for your org |
| 접근·배포 관리 | 테넌트 정책 아래 제작자가 Studio에서 공유 | 관리자가 승인하고 Available to로 대상 지정 |
| 사전 설치 | 공유만으로는 설치되지 않음 | Installed for를 이용한 관리자 배포 가능 |
| 고정 | 공유만으로는 고정되지 않음 | 지원 채널의 Pin for users, Teams 정책 별도 확인 |
| 관리 센터 게시자 유형 | Shared by creator | Published by your org |
| 원문에서 확인한 관리 작업 | Assign new owner, Install 버튼 없음 | Install, Available to 대상 선택 |

**Teams 모바일에서는 공유 링크로 설치하는 경로에 의존하면 안 됩니다.** 지원되는 조직 스토어 배포나 관리자 사전 설치를 검토해야 합니다. 이는 공유 링크를 통한 설치 제약이지, 이미 설치한 에이전트의 모바일 사용 전체가 불가능하다는 뜻은 아닙니다. 다른 모바일 호스트의 지원 여부도 별도로 확인해야 합니다.

## 두 개의 항목이 생긴 재현 절차

원문은 `EricWeatherAgent`를 Teams + Microsoft 365 채널에 게시한 뒤, 앱 패키지 ZIP을 내려받아 Microsoft 365 관리 센터에 별도로 업로드했습니다. 동시에 Studio의 Share에서 같은 사용자를 명시적으로 공유 대상으로 추가했습니다.

그 결과 같은 사용자가 **제작자가 공유한 카드와 조직이 게시한 카드**를 모두 보게 됐습니다. ZIP 파일만으로 사용자 중복이 발생한 것이 아니라, **별도 ZIP 업로드와 중첩된 명시적 공유가 함께 작용한 상황**입니다.

관리자도 **Agents → All agents → Registry**에서 같은 이름·아이콘·게시자·버전·채널을 가진 두 항목을 보게 됐습니다.

![Agent 365 레지스트리에 같은 이름의 항목 두 줄이 표시된 화면](/mwkorea/assets/images/2026-12-01-CopilotStudioDuplicateAgentCase/image5.png)

이 사례에서 두 항목은 Studio의 독립 프로젝트 두 개가 아니라 **동일한 기반 에이전트를 가리키는 별도의 배포 식별자**였습니다. Studio 링크와 조직 배포 링크의 `titleId`도 달랐습니다.

반면 원문이 시험한 **Studio의 통합 조직 카탈로그 제출·승인 경로**에서는 공유와 조직 게시가 하나의 레지스트리 항목으로 통합됐습니다. 단, Microsoft Learn의 더 넓은 레지스트리 설명에는 승인 이후에도 여러 게시자 레코드가 존재하는 경우가 포함됩니다. 따라서 “통합 게시하면 모든 환경에서 반드시 한 줄”이라고 판단해서는 안 됩니다.

### 이름보다 게시자 유형과 관리 버튼 확인

**Shared by creator** 항목에는 Assign new owner가 있었지만 Install은 없었고, Available to에서는 공유 에이전트의 가용성을 설정할 수 없다는 안내가 표시됐습니다.

**Published by your org** 항목에는 Install과 Available to 대상 선택이 있었습니다. 여기서 **Available to의 All users는 모든 사용자가 찾아서 설치할 수 있다는 뜻**이지, 전 직원에게 이미 설치됐다는 뜻이 아닙니다.

![제작자 공유 항목과 조직 게시 항목의 관리 버튼 비교](/mwkorea/assets/images/2026-12-01-CopilotStudioDuplicateAgentCase/image6.png)

## Teams와 Copilot의 통합 관리 상태

조직 배포를 설계할 때는 [Unified agent and app management](https://learn.microsoft.com/en-us/microsoftteams/uam-tac-mac) 적용 여부도 확인해야 합니다.

- **통합 전**: Copilot 배포는 Microsoft 365 관리 센터에서, Teams 설치와 고정은 Teams 관리 센터에서 각각 필요한 작업을 계획합니다.
- **통합 후**: 상태·가용성·사용자 할당 설정이 두 관리 센터 사이에 동기화돼 중복 관리가 줄어듭니다. 그래도 목표 클라이언트별 설치·고정 동작은 확인해야 합니다.

두 채널에 게시했다고 두 클라이언트에 자동 설치·고정되는 것은 아닙니다. 특히 **Teams 앱 바 고정은 Teams 앱 설정 정책을 별도로 확인**해야 합니다.

## 실행 버전과 패키지 버전의 별도 관리

원문의 두 항목은 처음에 모두 `1.0.0`으로 표시됐지만, 버전이 가리키는 대상과 갱신 경로는 달랐습니다.

| 변경 | 의미와 처리 |
|---|---|
| Studio에서 저장 | 초안 갱신 |
| Studio에서 Publish | 실제 실행 버전 교체·자동 증가 |
| 조직 스토어의 패키지 갱신 | 관리자가 새 manifest와 패키지 자산을 승인·적용 |

원문에서 제작자 공유 항목은 반복 게시 후 **`1.0.0`에서 `1.0.4`로 변경**됐습니다.

![재게시 후 제작자 공유 항목의 버전이 1.0.4로 표시된 화면](/mwkorea/assets/images/2026-12-01-CopilotStudioDuplicateAgentCase/image4.png)

반면 조직 스토어의 버전은 **승인된 앱 패키지의 버전**입니다. 패키지는 `manifest.json`과 로고 같은 자산을 담으며, 이름·설명·버전·시작 프롬프트·채널 구성 등을 설명합니다. 에이전트의 현재 지침·지식·skills·tools를 고정해 보관한 스냅샷은 아닙니다.

따라서 **Studio에서 동작을 바꾸고 Publish했다고 매번 조직 스토어 패키지까지 다시 제출할 필요는 없습니다.** 기존 권한을 가진 사용자는 스토어 버전이 `1.0.0`이어도 새 실행 버전을 사용할 수 있습니다. 실제 동작은 새 대화를 열어 확인해야 합니다.

이름·설명·로고·시작 프롬프트 등 패키지 정보가 바뀌었다면 다음 중 해당 경로로 갱신합니다.

1. **통합 제출 경로**: Studio에서 업데이트 패키지를 제출하고, 관리자가 Requests의 보류 중인 업데이트에서 **Update in store**를 선택합니다. 승인 전에는 이전 패키지와 메타데이터가 유지되지만, 이것이 기반 에이전트의 실행 동작을 예전 상태로 고정하지는 않습니다.
2. **수동 ZIP 경로**: `manifest.json` 최상위의 **`version`을 올리고 앱 `id`는 유지**합니다. 관리자는 기존 앱의 **Update in store**를 사용해야 하며, 새 항목을 만드는 Add agent를 사용하지 않습니다.

여기서 `manifestVersion`은 앱의 릴리스 번호가 아니라 **manifest 스키마 버전**입니다. 또한 개발·테스트·운영 환경 사이의 ALM 승격은 스토어 배포와 다른 문제이므로 별도로 설계해야 합니다.

## 중복 발견 시 안전한 정리 순서

먼저 제작자가 배포를 맡는 팀 에이전트인지, 관리자가 배포하는 전사 에이전트인지 정하세요. 전사 배포라면 가능한 환경에서 Studio의 통합 제출·Agent 365 승인 경로를 우선 검토하고, 조직 게시 항목을 기준으로 검색·설치 경로를 정리하는 접근이 적절합니다.

별도 ZIP 경로를 유지해야 한다면, 조직 배포 대상에게 **제작자 공유 카드까지 명시적으로 노출하는 중첩**을 줄이되 실제 사용 권한을 제거하지 않도록 주의해야 합니다. 원문 사례에서는 필요한 **Org-wide sharing for use access를 유지**하면서 명시적 사용자·그룹 공유 경로를 조정하는 구분이 중요합니다. 실제 권한 구성은 테넌트 정책과 시험 결과에 맞춰 확인해야 합니다.

> **중복 카드를 없애려고 제작자 공유 항목을 Block하지 마세요.** 원문 사례에서 Shared by creator 항목을 차단하면 해당 게시 경로만 숨기는 것이 아니라 기반 Copilot Studio 에이전트를 차단했습니다. 같은 에이전트를 쓰는 조직 게시 경로에서도 사용자가 접근하지 못하게 됩니다.

관리자가 두 레코드를 구별해야 한다면 **Add tag**로 조직에서 제공하는 `Maker-shared`, `Enterprise` 같은 태그를 붙일 수 있습니다. 필요하면 Agent settings에서 태그를 구성합니다. 태그는 항목 화면과 레지스트리 Tags 열에 표시되고 필터링에 사용할 수 있지만, **항목 병합이나 접근 제어를 수행하지는 않습니다.**

마지막으로 제작자가 아닌 일반 사용자 계정으로 **의도한 목록 검색 → 추가 → 실제 프롬프트 실행**을 확인하세요. 관리자 화면의 중복 줄 수만 줄이는 것이 목표가 아니라, 사용자에게 하나의 명확한 진입 경로를 제공하면서 권한과 동작을 보존하는 것이 목표입니다.

---

> 출처: Microsoft Copilot Studio Customer Advisory Team, The Custom Engine, Eric Scherlinger·Maxime Vignal의 [The Case of the Duplicate Agents](https://microsoft.github.io/mcscatblog/posts/the-case-of-the-duplicate-agents/). 원문 최초 발행 2026년 12월 1일, 수정 12월 14일. 원문은 CC BY 4.0으로 제공되며, 이 글은 한국어 독자를 위해 요약·재구성했습니다. 자세한 내용은 원문 참조.
