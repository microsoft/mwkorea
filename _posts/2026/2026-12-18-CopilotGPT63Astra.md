---
title: "Copilot에 GPT-6.3 Astra 추가: 업무 맥락과 사용량 과금까지 확인하세요"
date: 2026-12-18T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - OpenAI
  - GPT63Astra
  - WorkIQ
  - CopilotStudio
  - Frontier
  - Governance
excerpt: "Microsoft가 Copilot의 모델 선택지에 OpenAI GPT-6.3 Astra를 추가했습니다. Cowork와 Office 앱, Copilot Studio에서의 제공 범위와 Work IQ 연계, Frontier 배포 및 사용량 기반 과금 조건을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot에 GPT-6.3 Astra 추가: 업무 맥락과 사용량 과금까지 확인하세요

업무마다 적합한 AI 모델은 다를 수 있습니다. 고객 제안요청서에 답하는 일과 분기 매출을 예측하는 일은 필요한 자료와 판단 과정이 다르기 때문입니다. Microsoft는 여러 공급사의 모델을 Copilot 안에서 선택하고, 업무가 달라지면 모델도 바꾸는 방향을 제시하고 있습니다.

Microsoft Copilot Blog는 **2026년 12월 17일 UTC, 한국 시간 12월 18일** 게시한 글에서 **OpenAI의 GPT-6.3 Astra를 Copilot에 추가**했다고 발표했습니다. 이번 소식은 모델 이름만의 변화가 아니라, 실제 업무 앱에서의 접근 경로와 조직의 비용·접근 통제를 함께 살펴봐야 하는 업데이트입니다.

![Microsoft Copilot의 GPT-6.3 Astra 제공 안내](/mwkorea/assets/images/2026-12-18-CopilotGPT63Astra/image1.png)

---

## 어디에서 사용할 수 있나요?

원문은 자격을 갖춘 사용자가 발표 당일부터 다음 환경에서 GPT-6.3 Astra를 선택할 수 있다고 설명합니다.

| 환경 | 원문이 설명한 제공 상태 |
|---|---|
| Copilot Cowork | 자격을 갖춘 사용자가 모델 선택 가능 |
| Word, Excel, PowerPoint | 업무 앱 안에서 모델 선택 가능 |
| Copilot Studio | 에이전트 제작 환경에서 이용 가능 |
| Copilot Chat | **Frontier를 통한 순차 배포** |

**모든 사용자·지역·테넌트에 일괄 제공된다는 뜻은 아닙니다.** 원문은 지역과 조직에 따라 가용성이 달라질 수 있다고 명시합니다. 특히 Copilot Chat의 Frontier 배포를 전체 사용자 대상 GA와 동일하게 해석하지 않아야 합니다.

## 모델과 업무 맥락을 연결하는 Work IQ

모델 성능만 좋아져도 회사의 제안서나 회의 내용을 저절로 아는 것은 아닙니다. 원문은 **Work IQ가 파일, 회의, 채팅, 업무 데이터를 바탕으로 Astra에 업무 맥락을 제공**한다고 설명합니다. 사용자가 입력한 프롬프트만이 아니라 실제 업무 자료에 기반해 추론하도록 돕는 구조입니다.

예를 들어 고객 RFP 응답 업무에서는 질문 문장 자체뿐 아니라 관련 자료와 협업 맥락이 중요합니다. 분기 매출 전망 역시 숫자를 계산하는 것과 조직의 업무 배경에 맞춰 설명하는 것은 별개의 문제입니다. 원문은 이 두 가지를 활용 예시로 제시하지만, 특정 업무의 정확도나 생산성 향상률을 수치로 보장하지는 않습니다.

도입 검토에서는 **어떤 모델인가**와 함께 **어떤 자료를 근거로 답했는가**를 확인하는 것이 좋습니다. 이는 원문 내용을 바탕으로 한 운영 제안이며, Astra에 별도의 새 데이터 권한이 부여된다는 의미는 아닙니다.

## 사용량 기반 과금과 관리자 통제

이번 발표에서 놓치지 말아야 할 조건은 **Astra가 사용량 기반 과금 방식**이라는 점입니다. 기존 Copilot 라이선스만 있으면 추가 비용 없이 무제한 사용할 수 있다고 가정하면 안 됩니다.

원문에 따르면 관리자는 **Microsoft 365 관리 센터에서 접근 권한과 지출을 통제**합니다. IT 관리자가 어떤 모델을 제공할지, 누가 사용할 수 있을지 결정하는 구조입니다. 다만 글에는 구체적인 단가, 포함 사용량, 예산 설정 화면의 상세 절차가 제시되어 있지 않습니다.

한국 조직에서는 사용 대상 부서와 대표 업무를 먼저 정하고, 해당 테넌트에 표시되는 실제 제공 조건과 과금 안내를 확인한 뒤 확대하는 접근이 적절합니다. 라이선스 포함 여부와 모델 사용량 과금을 구분해 검토해야 합니다.

## 안전성 검토는 어떻게 이뤄졌나요?

Microsoft는 Copilot에 도입하는 모든 모델에 대해 테스트와 안전성 검증을 수행하고, 자사의 Responsible AI 요구사항에 따라 검토한다고 설명합니다. Astra에 대해서는 **사이버 분야 특화 위험 평가**도 포함했다고 밝혔습니다.

이 설명을 모든 조직의 보안 심사나 내부 승인 절차가 불필요해진다는 뜻으로 해석해서는 안 됩니다. 모델 제공자의 평가와 우리 조직의 데이터·사용 시나리오 검토는 서로 다른 단계입니다.

## 도입 전에 확인할 항목

1. **대상 환경 확인**: Cowork, Office 앱, Copilot Studio와 Copilot Chat의 제공 경로를 구분합니다.
2. **자격과 지역 확인**: 사용자 자격, 조직 설정, 지역별 가용성을 실제 테넌트에서 확인합니다.
3. **비용 확인**: 사용량 기반 과금 조건과 관리자 지출 통제 방식을 검토합니다.
4. **업무 평가**: 조직의 실제 자료를 사용하는 대표 업무에서 결과의 근거와 품질을 비교합니다.
5. **최신 배포 확인**: [Microsoft Copilot Roadmap](https://www.microsoft.com/microsoft-365/roadmap)과 [Microsoft 365 Copilot 릴리스 노트](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes?tabs=all)를 확인합니다.

모델 평가·관리 체계는 [Microsoft Online Services의 AI 기능 및 모델 안내](https://learn.microsoft.com/en-us/copilot/plan/ai-models-overview)도 참고할 수 있습니다. 이 글의 제공 상태와 조건은 원문 발표 시점 기준이며, 최신 테넌트 가용성을 별도로 확정한 것은 아닙니다.

## 마무리

GPT-6.3 Astra 추가는 Copilot을 하나의 고정 모델이 아니라 **업무와 맥락에 맞춰 모델을 선택하는 환경**으로 보는 변화입니다. 도입 담당자는 새 모델의 이름보다 앱별 제공 범위, Work IQ와의 연결, 사용량 과금, 관리자 통제를 함께 확인하는 것이 중요합니다.

> **출처**: [Available today: OpenAI's GPT-6.3 Astra in Microsoft Copilot](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/available-today-openai-s-gpt-6-3-astra-in-microsoft-copilot/ba-p/4583376) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
