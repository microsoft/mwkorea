---
title: "타사 에이전트도 한눈에, Agent 365 Connected Platforms의 연결·ID·위험 관리"
date: 2026-12-17T00:00:00 KST
categories:
  - Copilot
tags:
  - Agent365
  - ConnectedPlatforms
  - MicrosoftEntra
  - AgentID
  - Observability
  - Governance
excerpt: "Microsoft Agent 365는 Connected Platforms로 외부 플랫폼의 적격 에이전트를 공통 레지스트리에 연결합니다. 11개 플랫폼의 Entra Agent ID 지원 확대, 안내형 설정과 동적 위험 프리뷰를 플랫폼별 차이와 함께 살펴봅니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 타사 에이전트도 한눈에, Agent 365 Connected Platforms의 연결·ID·위험 관리

여러 부서가 서로 다른 플랫폼에서 에이전트를 만들기 시작하면, IT와 보안팀의 첫 질문은 단순해집니다. **어떤 에이전트가 있고, 누가 운영하며, 무슨 일을 하고 있는가?** 이를 모르면 접근 검토나 장애 조사도 출발하기 어렵습니다.

Microsoft는 한국 시간 **2026년 12월 17일** Agent 365 Blog에서 **Connected Platforms**를 중심으로 타사 에이전트를 가시화하는 방식을 설명했습니다. Microsoft Agent 365의 레지스트리에 외부 플랫폼의 적격 에이전트를 동기화하고, 플랫폼이 제공하는 활동·위험 정보를 함께 살펴보는 접근입니다.

단, 하나의 목록에 보인다고 모든 플랫폼에서 같은 수준으로 관찰하고 통제할 수 있는 것은 아닙니다. 원문은 **활동 모니터링이 프리뷰이며 플랫폼마다 커버리지가 다르다**고 분명히 밝힙니다.

---

## 외부 에이전트를 가져오되 실행 위치는 바꾸지 않습니다

관리자가 지원 플랫폼을 연결하면 Agent 365가 그 플랫폼의 적격 에이전트를 **Microsoft 365 agent registry**에 동기화합니다. **에이전트는 기존 플랫폼에서 계속 실행되고 코드는 그대로 유지**됩니다. 이를 Microsoft 환경으로의 실행 이전이나 자동 재개발로 이해하면 안 됩니다.

외부 플랫폼이 텔레메트리를 제공하는 경우 **Activity 탭**에서 제공 가능한 세션, 예외, 실행 시간, 도구 호출 정보를 확인할 수 있습니다. 어떤 항목이 보이는지는 연결별로 다릅니다.

외부 에이전트가 보이는 경로도 구분해야 합니다. 원문은 직접 개발한 에이전트용 **Agent 365 SDK**, 지원 플랫폼을 연결하는 **Connected Platforms**, 지원되는 비관리 에이전트를 드러내는 **discovery**를 각각 언급합니다. 이번 글의 중심은 두 번째 경로입니다.

## Entra Agent ID 지원이 확대되는 11개 플랫폼

Ignite에서 발표한 확장 대상은 다음 **11개 플랫폼**입니다.

| 플랫폼 | 플랫폼 |
|---|---|
| Salesforce Agentforce | Amazon AgentCore |
| Google Vertex AI | Databricks |
| Snowflake | Anthropic Claude Managed Agents |
| OpenAI | Oracle |
| SAP | ServiceNow |
| UiPath | |

원문에 따르면 이들 플랫폼에서 Connected Platforms를 통해 동기화되는 에이전트에는 **Microsoft Entra Agent ID가 자동 할당**됩니다. 사용자 동작과 에이전트 동작을 구분할 수 있는 고유 신원을 갖고 레지스트리에 나타나는 것입니다.

지원 확대는 원문 시점에 롤아웃 중이며 **2026년 12월 중 완료 예정**으로 안내됩니다. 제어 기능, 가용성, 세부 역량은 플랫폼별로 다릅니다. ID가 생긴다는 사실만으로 모든 보안 정책이 동일하게 적용된다고 가정하지 마세요.

