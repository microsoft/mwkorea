---
title: "Copilot Grok 확대, 1월 21일 전 하위처리자 설정과 사용량 과금을 확인하세요"
date: 2026-12-16T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - Grok
  - AIModels
  - Governance
  - UsageBasedBilling
excerpt: "Copilot의 Grok 모델이 Frontier 밖으로 확대되며 SpaceXSI 하위처리자 설정이 도입됩니다. 2027년 1월 21일 기본 설정 변경과 별도 사용량 과금, 지역별 예외, 기존 설정의 수동 전환 조건을 살펴봅니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot Grok 확대, 1월 21일 전 하위처리자 설정과 사용량 과금을 확인하세요

Microsoft가 Grok 모델의 Copilot 제공 범위를 Frontier 프로그램 밖으로 넓힙니다. Message Center **MC1595002**의 핵심은 모델 선택지가 늘어난다는 것뿐 아니라, **Microsoft 하위처리자(subprocessor) 방식의 관리 설정과 별도 사용량 과금**을 함께 확인해야 한다는 점입니다.

공지에 따르면 2026년 12월 15일부터 적격 조직에 **SpaceXSI** 설정이 표시되기 시작하며, 아직 설정하지 않은 조직은 **2027년 1월 21일 기본값 변경**의 영향을 받을 수 있습니다. 이 글의 설정명은 해당 공지 표기를 따릅니다.

중요한 구분이 있습니다. **하위처리자 설정을 켜는 것과 실제로 Grok을 사용할 수 있는 것은 다릅니다.** 별도의 사용량 기반 과금(UBB) 구성이 필요하며, 모델 사용 비용은 사용자 구독 라이선스에 포함되지 않습니다.

---

## 언제 무엇이 바뀌나요?

| 시점 | 공지에서 안내한 변화 |
|---|---|
| 2026년 12월 15일부터 | 적격 고객에 SpaceXSI 하위처리자 설정 일반 공급 롤아웃 시작. 초기에는 선택된 옵션이 없는 비활성 상태 |
| 2027년 1월 21일 | 설정을 아직 구성하지 않은 적격 조직에 **All users** 기본 선택 적용 예정 |

이 날짜는 모든 조직에서 같은 날 사용이 가능하다는 뜻이 아닙니다. 지역·테넌트 적격성 및 과금 설정을 별도로 확인해야 합니다.

## 모델 접근은 두 단계로 점검하세요

관리자는 Microsoft 365 관리 센터의 **AI providers operating as Microsoft subprocessors**에서 SpaceXSI 설정을 통해 사용자·그룹의 접근을 관리합니다.

| 구분 | 확인할 내용 |
|---|---|
| 제공자 접근 설정 | 어떤 사용자·그룹에 Grok 모델 이용을 허용할지 |
| Usage-based billing | 실제 모델 사용에 필요한 사용량 기반 과금이 구성되었는지 |
| 사용 비용 | 설정 활성화 자체가 아니라 실제 사용량을 기준으로 청구된다는 점 |
| 모델 선택기 | 사용할 수 없는 경우에도 Grok이 보이되 회색으로 비활성 표시될 수 있다는 점 |

공지는 Copilot 앱의 Chat·Cowork, Copilot Studio, Word·Excel·PowerPoint를 관련 플랫폼으로 열거합니다. Microsoft 365 Copilot 구독 사용자뿐 아니라 Copilot Studio 사용자와 AI 모델 접근을 관리하는 관리자도 영향을 살펴야 합니다.

## 지역 예외와 기존 설정 전환

**미국 정부 클라우드는 대상이 아닙니다.** 또한 EU에 프로비저닝된 고객에 대한 EU/EFTA 예외로, EU 데이터 경계 약정과 함께 모델이 제공되기 전까지 해당 설정이 기본 비활성 상태로 유지된다고 안내합니다.

이미 **독립 처리자(independent processor)** 설정으로 Grok을 허용했던 조직도 점검이 필요합니다. 전환 중에는 기존 설정이 계속 보일 수 있지만, **기존 허용 설정은 새 SpaceXSI 하위처리자 설정으로 자동 이전되지 않습니다.** 관리자가 새 설정을 수동 구성하고 적절한 사용자·그룹을 지정해야 합니다.

하위처리자 방식으로 사용할 때는 별도로 공개된 예외를 제외하고 Microsoft Product Terms와 Data Protection Addendum이 적용된다고 공지는 설명합니다. 다른 제공자의 독립 처리자 약관과 같은 조건이라고 가정하지 말고, [AI 하위처리자 개요](https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-subprocessor-overview)와 [공지가 연결한 제공자 설명](https://go.microsoft.com/fwlink/p/?LinkId=2371670)을 확인하세요.

## 1월 21일 전 관리자 할 일

1. **허용하지 않을 조직**: 2027년 1월 21일 전 설정에서 **No users**를 명시적으로 선택합니다.
2. **도입할 조직**: 데이터 처리 약관과 준수 정보를 검토한 뒤 제공자 설정, 사용자·그룹 범위, UBB 구성을 함께 준비합니다.
3. **기존 Grok 사용 조직**: 독립 처리자 방식의 허용 내역이 새 설정에 자동 승계되지 않는다는 점을 확인합니다.
4. **사용자 안내**: 모델 선택기에 이름이 보인다고 바로 사용할 수 있는 것은 아니며, 구독에 사용료가 포함되는 것도 아니라는 점을 설명합니다.

과금 구성은 [Copilot Credits의 UBB와 비용 관리 안내](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits) 및 공지가 참조한 [MC1519122](https://mc.merill.net/message/MC1519122)를 함께 읽으면 좋습니다.

## 마무리

이번 변경은 단순한 모델 추가가 아니라 **제공자 계약 관계, 테넌트 허용 범위, 사용량 과금이 만나는 운영 변경**입니다. 한국 조직도 기본값 변경을 기다리기보다, 사용 여부를 명시적으로 결정하고 허용 대상과 비용 책임을 정해 두는 것이 중요합니다.

> **출처**: MC1595002 — [Microsoft Copilot: Expanded availability of Grok models through SpaceXSI as a Microsoft subprocessor](https://mc.merill.net/message/MC1595002). [Microsoft 365 Roadmap](https://www.microsoft.com/microsoft-365/roadmap)도 함께 확인하세요. 해당 공지에는 개별 Roadmap ID가 명시되어 있지 않습니다. **실제 출시 일정·기능은 변경될 수 있습니다.**
