---
title: "전화로 참여한 Teams 사용자도 Copilot에 명시적으로 동의합니다"
date: 2026-12-15T00:00:00 KST
categories:
  - Copilot
tags:
  - MicrosoftTeams
  - Microsoft365Copilot
  - PSTN
  - AudioConferencing
  - Governance
excerpt: "Teams 회의와 1:1 통화에 전화망으로 참여한 사용자에게도 Copilot 명시적 동의가 확대됩니다. 관련 정책이 켜져 있으면 녹음·전사·Copilot을 하나의 동의로 처리하며, 1번은 동의, 2번은 거절입니다. 2027년 1월부터 예정된 배포와 회의·통화 정책 점검 포인트를 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 전화로 참여한 Teams 사용자도 Copilot에 명시적으로 동의합니다

Teams 앱이 아닌 일반 전화망(PSTN)으로 회의에 들어오는 참가자도 있습니다. 이런 참가자는 앱 화면의 안내 대신 음성 안내와 전화 키패드로 동의 여부를 전달해야 합니다.

Microsoft는 2026년 12월 15일 공지 **MC1593027**에서 Teams 회의와 1:1 통화의 **Copilot 명시적 동의(Explicit Consent)**를 PSTN 참가자로 확대한다고 발표했습니다. 기존에 회의의 PSTN 참가자에게 제공하던 녹음·전사 동의 경험에 Copilot까지 포함하는 변화입니다.

중요한 점은 **녹음이나 전사를 사용하지 않고 Copilot만 사용하는 경우도 포함**된다는 것입니다. 단, 이 경험은 해당 회의 또는 통화의 명시적 동의 정책이 활성화되어 있을 때 적용됩니다.

---

## 한 번의 동의로 녹음·전사·Copilot 처리

관련 정책이 켜진 상태에서 녹음, 전사 또는 Copilot이 시작되면 PSTN 참가자는 음성 동의 안내를 듣습니다.

| 참가자의 선택 | 동작 |
|---|---|
| 전화 키패드에서 **1번** | 동의하고 발언 가능 |
| 전화 키패드에서 **2번** | 동의 거절. 이후 동의할 때까지 음소거 상태 유지 |

하나의 동의 결정이 **녹음·전사·Copilot**을 함께 포괄합니다. 같은 회의나 통화에서 다른 기능이 나중에 시작되어도 이미 동의한 참가자에게 다시 동의 안내를 반복하지 않는다고 원문은 설명합니다.

반대로 해당 정책이 꺼져 있으면 이 동의 프롬프트는 제공되지 않습니다. 따라서 모든 PSTN 통화에 조건 없이 새 안내가 재생된다고 이해해서는 안 됩니다.

## 회의와 1:1 통화 정책은 별도

명시적 동의에는 **회의용 정책과 통화용 정책이 각각 존재**합니다. 각 정책의 해당 설정은 녹음·전사·Copilot을 함께 다룹니다.

관리자는 회의 정책만 확인하고 전체 점검이 끝났다고 판단하지 않도록 주의해야 합니다. 조직에서 PSTN 회의 참여와 1:1 통화를 모두 사용한다면 두 정책을 각각 검토해야 합니다.

이번 업데이트는 **PSTN 참가자에게만 적용**되며, Teams 클라이언트 사용자 경험을 변경하지 않습니다.

## 실제 음성 안내의 의미

원문은 다음 안내 문구를 제시합니다.

- 회의: “Press 1 to consent to recording, transcription, or processing your audio for meeting capabilities.”
- 1:1 통화: “Press 1 to consent to recording, transcription, or processing your audio for call capabilities.”

한국어로 뜻을 풀면 녹음·전사 또는 회의·통화 기능을 위한 음성 처리에 동의하려면 1번을 누르라는 안내입니다. 위 한국어 설명은 의미를 전달하기 위한 것으로, 실제 한국어 음성 안내의 확정 문구는 아닙니다.

## 일반 공급 배포 일정

| 환경 | 배포 시작 예정 | 배포 완료 예정 |
|---|---|---|
| 전 세계 일반 공급(GA) | 2027년 1월 중순 | 2027년 1월 말 |
| GCC·GCC High·DoD 일반 공급(GA) | 2027년 1월 중순 | 2027년 2월 중순 |

이는 2026년 12월 15일 공지 기준의 향후 배포 계획입니다. Frontier나 프리뷰로 소개된 변경이 아니라 GA 순차 배포로 안내되어 있습니다.

## 도입·지원 체크포인트

Microsoft는 별도 필수 조치는 없다고 안내합니다. 관련 명시적 동의 정책이 활성화되어 있다면 새 경험이 자동 적용됩니다. 다만 운영 준비는 필요합니다.

1. 회의용·통화용 명시적 동의 정책을 각각 확인합니다.
2. PSTN 사용자에게 1번과 2번의 의미를 안내합니다.
3. 2번을 누르면 동의할 때까지 음소거가 유지된다는 내용을 지원 자료에 반영합니다.
4. Copilot만 사용하고 녹음·전사를 켜지 않는 경우도 지원 시나리오에 포함합니다.

예를 들어 외부 고객이 전화로 참여한 회의에서 발언할 수 없다고 문의하면, 동의 거절에 따른 음소거 상태인지도 확인할 수 있습니다. 이때 정책을 무조건 해제하기보다 실제 동의 상태와 적용 정책부터 확인하는 것이 합리적인 운영 방법입니다.

## 감사와 규정 준수

동의 정보는 기존 감사 메커니즘으로 기록됩니다. 원문은 **감사 기능 자체를 수정하는 변경은 아니다**라고 명시합니다. 새로운 별도 감사 제품이나 로그 기능이 추가된 것으로 해석하지 않아야 합니다.

관련 [Audio Conferencing 명시적 녹음·전사 동의 문서](https://learn.microsoft.com/microsoftteams/conferencing-recording-consent)는 원문에서 업데이트 예정으로 표시되어 있습니다. 문서와 공지의 설명 범위가 다를 때는 각각의 갱신 시점을 구분해 확인하시기 바랍니다.

## 마무리

이번 변화는 전화 참가자도 Copilot의 음성 처리에 명시적으로 의사를 표시하게 한다는 데 의미가 있습니다. **정책 활성화 여부, 회의·통화의 구분, 거절 시 음소거 동작**을 함께 안내하는 것이 현장 혼선을 줄이는 핵심입니다.

> **출처**: MC1593027 — [Microsoft Teams: Explicit consent for Copilot for PSTN participants in meetings and 1:1 calls](https://mc.merill.net/message/MC1593027)
>
> **Microsoft 365 Roadmap**: [582700](https://www.microsoft.com/microsoft-365/roadmap?filters=&searchterms=582700)
>
> 2026년 12월 15일 공지 기준입니다. 실제 출시 일정·기능은 변경될 수 있습니다.
