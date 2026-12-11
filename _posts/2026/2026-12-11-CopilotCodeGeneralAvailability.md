---
title: "Copilot Code, Frontier 밖으로 확대: GA 전환 전에 점검할 관리자 설정"
date: 2026-12-11T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - CopilotCode
  - WorkIQ
  - Governance
  - GeneralAvailability
excerpt: "Microsoft Copilot Code가 Frontier를 넘어 일반 공급 대상으로 확대됩니다. 2026년 12월부터 시작하는 단계적 배포와 함께 실행 위치, Sandbox, Work IQ 권한, 로컬 플러그인 정책을 확인해야 합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot Code, Frontier 밖으로 확대: GA 전환 전에 점검할 관리자 설정

업무 중 필요한 앱이나 대시보드, 현황 추적 도구를 직접 만들 수 있다면 어떨까요? Microsoft Copilot Code는 Work IQ로 업무 맥락을 활용해 아이디어를 작동하는 솔루션으로 만드는 경험입니다.

2026년 12월 10일 공개된 공지 **MC1587361**은 Copilot Code의 일반 공급(GA) 전환과 대상 확대를 알립니다. 중요한 점은 “GA 발표”와 “우리 조직의 모든 사용자가 지금 사용할 수 있음”이 같지 않다는 것입니다. 라이선스와 지출 정책에 따른 대상 조건이 있고, 배포도 순차적으로 진행됩니다.

관리자에게는 기능 확대만큼 **실행 환경과 조직 데이터 접근을 어디에서 통제할 것인지**가 중요합니다. 이번 전환에서 확인할 항목을 정리합니다.

---

## Frontier에서 일반 공급으로, 배포는 단계적으로

| 구분 | 공지의 배포 시작 계획 |
|---|---|
| Standard Release | 2026년 12월 중순 |
| Deferred Release | 2027년 1월 중순 |

기존 Frontier 프로그램 밖의 적격 사용자에게도 접근이 점진적으로 확대됩니다. 각 배포가 시작되는 날 모든 대상 고객에게 동시에 제공되는 방식은 아닙니다.

대상은 **Microsoft 365 Copilot 라이선스가 있고, 적용 가능한 spending policy를 통해 Copilot Code 사용이 허용된 사용자**입니다. 따라서 라이선스 할당만 확인하고 도입 안내를 끝내지 말고, 해당 사용자의 지출 정책까지 함께 확인해야 합니다. 이번 공지만으로 별도 요금이나 무제한 사용 조건을 단정할 수는 없습니다.

## 실행 위치와 Sandbox 설정의 관리 체계가 바뀝니다

Code 전용으로 다루던 다음 설정이 Microsoft Copilot 관리자 제어에 포함됩니다.

- 코드 실행 위치
- 로컬 세션의 자동 승인
- Sandbox 설정

이는 Copilot Code가 사용하는 환경과 정책을 더 일관된 관리 체계에서 다루는 변화입니다. 관련 구성 요소로는 Microsoft Copilot 앱, Microsoft 365 관리 센터, Work IQ, Copilot Managed Runtime이 제시되어 있습니다.

기존 설정이 있으므로 새 정책을 검토할 필요가 없다고 가정하지 않는 편이 좋습니다. **현재 허용한 실행 환경이 전환 후 어느 Copilot 정책으로 관리되는지**를 확인하고, 조직의 운영·보안 기준에 맞는지 대조해야 합니다.

## Work IQ는 클라우드와 로컬을 구분해서 확인하세요

원문은 두 실행 환경의 조건을 구분합니다.

| 실행 환경 | Work IQ 관련 안내 |
|---|---|
| 클라우드 코딩 세션 | Work IQ가 기본 활성화됨 |
| 로컬 코딩 세션 | Global Administrator가 Work IQ를 통한 조직 데이터 접근 허용 여부를 구성하며, 필요한 관리자 동의를 확인해야 함 |

특히 **Work IQ MCP 도구의 권한이 올바르게 구성되어 있는지** 확인해야 합니다. 클라우드에서 기본 제공되는 동작을 근거로 로컬에도 같은 접근 권한이 자동 적용된다고 해석해서는 안 됩니다.

한국 조직에서는 시범 사용자에게 필요한 업무 데이터와 실행 환경을 먼저 정한 뒤, 그 범위에 맞게 정책과 관리자 동의를 점검하는 접근이 유용합니다. 이는 도입 권고이며, 공지가 새로운 데이터 보존 기간이나 접근 권한 모델 전체를 설명한 것은 아닙니다.

## 로컬 플러그인 정책은 별도로 준비해야 합니다

기존 로컬 플러그인을 사용 중이라면 **별도 plugins policy**를 놓치지 않아야 합니다. 공지는 전환 전에 이 정책을 구성하지 않으면 기존 로컬 플러그인 기능이 중단될 수 있다고 경고합니다.

예를 들어 시범 사용자들이 쓰던 플러그인이 있다면, 대상 사용자와 연결 기능을 파악하고 정책 적용 후에도 필요한 동작이 유지되는지 확인하는 것이 좋습니다. 실행 위치나 Sandbox 정책을 확인했다고 해서 플러그인 정책 점검을 대신할 수는 없습니다.

## 도입 담당자를 위한 실행 순서

1. **대상 사용자 확인**: Microsoft 365 Copilot 라이선스와 spending policy를 함께 확인합니다.
2. **실행 환경 확인**: 실행 위치, 로컬 자동 승인, Sandbox의 현재 설정과 전환 후 정책을 비교합니다.
3. **데이터 접근 확인**: 클라우드·로컬을 구분해 Work IQ MCP 권한과 필요한 관리자 동의를 점검합니다.
4. **플러그인 연속성 확인**: 로컬 플러그인을 사용하는 조직은 별도 정책을 전환 전에 구성합니다.
5. **내부 안내 갱신**: 실제 테넌트의 제공 여부를 확인한 뒤 사용 가이드와 지원 절차를 업데이트합니다.

시작 자료는 [Copilot Code 문서](https://aka.ms/copilot-code-docs)와 [Copilot Managed Runtime 소개](https://aka.ms/CopilotManagedRuntime-Blog)에서 확인할 수 있습니다. 이 글의 일정과 조건은 MC1587361 공지 시점 기준이며, 실제 적용 전 최신 문서와 테넌트 설정을 다시 확인하세요.

## 마무리

Copilot Code의 GA는 업무 솔루션을 만드는 경험의 대상을 넓히는 변화입니다. 조직에서는 기능 공개 여부만 보는 대신 **누가, 어느 환경에서, 어떤 업무 데이터와 플러그인에 접근할 수 있는지**를 함께 준비하는 것이 핵심입니다.

> **출처**: [MC1587361 — Microsoft Copilot Code is now rolling out](https://mc.merill.net/message/MC1587361). [Microsoft 365 Roadmap 571887](https://www.microsoft.com/microsoft-365/roadmap?filters=&searchterms=571887). **실제 출시 일정·기능은 변경될 수 있습니다.**
