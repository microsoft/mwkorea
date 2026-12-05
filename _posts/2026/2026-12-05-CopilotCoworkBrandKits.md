---
title: "Copilot Cowork에 브랜드 키트 적용: 문서와 발표자료를 처음부터 우리 회사답게"
date: 2026-12-05T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - CopilotCowork
  - BrandKits
  - Agent
  - Governance
excerpt: "Copilot Cowork가 브랜드 키트의 색상, 역할별 서체, 브랜드 보이스를 문서와 발표자료 생성에 적용합니다. 2026년 12월 단계별 GA 일정과 기존 접근 권한의 적용 방식, 아직 지원하지 않는 로고·이미지 삽입을 함께 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot Cowork에 브랜드 키트 적용: 문서와 발표자료를 처음부터 우리 회사답게

AI로 초안을 빨리 만들더라도 회사의 색상, 제목과 본문의 서체, 문장의 말투를 다시 맞추느라 시간이 들곤 합니다. Copilot Cowork의 이번 업데이트는 이 작업을 생성 단계로 옮깁니다. **사용할 브랜드 키트를 지정하면 Cowork가 문서와 발표자료를 처음부터 그 기준에 맞춰 만듭니다.**

Microsoft는 Message Center 공지 **MC1579701**에서 브랜드 키트의 색상, 역할별 서체, 브랜드 보이스를 Cowork가 적용한다고 안내했습니다. 예를 들어 분기 리뷰 발표자료를 요청할 때 회사 브랜드 키트 이름을 함께 쓰면 됩니다.

이 글은 RSS 발행 시각을 한국 시간으로 환산한 **2026년 12월 5일**을 기준으로 작성했습니다. 공개 아카이브의 Published 표시는 12월 4일이며, 아래 일정과 지원 범위는 해당 공지 시점의 설명입니다.

---

## 무엇이 달라지나요?

Cowork가 사용할 수 있는 브랜드 키트는 사용자가 이미 접근할 수 있는 키트입니다. **조직의 공식 브랜드 키트, 사용자가 만든 개인 키트, 다른 사람이 공유한 키트**가 여기에 포함됩니다.

생성 결과에는 키트의 다음 요소가 적용됩니다.

- **색상**: 브랜드에 맞는 색상으로 콘텐츠를 구성합니다.
- **역할별 서체**: 글꼴을 역할에 맞춰 적용합니다.
- **브랜드 보이스**: 조직의 표현 방식과 말투를 반영합니다.

이 변화의 핵심은 “만든 다음 다시 꾸미기”보다 “만들 때부터 브랜드를 지정하기”입니다. 다만 브랜드 키트 적용이 회사의 모든 서식 규칙이나 산출물 품질을 자동으로 보장한다는 뜻은 아닙니다. 최종 문서와 발표자료의 내용·표현은 검토해야 합니다.

## 두 가지 사용 방법과 단계별 일정

첫 번째 방법은 **프롬프트에 브랜드 키트 이름을 넣는 것**입니다. 원문 예시는 “Create the Q3 review deck using the Contoso brand kit.”입니다. 한국어로는 다음처럼 요청해 볼 수 있습니다.

> Contoso 브랜드 키트를 사용해 3분기 리뷰 발표자료를 만들어 줘.

두 번째 방법은 Cowork 작성창의 **+ / Add work context** 메뉴에서 브랜드 키트를 고르는 것입니다. 이후에는 키트의 레이아웃과 색상에 관한 추가 선택지도 제품 안에 제공될 예정입니다.

| 기능 | 원문에 안내된 전 세계 GA 일정 |
|---|---|
| 프롬프트에 브랜드 키트 이름을 지정 | 2026년 12월 첫째 주까지 롤아웃 완료 예정 |
| 작성창의 작업 컨텍스트 메뉴에서 선택 | 2026년 12월 중순까지 제공 목표 |
| 브랜드 키트의 레이아웃·색상 추가 선택지 | 2026년 12월 말까지 제공 목표 |

공지에 따르면 전체 롤아웃은 **2026년 11월 말 시작**합니다. 위 일정은 프리뷰나 Frontier 일정이 아니라 **General Availability (Worldwide)의 단계별 배포 계획**입니다. “전 세계 GA” 표기라도 모든 테넌트에 모든 선택지가 같은 날 나타난다고 해석하면 안 됩니다.

