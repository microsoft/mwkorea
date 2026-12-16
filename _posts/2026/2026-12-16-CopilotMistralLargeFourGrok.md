---
title: "Copilot에 Mistral Large 4 합류, Grok은 일반 공급 확대"
date: 2026-12-16T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - CopilotCowork
  - CopilotStudio
  - Mistral
  - Grok
  - Frontier
  - Governance
excerpt: "Copilot Cowork에 Mistral Large 4가 Frontier 프로그램을 통해 순차 제공되고, Grok은 Frontier 밖으로 일반 공급이 확대됩니다. 두 모델의 제공 범위, 데이터 처리 계약, Copilot Credits 기반 사용량 과금과 관리자 확인 사항을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot에 Mistral Large 4 합류, Grok은 일반 공급 확대

Copilot에서 어떤 모델을 쓸지 결정할 때는 답변 품질만 볼 수 없습니다. 사용할 수 있는 앱, 데이터 처리 주체, 조직의 허용 정책과 비용까지 함께 살펴야 합니다. Microsoft는 미국 시간 2026년 12월 15일 발표에서 **Mistral Large 4의 Copilot Cowork 도입과 Grok의 일반 공급 확대**를 알렸습니다. 이 글의 날짜는 피드 발행 시각을 한국 시간으로 환산한 12월 16일입니다.

두 발표는 제공 단계가 다릅니다. Mistral Large 4는 **Frontier 프로그램 고객을 대상으로 Cowork에서 순차 배포를 시작**합니다. 반면 Grok은 Frontier에 한정됐던 범위를 넘어 더 많은 조직으로 확대됩니다. 모델이 추가됐다고 해서 한국의 모든 테넌트에 동시에 나타나거나, 기존 구독만으로 추가 비용 없이 사용할 수 있다는 뜻은 아닙니다.

---

## 새로운 모델 선택지와 제공 범위

| 구분 | Mistral Large 4 | Grok |
|---|---|---|
| 원문이 설명한 제공 단계 | Frontier 프로그램 고객 대상 순차 배포 시작 | 일반 공급 확대, Frontier 외 조직으로 순차 배포 |
| 이번 발표의 주요 사용 환경 | Copilot Cowork | Copilot Chat, Copilot Cowork, Word·Excel·PowerPoint의 Copilot, Copilot Studio |
| 공급·계약상 핵심 구분 | Mistral이 독립적인 데이터 처리자 역할 | SpaceXSI가 Microsoft의 하위 처리자 역할 |
| 과금 | Copilot Credits 기반 사용량 과금 | Copilot Credits 기반 사용량 과금 |

Mistral 모델은 이미 Copilot Studio에서 제공되고 있었으며, 이번 발표는 **Mistral Large 4를 Cowork의 선택지로 추가**하는 데 초점이 있습니다. 유럽의 프런티어 AI 공급자 모델을 원하는 조직에 새로운 선택지를 제공한다는 설명입니다.

![Copilot의 모델 선택과 Mistral Large 4 관련 원문 화면](/mwkorea/assets/images/2026-12-16-CopilotMistralLargeFourGrok/image1.png)

Grok은 문서 초안 작성부터 송장 처리, 분기 마감 업무까지 기존 Copilot 업무 환경에서 사용할 수 있는 범위를 넓힙니다. 다만 발표에서 예시로 든 업무를 모든 모델이 동일한 정확도나 속도로 처리한다는 성능 보장으로 해석해서는 안 됩니다.

## 데이터 처리 주체의 차이

이번 발표에서 특히 주의할 부분은 **Mistral과 Grok에 같은 계약 구조를 적용하지 않는다는 점**입니다.

원문은 Mistral을 독립적인 처리자로 설명하며, 조직이 해당 모델을 활성화하면 Microsoft 고객을 위한 Mistral의 약관이 적용된다고 명시합니다. 또한 **EU/EFTA에 위치한 고객의 고객 데이터와 출력은 해당 약관에 따라 EU/EFTA 내에서 처리**된다고 설명합니다.

