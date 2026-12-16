---
title: "Cowork에서 Mistral Large 4 쓰기 전, Frontier·별도 약관·과금을 확인하세요"
date: 2026-12-16T00:00:00 KST
categories:
  - Copilot
tags:
  - CopilotCowork
  - Mistral
  - Frontier
  - AIModels
  - Governance
excerpt: "Mistral Large 4가 Frontier 참여 고객의 Copilot Cowork에 순차 제공됩니다. 기본 비활성 설정, Global Administrator의 별도 약관 수락, 독립 처리자 구조와 사용량 기반 과금 등 도입 조건을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Cowork에서 Mistral Large 4 쓰기 전, Frontier·별도 약관·과금을 확인하세요

Copilot Cowork에서 고를 수 있는 모델에 **Mistral Large 4**가 추가됩니다. Message Center **MC1595000**은 이번 제공이 **Frontier 프로그램 참여 고객 대상**이며, 관리자가 활성화하기 전에는 기본적으로 꺼져 있다고 안내합니다.

여기서 먼저 살펴볼 것은 모델의 이름보다 **누가 데이터를 처리하고 어떤 약관이 적용되는가**입니다. 원문에 따르면 Mistral Large 4는 Microsoft가 관리하는 환경 밖에서 Mistral AI가 호스팅하며, **독립 처리자(independent processor)** 로 데이터를 처리합니다.

따라서 다른 Copilot 모델에 대한 기존 검토만으로 도입 판단을 끝내기 어렵습니다. Frontier 참여, 지역 지원, 약관 수락, Cowork의 사용량 과금을 각각 확인해야 합니다.

---

## 제공 상태와 대상

| 항목 | 공지 기준 |
|---|---|
| 모델 | Mistral Large 4 |
| 사용 경험 | Microsoft Copilot Cowork의 모델 선택기 |
| 프로그램 | Frontier 참여 조직 |
| 일정 | 순차 제공 중이며 **2026년 12월 말 완료 예상**, 지역별 차이 있음 |
| 기본값 | 비활성. 관리자 활성화 필요 |
| 지역 | EU/EFTA를 포함한 지원 상용 지역. 미국 정부·소버린 클라우드 제외 |
| 과금 | Cowork의 사용량 기반 과금 설정 필요, 소비량에 따라 비용 발생 |

이는 Frontier 롤아웃 안내입니다. **모든 고객 대상 GA 발표나 모든 지역의 동시 제공으로 해석하면 안 됩니다.**

## 데이터 처리 조건은 별도로 읽어야 합니다

원문은 Mistral AI가 [Microsoft 고객용 Mistral 이용 약관과 DPA](https://legal.mistral.ai/terms/terms-of-service-dpa-microsoft/)에 따라 처리한다고 설명합니다. 이 모델 이용에는 **Microsoft Product Terms와 Microsoft DPA가 적용되지 않는다**는 점도 명시합니다.

공지에서 소개한 Mistral 약정은 다음과 같습니다.

- 고객 데이터나 출력물을 모델 학습에 사용하지 않음
- 데이터 보관을 하지 않는 **zero data retention** 약정
- EU/EFTA에 위치하거나 그 지역에서 모델에 접근하는 고객의 데이터와 출력물을 EU/EFTA 내에서 처리

마지막 항목을 한국 고객의 처리 지역 보장으로 확대 해석해서는 안 됩니다. 한국 테넌트에서 이용할 때 적용되는 구체적인 지역·데이터 처리 조건은 별도 약관과 관리 문서에서 확인해야 합니다.

## 관리자가 준비할 다섯 단계

1. **지원 여부 확인**: 조직의 Frontier 참여 상태와 해당 지역의 Mistral 지원 여부를 확인합니다.
2. **약관 검토·수락**: **Global Administrator**가 Microsoft 365 관리 센터의 **Additional AI model choices**에서 Mistral을 활성화하고 Microsoft 고객용 Mistral 이용 약관 및 DPA를 수락합니다.
3. **과금 구성**: Cowork의 사용량 기반 과금을 설정합니다. 모델 선택 허용과 사용 비용 관리는 별도 점검 항목입니다.
4. **사용자 범위 지정**: 제공되는 관리자 제어로 모델에 접근할 사용자를 구성합니다.
5. **사용자 안내**: 조건을 충족한 사용자가 Cowork 모델 선택기에서 Mistral을 선택할 수 있도록 안내합니다.

도입하지 않기로 한 조직에는 필수 활성화 조치가 없습니다. 기본 비활성 상태라는 점과, 선택적으로 켠 경우의 책임을 구분하세요.

## 한국 조직의 검토 포인트

검토 회의에서는 “모델이 하나 더 생겼다”보다 **독립 처리자에게 어떤 업무 데이터를 전달할 것인지**를 먼저 합의하는 편이 좋습니다. 예를 들어 제한된 업무와 사용자로 시작하고, 입력 가능한 데이터 범위와 비용 확인 담당자를 정하는 방식입니다. 이는 운영 권고이며 공지가 특정 성능 향상이나 비용 절감을 보장한 것은 아닙니다.

실제 구성 전에는 [Mistral 연결 공식 문서](https://learn.microsoft.com/en-us/copilot/implement/connect-mistral-ai-models)와 [공지가 연결한 모델 이용 안내](https://go.microsoft.com/fwlink/p/?LinkId=2391917)를 확인하세요. 이 글의 일정과 제공 상태는 2026년 12월 16일 Message Center 공지를 기준으로 합니다.

## 마무리

Mistral Large 4는 Cowork의 모델 선택 폭을 넓히지만, **Frontier 참여만으로 자동 활성화되지 않으며 구독에 사용료가 포함된다는 뜻도 아닙니다.** 별도 약관, 데이터 처리 주체, 사용자 접근, 과금까지 함께 확인한 뒤 도입하는 것이 핵심입니다.

> **출처**: MC1595000 — [Microsoft Copilot: Mistral Large rolling out through Copilot Cowork (Frontier)](https://mc.merill.net/message/MC1595000). [Microsoft 365 Roadmap](https://www.microsoft.com/microsoft-365/roadmap)도 함께 확인하세요. 해당 공지에는 개별 Roadmap ID가 명시되어 있지 않습니다. **실제 출시 일정·기능은 변경될 수 있습니다.**