## 지원 대상과 아직 안 되는 일

대상은 **Copilot Cowork에 접근할 수 있는 상용 엔터프라이즈 테넌트 사용자**입니다. GCC, GCC High, DoD에는 이번 변경이 제공되지 않습니다. 접근 가능한 브랜드 키트가 없는 사용자는 변화가 없습니다.

특히 다음 제한을 구분해야 합니다.

- **Cowork 안에서 브랜드 키트를 만들거나 편집할 수는 없습니다.** 기존처럼 Microsoft Copilot 앱의 Create > Brand kits에서 관리합니다.
- **키트의 로고와 이미지는 아직 생성 콘텐츠에 삽입되지 않습니다.** 색상·서체·브랜드 보이스 적용과 로고·이미지 삽입은 서로 다른 기능입니다.
- **Cowork 전용의 별도 브랜드 키트 관리자 제어는 없습니다.** 기존 Microsoft Copilot의 접근·거버넌스 설정을 따릅니다.

원문은 해당 기능의 별도 가격이나 구체적인 SKU를 설명하지 않습니다. 따라서 브랜드 키트 기능이 모든 구독에 포함되거나, Cowork 접근 자격을 자동으로 부여한다고 단정할 수 없습니다.

## 관리자는 무엇을 준비하면 좋을까요?

**이 변경을 켜기 위한 관리자 조치는 필요하지 않습니다.** Cowork는 사용자가 이미 접근 가능한 키트만 사용하므로, 조직이 Microsoft Copilot에 구성한 브랜드 키트 접근 권한과 거버넌스가 그대로 적용됩니다.

기존 브랜드 키트 관리 진입 방법도 유지됩니다. 공지의 안내 순서는 다음과 같습니다.

1. 웹 또는 앱의 Copilot에서 왼쪽 위 **Apps and more**를 열고 **Create**를 선택합니다.
2. 로그인 안내가 나오면 적격 Microsoft Copilot 구독이 있는 계정으로 로그인합니다.
3. **More**를 선택하고, **Manage Brand Kits** 아래에서 **Brand Kits**를 엽니다.
4. 새 키트가 필요하면 **Create Brand Kit**를 선택합니다.

한국 기업의 도입 담당자라면 공식 키트의 이름과 사용 범위를 먼저 안내하는 것이 실용적입니다. 개인 키트·공유 키트와 공식 키트를 구분하고, 헬프데스크에는 메뉴별 배포 시점이 다를 수 있다는 점을 전달하면 혼선을 줄일 수 있습니다. 이는 운영 권고이며, 원문에 명시된 추가 필수 설정은 아닙니다.

공식 운영 안내는 [브랜드 키트 접근 및 거버넌스 구성](https://support.microsoft.com/en-us/microsoft-365-copilot/configure-brand-kit-access-and-governance)과 [Microsoft Copilot의 공식 브랜드 키트 생성·관리](https://support.microsoft.com/en-us/microsoft-365-copilot/create-and-manage-official-brand-kits-in-the-microsoft-365-copilot-app)를 참고할 수 있습니다.

## 마무리

이번 업데이트는 Cowork가 만드는 초안에 조직의 시각·언어 기준을 더 일찍 반영하는 변화입니다. 우선 이미 접근 가능한 공식 키트를 이름으로 지정해 문서나 발표자료를 생성하고, 색상·서체·말투가 기대대로 적용되는지 확인해 보세요. 로고와 이미지 삽입, Cowork 안에서의 키트 편집은 아직 지원 범위가 아니라는 점도 함께 기억해야 합니다.

> **출처**: MC1579701 — [Copilot Cowork: Create on-brand documents and decks with your Brand Kits](https://mc.merill.net/message/MC1579701). [Microsoft 365 Roadmap](https://www.microsoft.com/en-us/microsoft-365/roadmap)은 관련 출시 계획을 확인하는 참고 링크이며, 이 공지에는 개별 Roadmap ID가 명시되어 있지 않습니다. 실제 출시 일정·기능은 변경될 수 있습니다.
