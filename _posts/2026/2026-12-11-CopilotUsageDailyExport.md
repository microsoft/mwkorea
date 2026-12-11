---
title: "Copilot 사용량, 하루만 골라 CSV로: 새 By day 내보내기 활용법"
date: 2026-12-11T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - CopilotChat
  - UsageReports
  - MicrosoftGraph
  - Adoption
excerpt: "Microsoft 365 관리 센터의 Copilot·Copilot Chat 사용 보고서에 하루 단위 사용자 데이터 내보내기가 추가됩니다. 보고서 새로 고침일을 포함한 최근 7일에서 하루를 선택하며, 기존 All data 내보내기와 라이선스는 바뀌지 않습니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot 사용량, 하루만 골라 CSV로: 새 By day 내보내기 활용법

Copilot 도입 교육이나 사내 활용 캠페인을 진행하면 “그날 실제 사용은 어땠을까?”가 궁금해집니다. 전체 보고 기간의 데이터를 내보내는 것과 특정 날짜의 사용자별 지표를 확보하는 것은 서로 다른 작업입니다.

Microsoft는 공지 **MC1587349**에서 Microsoft 365 Copilot 및 Copilot Chat 사용 보고서에 **By day 내보내기**를 추가한다고 안내했습니다. 보고서 전체를 바꾸는 기능이 아니라, 관리자가 CSV를 내려받는 방법에 선택지가 하나 더 생기는 변화입니다.

---

## All data는 그대로, By day가 추가됩니다

| 내보내기 옵션 | 내려받는 데이터 |
|---|---|
| All data | 선택한 전체 보고 기간의 사용자별 지표. 기존과 같은 동작이며 기본 옵션 |
| By day | 허용된 최근 7일 중 선택한 하루의 사용자별 지표 |

보고서 화면과 기존 **All data** 내보내기는 현재와 같은 방식으로 유지됩니다. 기존 라이선스에도 변화가 없다고 공지는 명시합니다. 이번 변경을 새 보고서 제품이나 라이선스 확대 발표로 해석할 필요는 없습니다.

## '최근 7일'의 기준은 오늘이 아니라 보고서 새로 고침일

날짜를 선택할 수 있는 범위는 **보고서 새로 고침일을 마지막 날로 하는 7일**이며, 새로 고침일 자체도 포함합니다.

예를 들어 보고서 새로 고침일이 12월 10일이라면 12월 4일부터 10일까지 중 하루를 선택하는 방식입니다. 이는 범위를 설명하기 위한 예시로, 실제 보고서가 항상 전날까지 갱신된다는 뜻은 아닙니다.

따라서 교육 다음 날 바로 데이터를 확인하려는 담당자는 먼저 보고서의 새로 고침 날짜를 확인해야 합니다. By day는 실시간 모니터링 기능도, 임의의 과거 날짜를 무제한 조회하는 기능도 아닙니다.

## 관리 센터에서 내보내는 순서

1. Microsoft 365 관리 센터에서 해당 Copilot 또는 Copilot Chat 사용 보고서를 엽니다.
2. 사용자 상세 테이블의 **Export**를 선택합니다.
3. **By day**를 선택하고 달력에서 허용된 기간 안의 하루를 고릅니다.
4. **Apply**를 선택해 CSV 파일을 내려받습니다.

전체 보고 기간을 대상으로 하던 기존 작업은 All data를 그대로 사용하면 됩니다. 운영 가이드에는 두 옵션의 용도를 구분해 두면 혼선을 줄일 수 있습니다.

## Microsoft Graph를 사용하는 자동화도 구분해서 검토하세요

원문은 Microsoft Graph 사용 보고서 API에서도 **date 매개변수**를 전달해 하루의 사용자 수준 데이터를 가져올 수 있다고 설명합니다. 관리 센터에서 수동으로 추출하는 흐름과 API 기반 수집을 각각 검토할 수 있습니다.

다만 이 공지는 구체적인 요청 예제나 모든 권한 조건을 제공하지 않습니다. 자동화를 바꿀 때는 [copilotReportRoot 문서](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/admin-settings/reports/resources/copilotreportroot?pivots=graph-v1)에서 해당 API의 지원 범위와 요구 권한을 확인해야 합니다. 관리 센터의 7일 선택 범위를 다른 모든 API 조회 조건과 동일하다고 임의로 일반화하지도 않는 편이 정확합니다.

## 도입 성과 분석에 활용할 때의 주의점

하루 단위 데이터는 교육·캠페인 날짜와 사용 지표를 맞춰 보는 데 유용합니다. 다만 특정 날의 사용 증가만으로 생산성 향상이나 투자 수익을 입증할 수는 없습니다. 다음 사항을 함께 기록하는 방식을 권합니다.

- 내보낸 대상 날짜와 보고서 새로 고침일
- 교육·캠페인 실시 여부와 비교 기간의 업무 조건
- All data와 By day 중 어떤 옵션을 사용했는지
- CSV 파일명이나 열에 의존하는 후속 스크립트의 정상 처리 여부

공지는 **파일명이나 열에 의존하는 내부 가이드·스크립트의 업데이트를 검토**하라고 권고합니다. 이를 근거로 기존 CSV 스키마가 반드시 변경된다고 단정할 수는 없습니다. 사용자 수준 데이터를 다루므로 기존 보고서 접근·보관 기준도 계속 적용하는 것이 좋습니다.

## 배포 일정과 준비 사항

원문은 **Worldwide, GCC, GCC High, DoD의 GA 배포를 2026년 12월 중순에 시작하고 같은 중순에 완료할 예정**이라고 안내합니다.

필수 관리자 조치는 없습니다. 보고서 소유자와 Copilot 도입 담당자에게 새 옵션을 알리고 내부 가이드를 갱신하는 것이 권장됩니다. 기능이 보이지 않는 경우에는 단계적 배포 여부를 먼저 확인하세요.

## 마무리

By day는 기존 보고 업무를 바꾸지 않으면서 **특정 하루의 Copilot 활용을 더 쉽게 살펴보는 선택지**입니다. 날짜 기준을 정확히 이해하고 기존 기간별 분석과 병행하면 도입 활동을 더 세밀하게 점검할 수 있습니다.

> **출처**: [MC1587349 — Microsoft 365 Copilot usage report: New feature to export a single day of user-level data](https://mc.merill.net/message/MC1587349). [Microsoft 365 Roadmap](https://www.microsoft.com/microsoft-365/roadmap) — 해당 공개 공지에는 개별 Roadmap ID가 명시되어 있지 않습니다. **실제 출시 일정·기능은 변경될 수 있습니다.**
