---
title: "Copilot 라이선스 수가 달라 보인다면? 사용량 보고서의 새 분류 기준"
date: 2026-12-15T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - CopilotChat
  - VivaInsights
  - CopilotDashboard
  - CopilotAnalytics
excerpt: "Microsoft 365 관리 센터와 Viva Insights Copilot Dashboard가 라이선스 사용자 분류 기준을 Graph-grounded chat 서비스 플랜으로 맞춥니다. 라이선스 자체나 사용자 경험을 변경하는 업데이트는 아니지만, 일부 조직은 사용자 수와 활성 사용자 비율의 일회성 변화를 볼 수 있습니다. 적용 일정과 보고서 해석 시 주의점을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot 라이선스 수가 달라 보인다면? 사용량 보고서의 새 분류 기준

Copilot 사용량 대시보드에서 유료 라이선스 사용자 수가 줄어 보인다고 해서, 곧바로 라이선스가 회수되었거나 도입이 후퇴했다고 판단하면 안 되는 시점입니다. 보고서가 사용자를 나누는 기준이 바뀌기 때문입니다.

Microsoft는 2026년 12월 15일 메시지 센터 공지 **MC1593018**에서 Microsoft 365 관리 센터의 Copilot Chat·Copilot 사용량 보고서와 Viva Insights Copilot Dashboard의 사용자 분류 기준을 변경한다고 안내했습니다.

새 기준은 **Microsoft Copilot with Graph-grounded chat** 서비스 플랜의 활성화 여부입니다. 이번 업데이트 자체는 **사용량 보고만 변경**하며, 보유 라이선스나 사용자가 보는 Copilot Chat 경험을 바꾸지는 않습니다.

---

## 기존 기준과 새 기준

Microsoft 365 Copilot 라이선스에는 여러 서비스 플랜이 포함되어 있고, 관리자는 개별 플랜을 켜거나 끌 수 있습니다. 기존 보고서는 그중 어떤 Copilot 서비스 플랜이든 하나라도 켜져 있으면 라이선스 사용자로 집계했습니다.

업데이트 후에는 전체 Copilot Chat 경험을 제어하는 서비스 플랜과 보고서의 분류 기준을 일치시킵니다.

| 구분 | 보고서에서 Copilot 라이선스 사용자로 분류하는 기준 |
|---|---|
| 기존 | Copilot 서비스 플랜 중 하나라도 활성화 |
| 변경 후 | **Microsoft Copilot with Graph-grounded chat** 서비스 플랜 활성화 |

따라서 이 플랜이 꺼진 사용자는 Microsoft 365 Copilot 라이선스를 여전히 보유하고 있어도 보고서에서는 **라이선스 없음(Copilot Chat)** 범주로 표시될 수 있습니다.

이는 구매·계약상 라이선스가 사라진다는 뜻이 아닙니다. **보고서의 분류명과 실제 라이선스 보유 상태를 구분**해야 합니다.

## 어떤 수치에 영향이 있나요?

원문은 Microsoft 365 관리 센터, Viva Insights Copilot Dashboard 및 분석가 고급 보고에서 다음과 같은 수치 변화를 볼 수 있다고 안내합니다.

- Microsoft 365 Copilot의 라이선스 보유 활성 사용자 수
- Copilot Chat의 라이선스 미보유 범주 활성 사용자 수
- 사용량 보고서의 라이선스 사용자 수
- 라이선스 사용자 중 활성 사용자의 비율

Graph-grounded chat 플랜이 라이선스 사용자에게 켜져 있다면 보고서는 그대로 유지되므로, **대부분의 조직은 변화를 보지 않을 것**이라고 Microsoft는 설명합니다.

영향을 받는 조직에서는 적용 시점에 **일회성 조정**이 발생하고, 그 이후에는 통상적으로 추세가 이어집니다. 전후 수치를 비교할 때 이 분류 기준 변경을 실제 사용 행태 변화로 잘못 읽지 않는 것이 중요합니다.

## 적용 일정은 보고서마다 다릅니다

| 보고서 | 배포 일정 |
|---|---|
| Microsoft 365 관리 센터 사용량 보고서 | 2026년 12월 15일~12월 21일 |
| Viva Insights Copilot Dashboard | 2027년 1월 15일까지 배포 |

두 보고서가 같은 날 동시에 바뀐다고 공지된 것은 아닙니다. 서로 다른 시스템의 수치를 함께 비교하는 담당자는 적용 일정도 기록해 두는 것이 좋습니다.

## 관리자와 보고서 담당자의 체크포인트

필수 조치는 없습니다. Microsoft는 다음 사항을 권장합니다.

1. Microsoft 365 관리 센터에서 **Microsoft Copilot with Graph-grounded chat** 서비스 플랜이 꺼진 사용자가 있는지 확인합니다.
2. 해당 사용자에게 Premium Copilot Chat 경험을 제공하려는 경우, 또는 Copilot Analytics에서 Microsoft 365 Copilot 라이선스 보유 직원 집단으로 측정하려는 경우 이 플랜의 활성화를 검토합니다.
3. 보고서 담당자와 이해관계자에게 라이선스 사용자 수가 한 번 조정될 수 있음을 미리 알립니다.

서비스 플랜 설정은 실제 Copilot Chat 경험도 제어합니다. **보고서 숫자만 맞추기 위해 설정을 무작정 켜기보다는**, 기존에 비활성화한 업무·보안상의 이유와 사용자 제공 범위를 먼저 확인하는 것이 좋습니다. 이는 조직 운영을 위한 권고이며 이번 공지의 추가 의무 사항은 아닙니다.

## 도입 효과 보고에서는 이렇게 해석하세요

예를 들어 일부 사용자에게 Copilot 라이선스를 할당했지만 Graph-grounded chat 플랜은 꺼 둔 조직이라면, 업데이트 뒤 해당 사용자가 보고서의 다른 범주로 이동할 수 있습니다. 이를 단순히 “유료 Copilot 사용자 감소”나 “사용률 악화”라고 보고하면 도입 성과를 잘못 해석할 수 있습니다.

내부 보고에는 **분류 기준 변경 여부, 해당 플랜의 설정 상태, 적용 시점**을 함께 남기는 것이 도움이 됩니다. 활성 사용자 비율 역시 사용자 구성의 영향을 받을 수 있으므로 비율 하나만 비교하기보다 집계 대상과 사용자 수를 함께 확인해야 합니다.

서비스 플랜과 Copilot 경험의 관계에 대한 배경은 원문이 인용한 [MC1405498](https://mc.merill.net/message/MC1405498)에서 확인할 수 있습니다. 이번 공지는 그 관계에 맞추어 **보고 방식**을 정렬하는 업데이트라는 점을 구분하시기 바랍니다.

## 마무리

이번 업데이트의 핵심은 라이선스 정책 변경이 아니라 **보고서의 사용자 분류 기준 통일**입니다. 대시보드 수치가 달라졌다면 먼저 Graph-grounded chat 플랜의 설정과 보고서 적용 시점을 확인한 뒤, 실제 이용 변화와 구분해 해석하시기 바랍니다.

> **출처**: MC1593018 — [Microsoft 365 Copilot: Copilot Chat and usage report updates in M365 admin center and Viva Insights Copilot Dashboard](https://mc.merill.net/message/MC1593018)
>
> **Microsoft 365 Roadmap**: [공식 로드맵](https://www.microsoft.com/microsoft-365/roadmap) — 원문에 개별 Roadmap ID는 명시되어 있지 않습니다.
>
> 2026년 12월 15일 공지 기준입니다. 실제 출시 일정·기능은 변경될 수 있습니다.
