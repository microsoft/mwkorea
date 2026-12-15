---
title: "Purview의 Security Copilot 맥락 요약 중단, 검토 업무는 어떻게 이어갈까요?"
date: 2026-12-15T00:00:00 KST
categories:
  - Copilot
tags:
  - MicrosoftPurview
  - SecurityCopilot
  - CommunicationCompliance
  - Governance
excerpt: "Microsoft Purview Communication Compliance에서 Security Copilot의 맥락 요약 기능이 비활성화되었습니다. AI 생성 요약의 콘텐츠 출처 요건을 다루기 위한 조치이며, 다른 커뮤니케이션 규정 준수 기능은 계속 사용할 수 있습니다. 검토자 안내와 사내 교육 자료에서 달라져야 할 부분을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Purview의 Security Copilot 맥락 요약 중단, 검토 업무는 어떻게 이어갈까요?

커뮤니케이션 규정 준수 검토에서 AI 요약은 내용을 빠르게 파악하도록 돕습니다. 하지만 요약을 제공하는 것만큼 중요한 것이 그 결과의 근거와 콘텐츠 출처를 어떻게 다루느냐입니다.

Microsoft는 2026년 12월 15일 메시지 센터 공지 **MC1593030**을 통해 **Microsoft Purview Communication Compliance의 Security Copilot contextual summarization** 기능을 비활성화했다고 안내했습니다. 이유는 AI가 생성한 요약의 **콘텐츠 출처(content provenance) 요건**을 다루기 위해서입니다.

이번 변경은 Purview 전체나 Security Copilot 전체의 중단이 아닙니다. 영향 범위는 Communication Compliance에서 검토 대상 커뮤니케이션의 맥락 요약을 생성하는 기능입니다.

---

## 무엇이 중단되고 무엇이 유지되나요?

| 구분 | 공지 시점의 상태 |
|---|---|
| Security Copilot 맥락 요약 | 검토 대상으로 표시된 커뮤니케이션에 대해 새로 생성할 수 없음 |
| 기타 Communication Compliance 기능 | 계속 사용 가능 |
| 기존 조사·검토 워크플로와 제어 기능 | 계속 사용 가능 |
| 관리자 필수 조치 | 없음 |

따라서 요약 생성이 되지 않는 현상을 곧바로 전체 규정 준수 검토 서비스의 장애로 볼 필요는 없습니다. 원문이 안내하는 대안은 **기존 Communication Compliance 검토 워크플로와 제어 기능으로 조사를 계속하는 것**입니다.

다만 공지는 과거에 생성한 요약의 보관·삭제·열람 동작까지 설명하지는 않습니다. 새 요약 생성 중단이라는 확인된 범위를 넘어 기존 데이터의 처리 방식까지 단정해서는 안 됩니다.

## 적용 시점과 복구 안내

이번 변경의 적용은 **2026년 11월 말에 시작되어 12월 초에 완료**되었습니다. 12월 15일 공지에서 미래의 비활성화를 예고한 것이 아니라, 이미 완료된 변경을 안내한 것입니다.

Microsoft는 기능이 복구되면 메시지 센터를 통해 추가 공지를 제공하겠다고 밝혔습니다. **복구 날짜는 이 공지에 명시되어 있지 않습니다.** 특정 날짜에 자동으로 재개된다고 내부 사용자에게 안내하지 않는 것이 좋습니다.

## 검토 담당자에게 필요한 안내

관리자 설정 변경은 필요하지 않지만, 실제 조사 업무를 맡는 검토자에게는 변화에 대한 설명이 필요합니다.

1. Communication Compliance의 Security Copilot 맥락 요약 생성이 현재 중단되었음을 알립니다.
2. 조사와 판단은 기존 검토 워크플로 및 제어 기능을 이용해 계속하도록 안내합니다.
3. 요약 생성 기능을 전제로 작성한 사내 가이드·교육 자료·체크리스트를 수정합니다.
4. 복구 여부는 후속 메시지 센터 공지를 기준으로 확인합니다.

이는 기능을 다른 비승인 AI 도구로 대체하라는 의미가 아닙니다. 규정 준수 조사에 포함되는 원문 데이터를 외부 도구에 옮기는 방식은 이번 공지에서 제안한 조치가 아닙니다.

## 거버넌스 관점에서 읽어야 할 점

원문이 설명하는 목적은 **AI 생성 결과의 콘텐츠 출처 요건에 요약 동작을 맞추는 것**입니다. 구체적인 결함 유형이나 보안 사고가 있었다고 발표한 것은 아니므로, 이를 정보 유출이나 데이터 손실로 확대 해석할 근거는 없습니다.

한국 기업의 도입 담당자는 AI 요약을 활용하는 업무 절차에 요약을 사용할 수 없을 때의 대체 검토 경로가 있는지도 살펴볼 수 있습니다. 이는 이번 공지의 의무 사항이 아니라, 기능 의존도를 관리하기 위한 운영상 권고입니다.

## 참고 문서와 마무리

기존 검토 업무를 확인하려면 다음 공식 문서를 참고할 수 있습니다.

- [Communication Compliance 개요](https://learn.microsoft.com/en-us/purview/communication-compliance)
- [Communication Compliance 경고 조사 및 수정](https://learn.microsoft.com/en-us/purview/communication-compliance-investigate-remediate)
- [Microsoft 365 관리 센터의 Copilot 설정: 보안 및 규정 준수](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-page#security-and-compliance)

핵심은 **맥락 요약은 중단되었지만, 규정 준수 조사 업무는 기존 절차로 계속할 수 있다**는 점입니다. 검토자에게 영향 범위와 대체 경로를 명확하게 전달하고, 재개 일정은 후속 공지로 확인하시기 바랍니다.

> **출처**: MC1593030 — [Microsoft Purview | Security Copilot contextual summarization turned off in Communication Compliance](https://mc.merill.net/message/MC1593030)
>
> **Microsoft 365 Roadmap**: [공식 로드맵](https://www.microsoft.com/microsoft-365/roadmap) — 원문에 개별 Roadmap ID나 복구 일정은 명시되어 있지 않습니다.
>
> 2026년 12월 15일 공지 기준입니다. 실제 출시 일정·기능은 변경될 수 있습니다.
