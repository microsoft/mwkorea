---
title: "Copilot 관리 설정, 이제 찾기 쉽게: All settings와 경험별 필터"
date: 2026-12-10T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - Administration
  - Governance
  - Cowork
  - CopilotChat
excerpt: "Microsoft 365 관리 센터의 Copilot 설정에서 View all이 All settings로 바뀝니다. 경험별 필터와 다섯 가지 설정 분류가 추가되지만, 기존 설정값이나 사용자 경험은 변경되지 않습니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot 관리 설정, 이제 찾기 쉽게: All settings와 경험별 필터

Copilot 관리자는 데이터 접근부터 모델, 에이전트와 자동화까지 여러 종류의 설정을 함께 살펴봐야 합니다. 설정이 어느 경험에 적용되는지 구분하기 어려우면, 정책 검토나 담당 부서 간 협의에도 시간이 걸립니다.

Microsoft의 **MC1585918** 공지는 Microsoft 365 관리 센터의 Copilot 설정 화면을 더 쉽게 탐색하도록 바꾸는 업데이트입니다. 기존 **View all** 탭은 **All settings**로 이름이 바뀌고, 경험별 필터·분류·검색 기능이 제공됩니다.

핵심은 **설정의 변경이 아니라 설정을 보여 주는 방식의 변경**이라는 점입니다. 기존 구성값, 기본값, Copilot 사용자 경험에는 영향을 주지 않으며 필수 관리자 조치도 없습니다.

---

## 경험별 필터로 적용 대상을 먼저 좁힙니다

All settings 상단에서는 **Chat, Cowork, Code, Autopilot**별로 설정 목록을 걸러 볼 수 있습니다. 각 필터에는 해당 경험에 적용되는 설정의 개수가 표시됩니다.

목록의 **Applies to** 열도 일반적인 Microsoft Copilot이라는 표기 대신, 해당 설정이 실제로 영향을 주는 구체적인 Copilot 경험을 표시합니다. 특정 경험을 운영하는 담당자가 관련 설정을 찾는 데 도움이 되는 변화입니다.

검색 상자도 제공됩니다. 예를 들어 브라우저 사용 정책을 검토할 때 전체 목록을 차례로 읽기보다, 검색과 경험별 필터를 함께 이용할 수 있습니다. 이는 화면 활용 예시이며 새로운 정책 기능이 추가된다는 의미는 아닙니다.

## 다섯 가지 분류로 관리 영역을 구분합니다

각 설정에는 다음 중 하나의 분류가 부여됩니다. 새 **Category** 열에서 확인하고 필터로 사용할 수 있습니다.

| 분류 | 관리하는 내용 |
|---|---|
| User and data access | Copilot 기능에 접근할 수 있는 사용자와 Copilot이 사용할 수 있는 데이터 |
| User experiences | 사용자의 Copilot 발견·상호작용·피드백 방식 |
| Automation and extensibility | 에이전트, 에이전트 오케스트레이션, 패키지 업로드, 자동화된 작업 |
| AI providers and models | 사용자가 이용할 수 있는 AI 공급자와 모델 |
| Other | 다른 관리 센터에서 관리하는 설정의 링크와 나머지 설정 |

한국 기업의 운영 담당자는 이 분류를 내부 점검표와 연결해 볼 수 있습니다. 접근·데이터 담당자는 첫 번째 분류를, 에이전트 운영자는 자동화·확장성 분류를 우선 확인하는 식입니다. 다만 **이 분류 자체가 관리자 역할이나 권한을 새로 부여하는 것은 아닙니다.**

## 출시 일정: 원문 공지와 실제 테넌트 화면을 구분하세요

원문에 기재된 일정은 다음과 같습니다.

| 대상 | 단계 | 원문상 시작·완료 예정 |
|---|---|---|
| Worldwide | General Availability | 2026년 11월 말 시작, 11월 말 완료 예상 |
| GCC | General Availability | 2026년 11월 말 시작, 12월 중순 완료 예상 |
| GCC High | General Availability | 2026년 11월 말 시작, 12월 중순 완료 예상 |

**공개 페이지의 게시일은 2026년 12월 9일이지만, 본문은 Worldwide 배포 일정을 11월 말로 안내합니다.** 이 글의 날짜는 RSS 발행 시각을 한국 시간으로 환산한 12월 10일입니다. 공지가 게시된 시점과 배포 예정 시점이 다르므로, 날짜를 임의로 수정하거나 모든 테넌트에서 이미 완료됐다고 단정하지 않고 실제 관리 센터에서 확인하는 것이 좋습니다.

## 관리자에게 필요한 일은 무엇인가요?

필수 설정 변경이나 마이그레이션은 없습니다. Microsoft는 다음과 같은 준비를 권장합니다.

- **Copilot > Settings > All settings**에서 새 필터와 분류를 확인합니다.
- Copilot 설정을 함께 관리하는 부서에 탭 이름 변경을 공유합니다.
- 내부 운영 문서와 교육 자료의 **View all** 표현을 새 화면에 맞게 갱신합니다.

원문은 별도로 식별된 컴플라이언스 고려사항이 없다고 안내하면서 조직별 검토를 권고합니다. 이를 새로운 규정 준수 인증이나 기존 정책 검토의 면제로 해석해서는 안 됩니다.

## 마무리

이번 변화는 기능을 켜거나 끄는 정책 업데이트가 아니라, **어떤 설정을 어디서 찾아야 하는지 더 명확히 하는 관리 화면 개선**입니다. 기존 구성은 유지하면서 경험별 적용 범위와 담당 관리 영역을 빠르게 파악하는 데 초점을 맞춰 내부 가이드를 정리해 보세요.

> **출처**: MC1585918 — [Updated All settings experience for Copilot settings](https://mc.merill.net/message/MC1585918). [Microsoft 365 Roadmap](https://www.microsoft.com/microsoft-365/roadmap)에서도 관련 업데이트를 확인할 수 있습니다. 공개 원문에 개별 Roadmap ID나 항목 링크는 제시되어 있지 않습니다. **실제 출시 일정·기능은 변경될 수 있습니다.**
