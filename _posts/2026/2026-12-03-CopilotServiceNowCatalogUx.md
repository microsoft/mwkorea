---
title: "소프트웨어 이름을 몰라도 신청까지: Copilot에서 ServiceNow 카탈로그 연결하기"
date: 2026-12-03T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - ServiceNow
  - CopilotUXComponents
  - SPFx
  - DeclarativeAgents
  - Governance
excerpt: "Copilot 커넥터로 필요한 소프트웨어를 찾고, 채팅 안의 동적 양식으로 ServiceNow 요청까지 제출하는 구현 패턴입니다. SPFx 기반 Copilot UX 구성 요소의 구조와 사용자 인증, 라이선스, 테넌트 전체 권한 승인 및 지원하지 않는 양식의 처리 방식을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 소프트웨어 이름을 몰라도 신청까지: Copilot에서 ServiceNow 카탈로그 연결하기

직원은 “짧은 제품 영상을 편집해야 한다”는 업무는 알지만 회사가 제공하는 소프트웨어 이름이나 신청 메뉴까지 알지는 못합니다. 검색 결과를 잘 요약해 주는 에이전트가 있어도, 다른 포털을 열어 항목별 양식을 채워야 한다면 업무 흐름은 여전히 끊깁니다.

The Custom Engine이 2026년 12월 3일 소개한 사례는 **찾기는 Copilot 커넥터로, 신청은 채팅 속 Copilot UX 구성 요소로** 해결합니다. SharePoint가 호스팅하는 SPFx 화면에서 ServiceNow의 실제 양식 정의를 읽고, 로그인한 사용자 권한으로 신청을 제출하는 구조입니다.

원문은 제품·라이선스 설명의 기준을 **2026년 11월**로 명시합니다. Copilot UX 구성 요소는 **SPFx 1.24부터 일반 공급**된 것으로 설명되지만, 연결된 문서는 이후 바뀔 수 있습니다. 아래 내용은 발표 당시의 구현 패턴이며, 실제 도입에서는 최신 지원 범위와 계약을 확인해야 합니다.

---

## 검색과 실행의 경계를 먼저 나눕니다

![Copilot 안에서 카탈로그 검색부터 요청 제출까지 진행하는 화면](/mwkorea/assets/images/2026-12-03-CopilotServiceNowCatalogUx/image1.png)

이 사례에는 서로 다른 두 경로가 있습니다. 동기화형 Copilot 커넥터는 ServiceNow 카탈로그 항목을 Microsoft 365에 색인합니다. 구성 요소는 **Microsoft 365 Copilot Retrieval API**로 그 색인을 의미 기반 검색해 항목의 정확한 식별자를 받습니다.

반면 선택한 항목의 양식 조회와 요청 제출은 구성 요소가 **ServiceNow Service Catalog API를 직접 호출**합니다. 검색 색인은 발견을 돕고, 실제 요청의 권한 판단과 기록은 원장 시스템인 ServiceNow가 맡는 것입니다.

![커넥터로 찾고 Copilot UX 구성 요소로 실행하는 패턴](/mwkorea/assets/images/2026-12-03-CopilotServiceNowCatalogUx/image2.png)

선언형 에이전트는 텍스트 답변 대신 이 화면을 엽니다. UI와 에이전트가 같은 패키지로 배포되어야 하므로, 이 샘플의 에이전트는 Agent Builder가 아닌 **SPFx 프로젝트에서 정의하는 pro-code 선언형 에이전트**입니다.

## 사용자가 보는 다섯 단계

직원이 “영상 편집에 쓸 수 있는 소프트웨어를 찾아줘”라고 요청하면, 다음 흐름이 이어집니다.

1. Camtasia, Adobe Creative Cloud, Snagit 같은 후보가 선택 버튼이 있는 그리드로 나타납니다. 이 시점에는 ServiceNow 데이터가 바뀌지 않습니다.
2. Camtasia를 고르면 해당 항목의 ServiceNow 변수 정의로 만든 신청 양식이 열립니다.
3. 사용자가 값을 채우고, 필수 필드 검증을 통과해야 제출할 수 있습니다.
4. 제출 뒤에는 요청 번호와 ServiceNow 링크가 표시되고, 실제 사용자가 요청자로 기록됩니다.
5. 검색창이 남아 있어 다른 항목도 같은 화면에서 찾을 수 있습니다.

