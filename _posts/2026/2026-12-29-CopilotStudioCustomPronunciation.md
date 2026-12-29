---
title: "Copilot Studio 음성 에이전트가 우리 회사 이름을 정확하게 말하도록"
date: 2026-12-29T00:00:00 KST
categories:
  - Copilot
tags:
  - CopilotStudio
  - VoiceAgent
  - CustomPronunciation
  - Agent
excerpt: "Copilot Studio 음성 에이전트에서 회사명과 제품명 등 고유 용어의 발음을 지정할 수 있습니다. 설정과 테스트 방법, 프리뷰 제한 및 일반 공급 예정일을 살펴봅니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot Studio 음성 에이전트가 우리 회사 이름을 정확하게 말하도록

고객 상담용 음성 에이전트가 회사명이나 제품명을 어색하게 읽으면 듣는 사람이 뜻을 다시 확인해야 할 수 있습니다. 약어와 업계 전문 용어가 많은 업무라면 이런 경험이 반복되기 쉽습니다.

Microsoft는 Copilot Studio의 deterministic 및 Cascade 에이전트를 위한 사용자 지정 발음 기능을 안내했습니다. 회사명, 제품명, 전문 용어의 발음을 지정해 대화에서 더 일관되게 전달할 수 있도록 하는 기능입니다.

---

## 무엇이 달라지나요?

음성 에이전트 설정에서 특정 단어나 문구의 발음을 직접 정의할 수 있습니다. Microsoft Learn 문서에 따르면 에이전트의 메시지를 바꾸거나 별도 사용자 지정 발음 사전 파일을 호스팅하지 않고도 설정할 수 있습니다.

예를 들어 고객 상담에서 자주 등장하는 브랜드명, 상품 약어, 지명이나 업계 용어를 등록하고 재생해 보면서 발음을 조정할 수 있습니다. 고객이 듣는 내용을 확인할 때는 실제 통화 환경에서도 점검하는 것이 좋습니다.

## 발음을 등록하고 확인하는 방법

현재 Microsoft Learn의 **프리뷰 문서**가 설명하는 설정 흐름은 다음과 같습니다.

1. 편집할 에이전트를 열고 **Settings > Voice > Custom pronunciation (Preview)**를 선택합니다.
2. 언어를 펼친 뒤 등록할 단어나 문구를 입력하고 추가합니다.
3. **Pronunciation**에 국제 음성 기호(IPA)를 입력하거나 **Sounds like**에 익숙한 철자와 음절로 발음을 적습니다. 두 항목을 모두 입력하면 Sounds like가 사용됩니다.
4. 재생 버튼으로 발음을 듣고 조정한 다음 저장합니다.
5. **Train**을 선택해 학습시키고 에이전트를 게시합니다. 학습 전에는 지정한 발음이 적용되지 않습니다.

등록할 용어가 많으면 샘플 형식에 맞춘 CSV를 업로드할 수 있습니다. **Append**는 기존 항목에 추가하고, **Replace**는 선택한 언어의 기존 항목을 교체합니다. 다른 언어의 항목은 교체하지 않습니다.

## 도입 전에 확인할 조건

2026년 11월 18일에 업데이트된 Microsoft Learn 프리뷰 문서 기준으로 에이전트 편집 권한이 필요합니다. 문서는 음성이 활성화된 기본 음성 에이전트와 **GPT-5-Chat (Preview)** 모델을 사용하는 실시간 에이전트를 지원 대상으로 설명합니다. 다른 모델을 사용하는 실시간 에이전트는 지원하지 않습니다.

- 언어당 최대 **2,500개** 항목을 등록할 수 있으며, CSV 파일은 최대 **3MB**입니다.
- 항목은 대소문자를 구분하므로 표기가 다르면 각각 등록해야 합니다.
- 실시간 에이전트에서는 기본 언어에만 사용자 지정 발음을 적용합니다.
- GPT-5-Chat 프리뷰 기반 실시간 에이전트는 학습 후 게시 전에 테스트 패널에서 확인할 수 있습니다. 기본 음성 에이전트는 대화 상자의 재생 버튼으로 미리 듣고, 게시 후 직접 전화를 걸어 확인합니다.

이 조건은 연결된 Learn 문서의 프리뷰 설명입니다. 공지가 사용하는 deterministic·Cascade 분류와 문서의 에이전트 유형을 동일하다고 단정하지 말고, 실제 환경에서 제공되는 설정과 최신 지원 범위를 확인하세요. 프리뷰 기능은 운영 환경용이 아니며 기능과 조건이 변경될 수 있습니다.

## 일정과 준비 사항

2026년 12월 28일 Message Center 공지에서 Microsoft는 이 기능의 일반 공급(GA)을 **2027년 1월 29일**로 예정했습니다. 반면 연결된 Learn 문서는 확인 시점에 프리뷰로 표시되어 있습니다. 예정일과 문서 상태를 구분해 확인하고, 각 환경의 실제 제공 여부는 관리 센터와 제품에서 점검하세요.

공지 자체에 필수 관리자 조치는 없습니다. 다만 음성 에이전트를 운영한다면 자주 잘못 읽히는 용어 목록을 정리하고, 발음 미리 듣기와 실제 통화 검증을 배포 절차에 포함해 둘 수 있습니다.

## 마무리

사용자 지정 발음은 음성 에이전트가 조직의 고유한 이름과 용어를 일관되게 전달하도록 돕습니다. 발음 설정뿐 아니라 적용 대상, 학습과 게시, 실제 통화 테스트까지 함께 확인하는 것이 중요합니다.

> 출처: [MC1609301: Copilot Studio - Custom pronunciation for deterministic and Cascade agents](https://mc.merill.net/message/MC1609301) · [Microsoft 365 Roadmap](https://www.microsoft.com/en-us/microsoft-365/roadmap) · [Microsoft Learn: Add custom pronunciations to a voice agent (preview)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/voice-custom-pronunciation). 실제 출시 일정·기능은 변경될 수 있습니다.
