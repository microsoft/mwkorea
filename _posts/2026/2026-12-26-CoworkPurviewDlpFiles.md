---
title: "Copilot Cowork에 첨부한 민감 파일, Purview DLP로 보호합니다"
date: 2026-12-26T00:00:00 KST
categories:
  - Copilot
tags:
  - CopilotCowork
  - MicrosoftPurview
  - DataLossPrevention
  - Security
excerpt: "Microsoft Purview DLP가 Copilot Cowork 프롬프트에 첨부하거나 참조한 파일까지 평가할 예정입니다. 처리 차단과 웹 검색만 차단하는 방식, 기존 레이블 정책의 점검 사항을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot Cowork에 첨부한 민감 파일, Purview DLP로 보호합니다

Copilot Cowork에 문서 분석을 요청할 때는 사용자가 직접 입력한 질문뿐 아니라 첨부하거나 링크로 참조한 파일의 내용도 살펴야 합니다. Microsoft는 Purview 데이터 손실 방지(DLP) 정책이 Cowork 프롬프트의 파일을 평가하도록 확장할 예정이라고 안내했습니다.

관리자는 민감 정보 유형이나 민감도 레이블, 레이블이 없는 파일에 대한 조건을 구성하고, 파일 처리 전체를 차단하거나 외부 웹 검색만 차단하는 방법을 선택할 수 있습니다. 기존 레이블 정책을 운영하는 조직은 새 동작에 맞춰 규칙을 점검해야 합니다.

---

## 무엇이 달라지나요?

기존 Cowork DLP는 사용자가 프롬프트에 입력한 텍스트를 평가합니다. 이번 업데이트가 적용되면 **Processing prompts** 활동에 대한 규칙에서 프롬프트에 업로드하거나 참조한 파일도 평가할 수 있습니다. 로컬 업로드뿐 아니라 OneDrive와 SharePoint 파일, 파일 링크, 클라우드 첨부 파일도 대상입니다.

관리자가 지정할 수 있는 조건은 다음과 같습니다.

- **민감 정보 유형(SIT) 포함**: 기본 제공 또는 사용자 지정 SIT와 일치하는 파일을 평가합니다. 보호를 위해 파일에 레이블이 붙어 있어야 하는 것은 아닙니다.
- **민감도 레이블**: 지정한 레이블이 적용된 파일을 대상으로 규칙을 구성합니다.
- **레이블이 없는 콘텐츠**: 아직 분류되지 않은 파일을 Cowork에서 사용하지 않도록 제한할 수 있습니다.

하나의 규칙에 SIT 조건과 민감도 레이블 조건을 함께 넣을 수 없으므로 각각 별도의 규칙으로 구성해야 합니다.

![Cowork 프롬프트 파일에 적용할 DLP 조건 설정](/mwkorea/assets/images/2026-12-26-CoworkPurviewDlpFiles/image1.png)

## 전체 처리 차단과 웹 검색만 차단

정책에 일치하는 파일에 대해 원문은 두 가지 조치를 설명합니다.

| 조치 | 파일에 대한 동작 |
|---|---|
| **Block** | Cowork가 파일 내용을 처리하거나 응답에 사용하는 것을 차단합니다. 외부 웹 검색과 내부 Microsoft Graph 기반 응답에도 사용하지 않습니다. |
| **Block web search only** | 파일 내용을 외부 웹 검색에 보내지 않도록 제한하면서, 내부 데이터 소스를 활용한 응답은 허용할 수 있습니다. |

파일 처리를 차단해도 사용자의 원래 파일 접근 권한이 바뀌는 것은 아닙니다. 정책 일치 내역은 Activity Explorer와 감사 로그에서 확인할 수 있으며, 실제 적용 전 시뮬레이션 모드로 영향을 살펴볼 수 있습니다.

![DLP 규칙의 차단 조치 설정](/mwkorea/assets/images/2026-12-26-CoworkPurviewDlpFiles/image2.png)

## 관리자가 준비할 사항

1. Microsoft Purview 포털에서 **Data loss prevention > Policies > Create policy**로 이동합니다.
2. 보호할 데이터 위치로 **Microsoft Copilot, Copilot Chat, and Copilot Cowork**를 선택하고 정책 이름과 포함·제외할 사용자 및 그룹을 지정합니다.
3. 규칙에서 **Processing prompts** 활동과 **Files in prompt**를 선택하고 필요한 SIT 등의 조건을 추가합니다.
4. 조직의 정책에 맞게 **Block** 또는 **Block web search only**를 선택합니다. SIT 또는 레이블 없는 파일을 대상으로 하는 새 규칙은 우선 파일럿 그룹에서 시뮬레이션하는 것이 좋습니다.
5. 정책 일치 결과를 검토하고 사용자와 헬프데스크에 일부 파일이 Cowork 응답에 사용되지 않을 수 있음을 안내합니다.

특히 기존에 **레이블이 지정된 파일의 업로드 또는 참조를 제한**하고 있다면 Copilot 및 Cowork DLP 정책을 검토하세요. 원문은 업데이트가 테넌트에 적용될 때 같은 레이블을 조건으로 하는 Processing prompts 규칙을 추가하고 직접 켜서 보호 공백이 생기지 않도록 안내합니다. SIT와 레이블 없음 조건은 많은 파일에 일치할 수 있으므로 먼저 시뮬레이션하는 것이 중요합니다.

민감도 레이블, 레이블 없음, 파일 조건에는 **Microsoft 365 E5**가 필요합니다. Copilot DLP 정책을 보거나 편집하는 관리자에게도 필요한 역할 그룹 권한이 있어야 하며, 원문은 Data Security AI 관리자도 편집할 수 있다고 설명합니다. 기능이 제공된다고 해서 정책이 자동으로 구성되는 것은 아니므로 기존 구성과 새 정책을 검토하세요.

## 제공 일정

2026년 12월 25일 원문 공지 기준 예정 일정입니다.

- **공개 프리뷰**: 2027년 1월 중순부터 시작해 2월 초까지 완료 예정
- **전 세계 일반 공급(GA)**: 2027년 3월 초부터 시작해 3월 초까지 완료 예정

테넌트별 적용 시점은 다를 수 있습니다. 배포 전에 민감도 레이블 보호가 새 규칙에서 유지되는지 확인하고, 파일럿 결과를 바탕으로 적용 범위를 넓혀 보세요.

> 출처: [MC1606436 — Microsoft Purview: Protect sensitive files in Cowork prompts and web search](https://mc.merill.net/message/MC1606436), [Microsoft 365 Roadmap 580459](https://www.microsoft.com/microsoft-365/roadmap?id=580459). 실제 출시 일정·기능은 변경될 수 있습니다.
