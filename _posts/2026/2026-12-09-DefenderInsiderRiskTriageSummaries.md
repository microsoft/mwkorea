---
title: "Defender에서 내부자 위험을 먼저 읽다: IRM 에이전트 요약과 바뀐 GA 일정"
date: 2026-12-09T00:00:00 KST
categories:
  - Copilot
tags:
  - MicrosoftPurview
  - MicrosoftDefender
  - InsiderRiskManagement
  - Agent
  - SecurityOperations
  - PublicPreview
excerpt: "Microsoft Purview의 IRM triage agent 요약이 Defender 알림 큐에 표시되어 초기 조사 맥락을 빠르게 파악하도록 돕습니다. IRM 알림 공유와 에이전트 활성화가 전제조건입니다. 2026년 12월 8일 갱신 공지를 기준으로, 2027년 1~2월로 조정된 GA 일정과 조사 흐름을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Defender에서 내부자 위험을 먼저 읽다: IRM 에이전트 요약과 바뀐 GA 일정

보안 알림을 처음 검토할 때는 어떤 위험인지, 무엇을 더 조사해야 하는지 맥락을 빠르게 잡는 일이 중요합니다. 내부자 위험 정보를 확인하려고 도구를 오가는 과정이 길어지면 초기 분류에도 시간이 들어갑니다.

Microsoft는 **Purview Insider Risk Management의 triage agent가 만든 요약을 Microsoft Defender 알림 큐에서도 보여 주는 기능**을 안내하고 있습니다. 기존 MC1438568은 2026년 7월 24일 처음 공개됐으며, 이번에는 **12월 8일 일정 변경으로 갱신된 공지**입니다. 이 글의 12월 9일 날짜는 수집 피드가 제공한 갱신 시각을 KST로 환산한 기준이며, 기능의 최초 발표일을 뜻하지 않습니다.

---

## Defender에서 어떤 내용을 볼 수 있나요?

조건을 충족하는 Insider Risk Management 알림에는 **AI가 생성한 조사 요약**이 표시됩니다. 원문이 예로 든 내용은 다음과 같습니다.

- 알림 분류
- 조사에서 확인한 내용
- 식별된 위험 패턴
- 관련 사용자 맥락

이 요약은 Defender에서 초기 알림을 분류하고 검토할 때 필요한 맥락을 제공합니다. 더 깊은 분석이 필요하면 **Microsoft Purview의 전체 조사 경험으로 이동**할 수 있습니다. Purview 조사를 없애거나 Defender가 모든 조사 단계를 대체한다는 발표는 아닙니다.

![Microsoft Defender에 표시되는 Insider Risk Management triage agent 요약 예시](/mwkorea/assets/images/2026-12-09-DefenderInsiderRiskTriageSummaries/image1.png)

## 모든 Defender 알림에 자동으로 생기는 기능은 아닙니다

원문이 제시한 전제조건은 **IRM 알림을 Defender와 공유하고 있으며, IRM triage agent가 활성화되어 작동 중인 조직**입니다. 그중 지원되는 알림에 요약이 나타납니다.

| 확인 항목 | 준비 상태 |
|---|---|
| Purview IRM → Defender 알림 공유 | 공유가 설정되어 있어야 함 |
| IRM triage agent | 배포되고 활성 상태여야 함 |
| 검토 위치 | 웹의 Microsoft Defender 알림 경험 |
| 추가 심층 조사 | 필요 시 Microsoft Purview에서 진행 |

전제조건을 충족한 조직에는 배포 후 기능이 자동 적용됩니다. 기존 IRM·Defender 간 알림 공유 설정은 유지되며, 원문은 기존 구성이나 워크플로에 영향이 없다고 설명합니다.

반대로 공유 설정이나 에이전트 활성화가 없는 조직에 대해서는 “추가 조치 없이 바로 사용”한다고 안내해서는 안 됩니다. 이번 공지만으로 기본 라이선스에 모든 에이전트 사용 권한이 포함된다고 단정할 수도 없습니다.

## GA 일정은 2027년으로 조정됐습니다

이번 갱신에서 가장 주의할 부분은 **일반 공급 일정이 뒤로 이동했다는 점**입니다.

| 단계 | 12월 8일 갱신 공지의 계획 | 종전 GA 계획과 차이 |
|---|---|---|
| Public Preview | 2026년 8월 중순 시작, 9월 초 완료 예상으로 안내 | 이번 공지에 기재된 프리뷰 일정 |
| General Availability — Worldwide | 2027년 1월 하순 시작, 2월 완료 예상 | 기존 2026년 12월 초 시작·12월 하순 완료에서 변경 |

프리뷰 일정이 과거라고 해서 이 글 작성 시점에 모든 조직에서 GA로 사용할 수 있다는 뜻은 아닙니다. 배포 계획은 **프리뷰와 GA를 나누어** 보고, 실제 환경에서 기능 제공 여부도 확인해야 합니다.

## 보안 운영팀이 준비할 일

이미 전제조건을 충족했다면 별도 필수 조치는 없습니다. 다만 운영 준비를 위해 다음 순서로 점검할 수 있습니다.

1. Purview IRM 알림이 Microsoft Defender로 공유되고 있는지 확인합니다.
2. IRM triage agent가 배포되어 활성 상태인지 확인합니다.
3. 분석가에게 Defender에서 요약을 읽고, 필요하면 Purview로 넘어가는 흐름을 안내합니다.
4. 내부자 위험 알림 조사 매뉴얼의 화면과 배포 일정을 갱신합니다.

원문이 연결하는 검토 위치는 [Microsoft Defender 알림](https://sip.security.microsoft.com/alerts)과 [Microsoft Purview 내부자 위험 알림](https://sip.purview.microsoft.com/insiderriskmgmt/unifiedalertspage)입니다. 실제 접근은 조직의 권한과 설정에 따릅니다.

## AI 요약의 편의와 조사 판단은 구분하세요

공지의 준수 고려사항은 **고객 데이터와 상호작용하는 AI·에이전트 기능에 해당한다**고 명시합니다. 요약은 IRM 알림 데이터에서 도출한 조사 맥락이므로, 단순한 화면 배치 변경으로만 취급해서는 안 됩니다.

운영 관점에서는 요약을 초기 판단의 보조 자료로 사용하고, 중요한 조치는 근거 알림과 전체 조사 내용을 대조해 결정하는 것이 좋습니다. 이는 도입 권고이며, 원문은 탐지 정확도 수치나 자동 확정 판정, 자동 차단 기능을 발표하지 않습니다.

## 마무리

IRM triage agent 요약은 **Defender에서 빠르게 맥락을 잡고 Purview에서 깊이 조사하는 연결 지점**입니다. 기존 공유 설정과 에이전트 활성화를 먼저 확인하고, 2027년으로 조정된 GA 일정을 내부 배포 계획에 반영하세요.

> **출처**: [MC1438568 — Microsoft Purview | Insider Risk Management triage agent summaries available in Microsoft Defender](https://mc.merill.net/message/MC1438568), 2026년 12월 8일 갱신본. [Microsoft 365 Roadmap 567472](https://www.microsoft.com/microsoft-365/roadmap?filters=&searchterms=567472). **실제 출시 일정·기능은 변경될 수 있습니다.**
