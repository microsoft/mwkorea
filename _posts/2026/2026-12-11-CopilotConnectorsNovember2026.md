---
title: "질문에서 실행까지: 11월 Copilot 커넥터 업데이트와 기업 시스템 연결"
date: 2026-12-11T00:00:00 KST
categories:
  - Copilot
tags:
  - CopilotConnectors
  - WorkIQ
  - MCP
  - Salesforce
  - ServiceNow
excerpt: "Copilot 커넥터가 Work IQ와 외부 에이전트 런타임으로 확장되고, Chat·Cowork의 쓰기 액션이 GA로 제공됩니다. Salesforce 프리뷰, ServiceNow 실시간 연동, 관리자 배포 제어를 원문 기준으로 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 질문에서 실행까지: 11월 Copilot 커넥터 업데이트와 기업 시스템 연결

CRM, IT 서비스 관리, 프로젝트 도구에 정보가 흩어져 있으면 AI도 업무의 일부만 이해합니다. Microsoft의 **11월 Copilot Connectors 업데이트**는 이 연결을 검색에서 실행까지 확장합니다. 원문 RSS 발행 시각은 한국 시간 12월 11일이며, 업데이트 명칭의 기준 월과는 다릅니다.

핵심은 한 번 연결한 소스를 Copilot과 Work IQ 기반 에이전트에서 재사용하고, 필요한 경우 사용자가 승인한 변경을 원본 시스템에 반영하는 것입니다. 커넥터가 보인다는 사실과 해당 사용자가 데이터·작업 권한을 가졌다는 사실은 구분해야 합니다.

---

## Work IQ로 연결 범위가 넓어집니다

원문은 동기화형과 연합형 커넥터가 Work IQ의 MCP, A2A, REST 인터페이스에 참여한다고 설명합니다. Microsoft Foundry, Copilot Studio, GitHub Copilot뿐 아니라 ChatGPT, Claude 또는 자체 런타임의 에이전트에서도 Work IQ API를 통해 활용하는 방향입니다.

API의 역할도 나뉩니다. **Copilot tools**는 연결된 업무 소스를 포함한 종합 답변·에이전트용 문맥을 제공하고, **discovery·entity-operation tools**는 스키마 탐색과 원본 데이터 읽기·쓰기 작업을 돕습니다. 관리 지점은 Microsoft 365 관리 센터와 Agent 365입니다.

## Chat과 Cowork의 쓰기 액션은 GA

연결된 앱의 레코드를 생성·수정·삭제하는 액션이 Copilot Chat과 Cowork에서 **일반 공급(GA)** 됩니다. Copilot이 작업을 제안하면 사용자가 내용을 검토하고 승인한 후 실행하는 흐름입니다.

Teams 회의에서 결정한 사항을 CRM 활동과 Jira 작업으로 등록하거나, Outlook 에스컬레이션을 제품 이슈로 정리할 수 있습니다. 다만 실제 지원 작업은 커넥터 정의, 인증 계정과 원본 권한에 달려 있습니다.

## Salesforce와 ServiceNow의 차이

| 구분 | Salesforce / Copilotforce | ServiceNow ITSM |
|---|---|---|
| 원문 상태 | Public Preview | 관리자 게시형 커넥터로 제공 |
| 연결 기반 | Salesforce beta MCP server | 조직별 ServiceNow ITSM MCP server |
| 주요 활용 | 고객·기회 분석, 계정 계획, 파이프라인·갱신 검토 | 장애 조회, 유사 사건 검색, 작업 메모·담당자·상태 변경 |
| 권한 | Salesforce 사용자, 필드 수준 보안·영역별 접근 준수 | 사용자 인증·원본 권한·Microsoft 365 거버넌스 |

Salesforce 스킬 수는 원문 요약의 **39개 이상**과 상세 설명의 **38개 이상**이 서로 다릅니다. 따라서 확정 개수로 단정하기보다 제공되는 판매 스킬 목록을 실제 카탈로그에서 확인하는 편이 정확합니다.

ServiceNow는 관리자가 **Copilot > Connectors**에서 MCP URL과 OAuth 2.0 클라이언트 정보를 등록하고 사용자·그룹 또는 조직 전체에 게시합니다. 원문은 생성 후 **30분 내 테스트 가능**하다고 안내합니다. 지식 문서·카탈로그 검색에는 동기화형을, 시시각각 바뀌는 장애·티켓에는 실시간 연합형을 함께 쓰는 구성이 유용합니다.

원문에는 Salesforce 연동 데모 영상이 포함되어 있습니다. [원문에서 데모와 설정 안내를 확인할 수 있습니다](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/microsoft-copilot-connectors-update-november-2026/4580344).

## 새 소스와 개발자 지원

카탈로그는 **400개 이상**의 커넥터를 제공하며, 법률 17개·소프트웨어 5개를 합친 **22개 신규 커넥터**가 GA라고 설명합니다. 원문에 제시된 품질 평가는 ClinicalTrials.gov의 Work IQ 답변이 **71.0% → 89.5%**, PubMed의 Copilot Chat 답변이 **84.1% → 86.4%**입니다. 특정 평가 결과이지 모든 고객 업무의 정확도 보장은 아닙니다.

개발자는 지역·클러스터·환경 선택에 따라 달라지는 **매개변수형 MCP URL**, 방화벽 허용 목록에 사용할 **고정 송신 IP**, Chat·Office·Cowork 간 인증 공유를 검토할 수 있습니다. 인증 공유 서비스 사용 커넥터는 원문 기준 63개이며, CIMD 지원은 향후 계획입니다.

## 관리자 도입 체크포인트

신규 플러그인·에이전트를 기본 차단한 뒤 필요한 것만 허용하거나, 테넌트의 사용 가능 대상을 먼저 제한하고 개별 커넥터를 단계 배포할 수 있습니다. 전역 제어는 Microsoft 게시 커넥터에도 적용됩니다.

초안 연결·배포 대상 확대 이메일 알림은 **프리뷰**, Graph connector agent **4.0.7**의 Jira Data Center·온프레미스 Confluence 증분 ID 크롤링은 **비공개 프리뷰**입니다. 모든 기능을 GA로 묶어 도입 일정에 넣지 않아야 합니다.

한국 기업에서는 읽기와 쓰기 작업을 분리해 PoC를 시작하고, 서비스 계정 범위·외부 데이터 이용 약관·변경 승인·감사 로그를 함께 점검하는 것이 좋습니다. 제품별 세부 전제조건은 [Copilot connectors 문서](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors)에서 확인하세요.

> 출처: [Microsoft Copilot Connectors Update: November 2026](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/microsoft-copilot-connectors-update-november-2026/ba-p/4580344) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
