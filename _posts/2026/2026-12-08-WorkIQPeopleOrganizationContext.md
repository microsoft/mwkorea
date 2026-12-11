---
title: "우리 회사의 인원·조직·스킬을 이해하는 Copilot: Work IQ 조직 문맥"
date: 2026-12-08T00:00:00 KST
categories:
  - Copilot
tags:
  - WorkIQ
  - PeopleAnalytics
  - WorkforceIntelligence
  - Governance
excerpt: "Work IQ가 신뢰할 수 있는 인사·조직 데이터와 회사 고유의 정의를 결합합니다. GA로 롤아웃되는 데이터·분석 기능과 Frontier의 Workforce Insights Agent·Cowork 플러그인을 구분합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 우리 회사의 인원·조직·스킬을 이해하는 Copilot: Work IQ 조직 문맥

“우리 부문 인원은 몇 명인가요?”는 쉬운 질문처럼 보이지만 계약직 포함 여부와 기준 조직, 직군 정의에 따라 답이 달라집니다. 숫자만 연결해서는 회사가 쓰는 의미까지 전달하기 어렵습니다.

Work IQ의 people and org context는 **권위 있는 데이터, 조직별 정의, 분석 추론, 스킬 정보**를 함께 제공하는 접근입니다. 원문은 Ignite 발표 내용을 다루며 RSS 시각은 한국 시간 12월 8일입니다.

---

## 세 가지 원칙

| 원칙 | 의미 |
|---|---|
| Governed | 신뢰할 수 있는 인사·조직 데이터를 기존 권한 안에서 사용 |
| Intelligent | 건수·비율·평균·순위·분포 같은 계산과 비교 수행 |
| Contextualized | 회사 고유의 속성 정의·용어·지침에 맞춰 해석 |

직원은 전문성을 가진 동료를 찾고, 리더는 조직의 계층·관리 범위·스킬 분포를 탐색하며, HR은 일관된 정의를 바탕으로 자문할 수 있습니다.

![회사 고유 용어를 이해하는 조직 문맥](/mwkorea/assets/images/2026-12-08-WorkIQPeopleOrganizationContext/image1.png)

## 데이터 연결과 문맥 설정은 별개입니다

Microsoft 365 Organizational Data Service는 HRIS 자동 수집, 품질 진단과 AI 기반 개선을 위한 데이터 기반을 제공합니다. 외부 HR·채용·인재 시스템은 전용 Copilot 커넥터로 연결할 수도 있습니다.

그 위에서 **Workforce Insights Agent**가 속성 설명, 인원 집계 기준, 조직 용어를 설정하고 답변 변화를 검증하는 공간 역할을 합니다. 예를 들어 “우리 회사에서 headcount에 포함하는 employee type은 무엇인가”를 명확히 해야 합니다.

![회사 정의를 반영한 Copilot 답변 예시](/mwkorea/assets/images/2026-12-08-WorkIQPeopleOrganizationContext/image2.png)

관리자와 HR 분석 담당자는 “이 인원 수를 어떻게 계산했는지 설명해 줘” 또는 “첨부한 용어집을 기준으로 조직 답변을 개선해 줘”처럼 검증할 수 있습니다. 원문 기준 Agent는 Microsoft 365 Copilot 라이선스 보유 조직의 Frontier에서 접근합니다.

## Cowork의 Workforce Intelligence 플러그인

Frontier의 플러그인은 질문을 넘어 반복 가능한 분석 흐름을 지원합니다. 초기 스킬은 조직 스냅샷, 팀의 People Skills 분포, 재사용·공유 가능한 조직 대시보드입니다.

![리더가 조정하는 조직 분석 대시보드 예시](/mwkorea/assets/images/2026-12-08-WorkIQPeopleOrganizationContext/image3.png)

“인원, 조직 깊이, 평균 관리 범위, 관리자 비중, 채용률을 하위 조직별로 보여 줘” 같은 요청을 시작점으로 삼을 수 있습니다. 다만 자동 분석 결과는 기준 데이터와 산식을 검토한 뒤 사용해야 합니다.

## 12월까지의 롤아웃 구분

| 기능 | 원문 상태 |
|---|---|
| 표준·사용자 지정 속성의 권위 있는 조직 데이터 | GA |
| 계산·비교를 수행하는 분석 추론 | GA |
| 조직별 스킬 인사이트 | GA |
| 회사 고유의 조직 문맥 | Frontier |
| Agent의 문맥·속성 설정 | Frontier |
| Cowork 플러그인의 도메인 스킬 | Frontier |

![조직 데이터와 문맥을 설정·검증하는 경험](/mwkorea/assets/images/2026-12-08-WorkIQPeopleOrganizationContext/image4.png)

표는 원문이 안내한 **12월까지의 순차 롤아웃** 기준이며 모든 테넌트에서 같은 날 켜진다는 뜻은 아닙니다.

## 개인 성과 감시와는 다른 목적입니다

원문은 이 기능이 조직을 이해하기 위한 것이며 **직원 개인 성과를 모니터링하기 위한 것이 아니라고 명시**합니다. 기존 Copilot 권한과 데이터 접근 설정을 따라야 합니다.

제한된 데이터 처리 지원 확대는 향후 투자로 설명하므로 현재 기능으로 간주하면 안 됩니다. 한국 조직에서는 HR·개인정보 담당자와 함께 집계 기준, 접근 대상, 공유 가능한 대시보드 범위를 먼저 정하고 실제 답변을 표본 검증하는 것이 좋습니다.

> 출처: [Copilot that understands your organization: Introducing people and org context in Work IQ](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/copilot-that-understands-your-organization-introducing-people/ba-p/4573356) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
