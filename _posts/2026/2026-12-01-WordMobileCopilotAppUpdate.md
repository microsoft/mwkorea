---
title: "iPhone·iPad Word의 Copilot이 안 보인다면? 앱 버전과 새 진입점을 확인하세요"
date: 2026-12-01T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - Word
  - iPhone
  - iPad
  - DynamicActionButton
  - CoScribe
excerpt: "iPhone·iPad용 Word의 지원되는 Copilot 경험은 Dynamic Action Button을 통해 이용하도록 바뀌었습니다. 최신 기능 접근에 필요한 클라우드별 앱 버전과 iPhone 전용 CoScribe의 조건, 헬프데스크와 교육 자료에서 수정할 내용을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# iPhone·iPad Word의 Copilot이 안 보인다면? 앱 버전과 새 진입점을 확인하세요

모바일 Word에서 예전에 쓰던 Copilot 진입점이 보이지 않는다면, 기능 자체가 사라졌다고 판단하기 전에 앱 버전과 접근 위치를 먼저 살펴볼 필요가 있습니다.

Microsoft는 2026년 12월 1일 공지 **MC1574667**에서 iPhone·iPad용 Word의 최신 지원 Copilot 기능을 이용하려면 호환되는 앱 버전으로 업데이트해야 한다고 안내했습니다. 지원되는 경험의 진입점은 **Dynamic Action Button(DAB)**이며, 여기에서 **Edit with Copilot**도 이용합니다.

중요한 시점 차이도 있습니다. 공지는 12월에 발행됐지만 기존 문서 캔버스 내 진입점의 교체 시점은 **2026년 9월**로 설명합니다. 앞으로의 교체 예고가 아니라 이미 바뀐 경험에 맞춰 앱과 안내 자료를 점검하라는 공지입니다.

---

## 기존 진입점에서 Dynamic Action Button으로

원문에 따르면 2026년 9월에 DAB가 다음의 기존 in-canvas Copilot 경험을 대체했습니다.

- Proactive Start
- Insert
- Draft with Selection
- Start

사용자는 지원되는 Copilot 기능에 DAB로 접근하게 됩니다. 따라서 헬프데스크가 예전 버튼이나 메뉴를 기준으로 안내하면, 업데이트된 앱을 쓰는 사용자도 기능을 찾지 못할 수 있습니다.

**DAB는 새로운 접근 경로이며, 공지는 여기에서 Edit with Copilot에 접근할 수 있다고 설명합니다.** 이 공지만으로 모든 클라우드와 모든 앱 버전에서 기능 구성이 동일하다고 확대 해석해서는 안 됩니다.

## 클라우드별로 확인해야 할 버전

공지의 요약에 제시된 최신 DAB Copilot 기능 접근 기준은 Public Cloud **`2.114.26100837` 이상**, Sovereign Cloud **`2.115.1023.1` 이상**입니다. 본문에는 Public Cloud의 DAB 접근 시작 버전이 별도로 제시되므로 두 기준을 구분해야 합니다.

| 환경 | DAB 접근에 관해 본문이 설명한 버전 | 최신 지원 기능을 위한 업데이트 기준과 CoScribe 조건 |
|---|---|---|
| Public Cloud, Worldwide | Word `2.108.406.4`부터 iPhone·iPad에서 DAB 접근 지원 | 최신 호환 기준은 `2.114.26100837` 이상. iPhone의 CoScribe는 이보다 이전 버전에서 더 이상 이용할 수 없음 |
| Sovereign Cloud, GCC·GCC High·DoD | Word `2.115.1023.1`부터 iPhone·iPad에서 DAB 접근 지원 | `2.115.1023.1` 이상. 업데이트된 iPhone CoScribe도 이 버전부터 지원 |