이 지역 조건을 한국 고객에게 그대로 확대해 “한국 테넌트도 EU 내 처리 보장”이라고 단정할 수는 없습니다. 한국에서 도입을 검토한다면 자사에 적용되는 약관과 처리 지역을 별도로 확인해야 합니다.

Grok은 원문에서 **SpaceXSI를 Microsoft의 하위 처리자**로 제공한다고 구분합니다. 모델 이름이 같은 선택 화면에 보이더라도 계약과 데이터 처리 조건이 같다고 가정하지 않는 것이 중요합니다.

## 사용량 과금과 관리자 통제

**Mistral Large 4와 Grok 모두 Copilot Credits로 지불하는 사용량 기반 과금 대상**입니다. 원문에는 모델별 단가나 조직별 무료 제공량이 제시돼 있지 않습니다. 따라서 기존 Microsoft 365 Copilot 라이선스가 있다는 이유만으로 무제한 포함 사용이라고 예산을 잡아서는 안 됩니다.

관리자는 Microsoft 365 관리 센터에서 접근 권한과 과금을 구성할 수 있습니다. Microsoft는 새 모델을 도입하기 전에 테스트와 안전성 검증, Responsible AI 요구 사항 검토를 진행하며, **어떤 모델을 누구에게 제공할지는 IT 관리자가 결정**한다고 설명합니다.

국내 도입 담당자는 다음을 분리해 확인하는 편이 좋습니다.

- **제공 여부**: 우리 지역과 조직에 배포됐는지, Mistral Large 4에 필요한 Frontier 프로그램 조건을 충족하는지 확인합니다.
- **계약과 데이터**: 독립 처리자와 하위 처리자의 차이를 검토하고, 실제 적용되는 처리 지역·약관을 확인합니다.
- **사용 권한과 비용**: 승인 대상 사용자와 과금 구성을 정한 뒤 사용량 기반 비용을 평가합니다.
- **업무 적합성**: 동일한 업무 예제로 결과를 비교하되, 원문에 없는 성능 우열이나 수치를 가정하지 않습니다.

이는 도입을 위한 점검 제안이며, 원문이 새로운 예산 한도 기능이나 특정 비용 절감률을 발표한 것은 아닙니다.

## 시작하기와 일정 확인

우선 관리 센터에서 모델 접근·과금 설정을 확인하고, 대상 사용자에게 모델이 실제로 표시되는지 살펴보세요. 최신 배포 범위는 [Microsoft Copilot Roadmap](https://www.microsoft.com/en-us/microsoft-365/roadmap#Roadmap)과 [Microsoft Online Services의 AI 기능 및 모델 안내](https://learn.microsoft.com/en-us/copilot/plan/ai-models-overview)를 함께 확인하는 것이 좋습니다.

원문의 참고 링크 중에는 Mistral 문서라고 표시하면서 SpaceXSI 문서 URL로 연결되는 항목이 있습니다. 이 글은 그 링크를 Mistral 약관의 근거로 재사용하지 않았습니다. Mistral의 계약 세부 조건은 조직에서 실제로 활성화할 때 제시되는 문서를 확인해야 합니다.

핵심은 모델 수의 증가보다 **업무에 맞는 선택을 조직의 통제 아래 제공하는 것**입니다. Frontier와 GA, 지역별 배포, 계약 주체와 사용량 과금을 나누어 확인하면 새로운 모델을 더 안전하게 평가할 수 있습니다.

---

> 출처: Microsoft Copilot Blog, [Available today: Mistral Large 4 and more Grok availability in Microsoft Copilot](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-mistral-large-4-and-more-grok-availability-in/4582112). 원문의 발표 시점과 제공 조건을 기준으로 정리했습니다. 자세한 내용은 원문 참조.