## 권한을 주기 전에 지원 범위를 보는 안내형 설정

Ignite에서 **프리뷰**로 발표한 새 설정 경험에서는 Microsoft 365 관리 센터의 **Add connection**에서 에이전트 플랫폼, 도구 카탈로그 또는 게이트웨이를 선택합니다.

![Agent 365 Connected Platforms 연결 설정 화면](/mwkorea/assets/images/2026-12-17-Agent365ConnectedPlatformsVisibility/image1.png)

에이전트 플랫폼을 선택하면 **What’s supported in Agent 365** 패널에서 해당 연결의 레지스트리, 관측 가능성, 거버넌스, 보안, 비용 관련 지원 범위를 확인할 수 있습니다. 이후 마법사가 범위 선택, 접근 권한 부여, 연결 검토를 안내합니다.

원문이 설명한 운영 개선도 **지원되는 연결에 한정**됩니다.

- 조직 수준 연결 하나로 여러 계정이나 프로젝트를 포괄할 수 있습니다.
- Workload identity federation이 지원되면 저장·교체해야 하는 비밀 대신 수명이 짧은 토큰을 활용할 수 있습니다.
- 연결 생성 시 첫 동기화가 시작됩니다.
- 예약 동기화를 지원하는 연결에서는 이후 추가·변경 사항을 반영할 수 있습니다.

실제 권한과 설정 방법은 [플랫폼별 연결 가이드](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms)에서 확인해야 합니다. 마법사가 있다는 이유로 원본 플랫폼의 접근 검토를 생략해서는 안 됩니다.

## 동적 에이전트 위험은 조사 우선순위를 돕는 프리뷰

**Dynamic agent risk**는 Defender, Entra, Purview의 신호와 에이전트 노출 정도·침해 시 잠재적 영향을 결합해 위험 수준을 갱신합니다. 지원 에이전트의 레지스트리에서 위험 수준을 확인하는 기능은 **프리뷰**입니다.

Microsoft는 Check Point, Cyera, Darktrace, Zenity의 런타임 신호를 **Microsoft Sentinel**을 통해 위험 평가에 연결하는 협력도 발표했습니다. 각 파트너 신호의 실제 가용성은 해당 통합의 롤아웃에 달려 있습니다.

즉, 위험 수준은 우선 조사할 대상을 좁히는 맥락이지, 모든 타사 에이전트가 이미 완전한 위험 평가나 자동 차단을 제공한다는 뜻은 아닙니다.

## 한국 조직은 연결별 지원표부터 만드세요

초기 도입에서는 보유 에이전트 플랫폼별로 **등록 가능 여부, 활동 데이터 범위, ID 제공, 권한 방식, 비용 데이터 지원**을 비교하는 것이 좋습니다. 특히 비용 기능이 지원 패널에 포함된다고 해서 모든 연결에 같은 사용량·비즈니스 가치 지표가 제공되는 것은 아닙니다.

원문이 2027년 과제로 설명한 플랫폼 간 소유권·접근 검토 개선도 현재 제공 기능과 구분해야 합니다. 먼저 IT와 보안팀이 동일한 에이전트 레코드에서 장애·위험 맥락을 함께 확인하는 작은 운영 사례부터 검증해 보세요.

## 마무리

Connected Platforms의 핵심은 **실행 플랫폼은 유지하면서 관리의 출발점을 공유하는 것**입니다. [타사 에이전트 관측 문서](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/third-party-agent-observability)와 [Entra 에이전트 ID 설명](https://learn.microsoft.com/en-us/entra/agent-id/what-are-agent-identities)을 함께 읽고, 프리뷰와 플랫폼별 차이를 반영해 운영 범위를 정하세요.

> **출처**: [How Microsoft Agent 365 brings third-party agents into view](https://techcommunity.microsoft.com/t5/agent-365-blog/how-microsoft-agent-365-brings-third-party-agents-into-view/ba-p/4583016) — Agent 365 Blog. 자세한 내용은 원문 참조.