쉽게 말하면 **DAB가 보이는 최소 버전과 최신 기능을 유지하기 위한 업데이트 기준은 같은 설명이 아닙니다.** 조직에서는 낮은 버전으로 DAB가 보이는지만 확인하기보다, Microsoft가 권장한 최신 사용 가능 버전으로 업데이트하는 것이 적절합니다.

## CoScribe는 iPhone 전용입니다

이번 공지에서 CoScribe 관련 조건은 특히 중요합니다.

**CoScribe는 iPhone에서만 제공됩니다.** iPad용 Word에도 DAB를 통한 지원 Copilot 경험이 있지만, 이를 근거로 iPad에서도 CoScribe가 지원된다고 안내하면 안 됩니다.

Public Cloud에서 iPhone CoScribe를 사용하는 경우 Word **`2.114.26100837` 이상**이 필요합니다. Sovereign Cloud에서는 업데이트된 CoScribe 경험이 **`2.115.1023.1` 이상**에서 지원됩니다.

또한 앱 업데이트가 필요하다는 설명을 Copilot 라이선스나 조직 정책 조건이 없어진다는 의미로 받아들여서는 안 됩니다. 이 공지는 앱 버전과 진입점 변경을 다루며, 새로운 무료 사용 권리를 발표하지 않습니다.

## 제공 상태와 영향 범위

원문은 **Worldwide, GCC, GCC High, DoD에서 General Availability로 현재 이용 가능**하다고 안내합니다. 이는 2026년 12월 1일 공지 시점의 설명이며, 미래 배포를 기다리라는 안내가 아닙니다.

영향 대상은 iPhone·iPad용 Word에서 Copilot을 사용하는 조직과 사용자, 그리고 iPhone에서 CoScribe를 쓰는 사용자입니다. 데스크톱 Word나 다른 모바일 운영체제에 동일한 버전 조건을 적용하는 공지는 아닙니다.

## 관리자와 헬프데스크의 실행 체크리스트

1. **사용 중인 클라우드와 앱 버전을 확인합니다.** Public Cloud와 Sovereign Cloud의 기준을 구분하고, 영향받는 사용자가 최신 사용 가능 버전을 실행하도록 안내합니다.
2. **CoScribe 사용자에게 별도 공지합니다.** iPhone 전용임을 명시하고, 이전 버전에서 접근이 중단될 수 있다는 점을 전달합니다.
3. **지원 안내를 DAB 기준으로 바꿉니다.** 지원되는 Copilot 경험은 이전 in-canvas 진입점이 아닌 Dynamic Action Button으로 접근한다고 설명합니다.
4. **내부 문서와 교육 자료를 수정합니다.** Proactive Start, Insert, Draft with Selection, Start를 현재 진입점으로 소개하는 화면이나 절차를 점검합니다.

한국 조직에서는 모바일 기기의 앱 업데이트가 지연되는 사용자와, 예전 교육 자료를 따라 기능을 찾는 사용자를 나누어 대응하면 좋습니다. 이는 운영상의 제안이며, 원문에 별도 기기 관리 정책이나 자동 업데이트 절차가 제시된 것은 아닙니다.

## 마무리

이번 공지의 핵심은 **앱을 최신 상태로 유지하고, 바뀐 진입점으로 안내하라**는 것입니다. 특히 CoScribe 관련 문의는 iPhone 여부와 클라우드별 버전 기준을 먼저 확인하면 원인을 더 정확하게 좁힐 수 있습니다.

> **출처**: [MC1574667 — Microsoft Word for iPhone and iPad: App update required to access the latest supported Copilot capabilities](https://mc.merill.net/message/MC1574667), 2026년 12월 1일 공지.
>
> **Microsoft 365 Roadmap**: [공식 로드맵](https://www.microsoft.com/en-us/microsoft-365/roadmap). 공개 원문에는 개별 Roadmap ID나 해당 항목의 직접 링크가 제시되어 있지 않습니다.
>
> 실제 출시 일정·기능은 변경될 수 있습니다.
