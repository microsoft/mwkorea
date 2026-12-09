---
title: "영업·서비스 에이전트도 사용량 과금: Copilot Credits와 지출 정책을 준비하세요"
date: 2026-12-09T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - SalesDevelopmentAgent
  - ServiceAgent
  - Agent365
  - CopilotCredits
  - Frontier
  - Governance
excerpt: "Sales Development Agent와 Service Agent in Microsoft 365가 2026년 12월 7일부터 Copilot Credits를 사용하는 유료 공개 프리뷰로 전환됩니다. Frontier 등록, 라이선스, 관리자 활성화와 지출 정책이 핵심 조건입니다. 기존 에이전트의 한시적 정책 유예와 Agent Manager에 합산되는 사용량을 구분해 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 영업·서비스 에이전트도 사용량 과금: Copilot Credits와 지출 정책을 준비하세요

에이전트 시범 도입에서 놓치기 쉬운 질문은 “누가 활성화하고, 누구의 사용량으로 비용을 집계할 것인가”입니다. 특히 영업과 서비스처럼 여러 사람이 여러 에이전트 인스턴스를 운영한다면 라이선스 확인만으로 준비가 끝나지 않습니다.

Microsoft는 **Sales Development Agent와 Service Agent in Microsoft 365가 2026년 12월 7일부터 Copilot Credits를 소비하는 유료 공개 프리뷰에 들어간다**고 안내했습니다. 두 에이전트는 Microsoft 365 관리 센터의 Agent 365를 통해 관리·거버넌스를 적용합니다. 아래는 12월 8일 공개된 MC1584660 기준입니다.

---

## 어떤 에이전트의 과금이 바뀌나요?

| 에이전트 | 원문이 설명하는 역할 |
|---|---|
| Sales Development Agent | 잠재 고객 조사, 개인화된 접촉, 후속 대화 관리, 검증된 영업 기회를 판매자에게 인계 |
| Service Agent in Microsoft 365 | 지원팀 밖의 직원도 Outlook, Teams, Word, Excel, PowerPoint에서 고객을 직접 도울 수 있도록 지원 |

12월 7일부터 Sales Development Agent 사용량이 Copilot Credits로 청구되고, Service Agent도 Frontier에 진입하면서 동일한 사용량 과금이 적용됩니다.

**두 에이전트 모두 기본적으로 켜져 있지 않습니다.** 사용자가 접근하려면 관리자가 먼저 조치해야 하므로, 이번 공지를 테넌트 내 전체 사용자의 자동 활성화 공지로 해석하면 안 됩니다.

## 유료 프리뷰와 GA 표기를 혼동하지 마세요

원문의 본문은 적용 상태를 **paid public preview**, 적용 프로그램을 **Frontier**라고 명확히 설명합니다. 반면 배포 일정 항목에는 **General Availability (Worldwide): 2026년 12월 초 시작**이라는 문구가 함께 실려 있습니다.

이 글에서는 두 표현의 차이를 숨기지 않고 그대로 구분합니다. **일정란의 GA 표기만으로 에이전트가 Frontier를 벗어나 정식 GA가 됐다고 단정하지 않습니다.** 원문도 이 안내가 Frontier 프로그램에 적용되며 GA 시 요구사항이 바뀔 수 있다고 덧붙입니다.

도입 검토는 우선 원문 본문의 유료 프리뷰 조건으로 진행하고, 실제 활성화 시점에는 최신 배포·라이선스 안내를 다시 확인하는 것이 안전합니다.

## 공통 전제조건: Frontier, 과금, 보안 통제

원문이 두 에이전트에 공통으로 제시하는 조건은 다음과 같습니다.

- **테넌트의 Frontier 프로그램 등록**: 최소 1개의 Microsoft 365 Copilot 또는 E7 라이선스 필요
- **비용 책임 사용자에 대한 Copilot Credits 사용량 청구 활성화**
- **필요한 Microsoft 보안·거버넌스 통제 마련**