[원문의 ServiceNow 카탈로그 데모 영상](https://microsoft.github.io/mcscatblog/assets/posts/copilot-ux-components-servicenow/servicenow-catalog-demo.mp4)

원문은 MP4 영상을 제공하므로 원본 파일 링크를 연결했습니다. 데모의 핵심은 모델이 신청을 대신 결정하는 것이 아니라, **발견·선택·검토·제출을 한 대화 안에 배치하되 쓰기는 사용자에게 맡기는 것**입니다.

## 구현에 필요한 다섯 가지 구성

| 구성 | 역할 |
|---|---|
| 동기화형 ServiceNow Catalog 커넥터 | 카탈로그 항목을 Microsoft 365에 색인 |
| SPFx 프로젝트의 선언형 에이전트 | 필요한 UI를 여는 도구 호출 |
| Copilot UX 구성 요소 | 검색 그리드, 동적 양식, 결과 확인 제공 |
| Microsoft 365 Copilot Retrieval API | 정확한 항목 ID를 포함한 구조화 검색 결과 반환 |
| ServiceNow가 신뢰하는 Microsoft Entra ID | 사용자 토큰을 ServiceNow 사용자로 매핑 |

![사용자 브라우저, Microsoft 365, ServiceNow 사이의 상세 아키텍처](/mwkorea/assets/images/2026-12-03-CopilotServiceNowCatalogUx/image3.png)

구성 요소는 사용자 토큰으로 Entra ID 보호 API를 호출합니다. ServiceNow에는 Entra ID 기반 OIDC 신뢰와 CORS 규칙을 설정해야 하며, 두 시스템의 사용자 신원이 연결되어야 합니다. 원문 샘플은 이메일로 사용자를 매핑합니다.

[전체 샘플](https://github.com/microsoft/CopilotStudioSamples/tree/main/extensibility/copilot-ux-components/servicenow-catalog-copilot-sample)에는 SPFx 프로젝트와 Entra ID 앱 등록·ServiceNow 구성을 위한 PowerShell 스크립트가 포함됩니다. 학습·데모용이므로 운영에 쓰기 전 보안, 오류 처리, 지원 요구사항을 별도로 검토해야 합니다.

## 정확한 항목 ID는 모델의 문장이 아니라 데이터에서

에이전트는 구성 요소에 짧은 자연어 검색어를 넘깁니다. 자신의 지식 검색에서 명확히 일치하는 항목이 정확히 하나일 때는 ID도 전달할 수 있지만, 구성 요소는 형식이 유효한 ID만 받습니다.

이렇게 나누는 이유는 신청 양식을 열고 제출할 때 **정확한 항목 식별자**가 필요하기 때문입니다. 모델이 답변에 복사한 ID에 의존하지 않고 Retrieval API의 구조화 결과를 UI가 직접 사용합니다.

대신 Copilot의 자체 grounding과 구성 요소의 검색이 각각 실행되어, 텍스트와 그리드 결과가 간혹 달라질 수 있습니다. 원문은 그리드를 열 때 에이전트가 텍스트로 후보를 다시 나열하지 않도록 지시해 이 불일치를 줄입니다. 한국어 도입에서도 검색 품질뿐 아니라 “서로 다른 검색 결과를 한 답변처럼 보여주지 않는가”를 확인할 필요가 있습니다.

구성 요소는 검색 결과, 선택 항목, 요청 번호 같은 현재 상태를 Copilot에 공유합니다. 따라서 사용자가 이어서 “이 옵션들을 비교해줘”라고 묻는 흐름도 지원할 수 있습니다.

## 동적 양식도 ServiceNow 포털 전체를 대체하지는 않습니다

항목마다 별도 화면을 만들지 않도록, 양식은 API가 반환하는 변수에서 생성됩니다. 원문이 설명한 지원 유형은 텍스트, 숫자, 선택, 라디오, 체크박스, 날짜, 참조 필드 등입니다.

그러나 **ServiceNow UI 정책, 클라이언트 스크립트, 종속 필드 동작은 재현하지 않습니다.** 지원하지 않는 필수 변수나 필수 첨부파일이 있거나 주문할 수 없는 항목이면, 무리하게 제출하지 않고 해당 ServiceNow 포털 항목의 링크를 표시합니다.

운영 파일럿에서는 인기 항목의 필드 유형만 볼 것이 아니라, 복잡한 승인·입력 로직이 필요한 항목을 먼저 골라 이 경계를 확인하는 편이 안전합니다.

## 제출 버튼, 사용자 토큰, 색인 접근 제어가 각각 필요합니다

이 에이전트의 유일한 도구는 구성 요소를 여는 도구입니다. **모델이 호출할 수 있는 제출 도구는 없습니다.** 요청은 사용자가 UI의 제출 버튼을 눌렀을 때만 전송됩니다. ServiceNow에는 비밀번호가 아니라 짧은 수명의 사용자 토큰을 전달하고, 호출마다 해당 사용자의 권한을 적용합니다.

검색 접근 제어도 별개입니다. 데모 커넥터는 모두에게 보이지만 운영에서는 **“Only people with access to this data source”**로 설정하라고 원문이 안내합니다. ServiceNow Catalog 커넥터의 사용자 조건과 신원 변경 사항은 **전체 크롤링 때 동기화**되므로, 동기화형 검색을 매 요청마다 실시간 권한을 검사하는 경로와 혼동해서는 안 됩니다.

특히 SPFx API 승인 범위를 확인해야 합니다. 이 샘플의 Retrieval API용 **`ExternalItem.Read.All`** 및 ServiceNow scope 승인은 해당 구성 요소 하나에만 한정되지 않고, **테넌트의 모든 SPFx 솔루션에 적용**된다고 원문이 경고합니다. 앱 설치 담당자뿐 아니라 보안 담당자가 함께 검토할 지점입니다.

## 도입 전에 확인할 라이선스와 클라이언트

| 항목 | 원문 기준 전제조건 |
|---|---|
| 사용자 라이선스 | 사용자·개발자·테스터 각각 Microsoft 365 Copilot 필요. Copilot Workbench 테스트도 포함 |
| 사용량 과금 | Copilot UX 구성 요소 자체는 소비량 기반 요금 없음. Copilot 라이선스 사용자의 Retrieval API 포함, 동기화 커넥터 색인 추가 비용 없음 |
| 지원 클라이언트 | 지원되는 브라우저 또는 데스크톱 Copilot |
| 모바일 | 일반 공급 기준 iOS·Android 및 Teams 모바일 미지원 |
| Microsoft 365 관리 | SharePoint App Catalog 패키지 배포·API 승인, AI Administrator의 커넥터 배포, 에이전트 사용자 배포 권한 필요 |
| Entra ID | ServiceNow용 scope를 노출하는 앱 등록 |
| ServiceNow | OIDC 신뢰·CORS 설정을 위한 관리자 권한과 사용자 매핑 |

위 비용 설명은 구성 요소·검색 경로에 관한 것입니다. ServiceNow 계약이나 외부 시스템 전체가 무료라는 의미로 확대하면 안 됩니다.

## MCP Apps와 비교할 때는 호스팅과 검증 범위를 보세요

Copilot UX 구성 요소는 SharePoint가 UI를 호스팅하므로 별도 MCP 서버를 운영하지 않아도 됩니다. 대안인 **MCP Apps**는 MCP 서버가 도구와 UI를 제공하는 방식입니다.

ServiceNow 호스팅 MCP Apps를 이용하면 자체 서버는 줄일 수 있지만, 도구와 UI를 ServiceNow에서 관리하고 MCP 서버 호출에 ServiceNow AI 사용량 단위인 **assists**가 소모된다고 원문은 설명합니다. 저자들은 이 경로의 도구가 검색·양식·제출 전체를 지원하는지는 검증하지 않았습니다.

자체 호스팅 MCP Apps는 서버·인증·비용을 직접 책임지는 대신, 다른 MCP Apps 호스트에서도 UI를 재사용할 수 있습니다. 검색에도 대안이 있습니다. ServiceNow AI Search를 MCP 도구로 노출하는 연합형 커넥터 경로는 실시간 결과와 ServiceNow 측 매 요청 권한 검사를 제공할 가능성이 있지만, AI Search·MCP 설정과 assists 사용량을 고려해야 하며 **이 원문에서 시험한 경로는 아닙니다.**

이 사례에서 확인한 구현은 **동기화형 커넥터 + Retrieval API + SPFx UX 구성 요소**입니다. 검증된 경로와 가능한 대안을 구분해 PoC 범위를 잡는 것이 중요합니다.

## 한국 조직에서 시작할 만한 적용 범위

사내 소프트웨어 신청뿐 아니라 인사, 시설, 재무, 접근 권한 요청도 “이름보다 필요한 일을 설명하기 쉬운 업무”라는 공통점이 있습니다. 첫 도입은 지원 가능한 양식 유형이 분명한 소수 카탈로그로 시작하고, 실제 사용자 신원 매핑, 검색 접근 제어, 제출 전 확인, 포털로의 전환 조건을 함께 점검하는 것이 좋습니다.

이 패턴의 가치는 자동 제출을 늘리는 데 있지 않습니다. **검색은 자연어로 쉽게 만들고, 변경은 사람과 원장 시스템의 통제 아래 두는 것**이 Copilot을 실무 업무 흐름에 연결하는 핵심입니다.

> 출처: [Search and Request ServiceNow Catalog Items Inside Microsoft 365 Copilot with Copilot UX Components](https://microsoft.github.io/mcscatblog/posts/copilot-ux-components-servicenow/) — The Custom Engine, Suparna Banerjee. 자세한 내용은 원문 참조.