여기서 “테넌트에 최소 1개의 라이선스가 필요하다”는 조건을 모든 사용자의 추가 이용 조건이 사라진다는 뜻으로 확대해서는 안 됩니다. 전체 전제조건은 [Copilot Credits Guide](https://aka.ms/CopilotCredits/LicensingGuide)와 에이전트별 배포 문서에서 확인해야 합니다.

사용량과 예상 지출을 검토할 때는 [Copilot Credit Estimator](https://aka.ms/CopilotCreditsEstimator)를 참고할 수 있습니다. 이번 MC 공지는 **행동별 크레딧 단가나 고정 월 요금 숫자를 제시하지 않습니다.** 이를 임의로 계산해 확정 비용처럼 안내하지 않습니다.

## 기존 에이전트의 60일 유예는 무료 기간이 아닙니다

기존 에이전트는 **2026년 12월 7일 이후 60일 또는 해당 Frontier 라이선스 만료일 중 더 이른 시점까지** 지출 정책 없이 정상 운영을 계속할 수 있다고 안내되어 있습니다. 그 이후에는 활성 지출 정책이 필요합니다.

중요한 구분은 **“지출 정책 없이 운영 가능한 유예”와 “사용료 면제”는 다르다**는 것입니다. 같은 공지는 12월 7일부터 사용량이 Copilot Credits로 청구된다고 설명합니다. 60일을 무료 사용 기간으로 안내해서는 안 됩니다.

또한 이 유예는 원문이 설명한 **기존 에이전트**의 조건입니다. 신규 배포의 과금·활성화 요건을 생략해도 된다는 근거로 사용하지 마세요.

## 지출 정책은 Agent Manager까지 포함해야 합니다

청구 관리자는 Microsoft 365 관리 센터에서 **Copilot Credits 지출 정책**을 구성하고, 정책 범위에 두 에이전트가 모두 포함되는지와 **모든 Agent Manager를 포괄하는지** 확인해야 합니다.

두 종류 에이전트의 모든 인스턴스에서 발생한 사용량은 **해당 Agent Manager에 누적**되며, 적용되는 한도와 공유 정책 한도 모두에 계산됩니다. 인스턴스 하나의 사용량만 보고 전체 비용 여유가 충분하다고 판단하지 않는 것이 중요합니다.

실무적으로는 담당 Agent Manager, 인스턴스 목록, 적용 정책과 한도를 함께 대조하는 점검표를 만들 수 있습니다. 이는 운영 권고이며, 원문이 새로운 별도 분석 대시보드나 자동 비용 최적화 기능을 발표한 것은 아닙니다.

## 활성화 전 확인할 문서

배포하거나 계속 사용할 계획이 있는 조직은 지출 정책과 보안·준수 검토를 준비하세요. 원문은 해당 계획이 없는 조직에는 별도 조치가 필요하지 않다고 설명합니다.

1. [Sales Development Agent 개요](https://learn.microsoft.com/dynamics365/sales/sales-dev-agent/sales-development-agent-overview)에서 적용 시나리오를 확인합니다.
2. [Sales Development Agent 활성화 안내](https://learn.microsoft.com/dynamics365/sales/sales-dev-agent/activate-agent?branch=sda-topics)를 검토합니다.
3. [Service Agent in Microsoft 365 구성 안내](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-service-agent)를 확인합니다.
4. 두 에이전트를 켜기 전 보안·컴플라이언스 담당자와 적용 범위를 검토합니다.

연결한 문서는 이후 바뀔 수 있습니다. 위 본문에 정리한 내용은 **MC1584660 공개 시점의 조건**이며, 최신 문서에 별도 변경이 있다면 시점을 구분해서 적용해야 합니다.

## 마무리

이번 공지의 핵심은 기능 소개보다 **사용량 과금과 운영 책임의 연결**입니다. Frontier 참여 여부만 확인하지 말고, Copilot Credits 청구 준비, Agent Manager별 누적 사용량, 공유 지출 정책을 함께 점검해야 시범 운영에서 지속 운영으로 안전하게 넘어갈 수 있습니다.

> **출처**: [MC1584660 — Sales Development Agent and Service Agent in Microsoft 365: Copilot Credits billing](https://mc.merill.net/message/MC1584660). 일정 확인: [Microsoft 365 Roadmap](https://www.microsoft.com/microsoft-365/roadmap) — 해당 공개 공지에는 개별 Roadmap ID가 명시되어 있지 않습니다. **실제 출시 일정·기능은 변경될 수 있습니다.**
