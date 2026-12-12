---
title: "말로 설명하고 계획을 확인하면 사이트 완성: SharePoint Copilot Site Builder"
date: 2026-12-12T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - SharePoint
  - SiteBuilder
  - Governance
excerpt: "SharePoint Site Builder는 자연어로 사이트를 요청하고 AI가 제안한 계획을 확인한 뒤 사이트를 만드는 기능입니다. 12월 Message Center의 GA 배포 예고와 아직 프리뷰로 설명하는 Learn 문서를 구분하고, 라이선스·사이트 생성 권한·운영 전 점검사항을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 말로 설명하고 계획을 확인하면 사이트 완성: SharePoint Copilot Site Builder

프로젝트 협업 공간을 만들 때는 사이트뿐 아니라 페이지, 작업 목록, 문서 라이브러리 구조도 함께 고민해야 합니다. SharePoint의 **Site Builder**는 필요한 공간을 자연어로 설명하면 Copilot이 먼저 구성 계획을 제안하고, 사용자가 확인한 뒤 사이트를 만드는 방식으로 이 작업을 돕습니다.

2026년 12월 12일 공개된 Message Center **MC1588807**은 이 기능의 전 세계 일반 공급(GA) 배포가 12월 중순 시작되어 12월 말 완료될 예정이라고 안내합니다. 다만 발표된 일정과 개별 테넌트의 사용 가능 여부는 다릅니다. 연결된 Learn 문서도 아직 프리뷰를 기준으로 설명하므로, 두 자료의 시점과 적용 범위를 나누어 살펴봐야 합니다.

---

## 핵심은 '즉시 생성'이 아니라 '계획을 검토한 뒤 생성'

Site Builder에서는 Copilot in SharePoint에 만들고 싶은 사이트를 설명하거나, 새로운 SharePoint 경험에서 **Build**를 선택해 시작합니다. Copilot은 사이트 계획을 제안하며, 사용자는 내용을 검토하고 수정한 다음 생성을 확정합니다.

![Copilot이 제안한 SharePoint 사이트 계획을 검토하는 화면](/mwkorea/assets/images/2026-12-12-SharePointCopilotSiteBuilder/image1.png)

연결된 [Microsoft Learn의 사이트 생성 안내](https://learn.microsoft.com/sharepoint/create-sites-with-ai)는 이 과정을 더 구체적으로 설명합니다. 페이지·목록·라이브러리와 필요한 열·보기 등을 계획에 포함하고, 대화로 구성요소를 추가하거나 이름을 바꿀 수 있습니다. **계획을 제안받았다는 사실만으로 사이트가 생성되지는 않습니다.** 생성 요청 후 확인 카드에서 **Confirm**을 선택해야 실행됩니다.

한국 조직에서 활용한다면 “프로젝트 사이트를 만들어 줘”에 그치기보다 업무 목적과 필요한 정보를 함께 전달하는 편이 좋습니다. 예를 들어 다음은 활용을 위한 프롬프트 예시이며, 특정 결과를 보장하는 제품 사양은 아닙니다.

> 신규 제품 출시 프로젝트용 협업 사이트를 만들어 줘. 일정과 담당자를 관리하는 작업 목록, 검토 중인 문서를 모을 라이브러리, 팀 공지 페이지가 필요해. 만들기 전에 구성을 먼저 보여 줘.

## 누가 사용할 수 있고, 관리자는 무엇을 확인해야 하나요?

MC1588807이 명시한 대상은 **Microsoft 365 Copilot 라이선스와 SharePoint 사이트 생성 권한이 있는 사용자**입니다. Copilot 비용 정책 및 사이트 생성을 관리하는 관리자도 영향 범위에 포함됩니다.

| 확인 항목 | 12월 Message Center 안내 |
|---|---|
| 플랫폼 | SharePoint Online 웹 환경 |
| 사용자 조건 | Microsoft 365 Copilot 라이선스 및 사이트 생성 권한 |
| 기존 정책 | 조직의 셀프서비스 사이트 생성 설정 준수 |
| 기본 제공 방식 | 조건을 충족하는 사용자에게 기본 활성화 |
| Site Builder 전용 설정 | 별도의 관리자 설정 없음 |
| 배포 전 필수 조치 | 별도 관리자 조치가 필요하지 않음 |

여기서 **전용 설정이 없다는 것은 기존 권한과 정책을 무시한다는 뜻이 아닙니다.** 사이트 생성이 제한된 사용자에게 새 권한이 자동 부여된다고 해석해서는 안 됩니다. 또한 원문은 Copilot 비용 정책 관리자를 언급하지만, 이 공지만으로 별도의 무료 사용 범위나 과금 단위를 단정할 수는 없습니다.

## 배포 일정과 Learn의 프리뷰 설명은 구분하세요

MC1588807의 세부 일정은 다음과 같습니다.

| 단계 | 공지에 명시된 일정 |
|---|---|
| 공개 프리뷰 | 2026년 10월 중순 시작, 12월 말 완료 예상 |
| 전 세계 GA | 2026년 12월 중순 시작, 12월 말 완료 예상 |

반면 2026년 12월 12일 확인한 Learn 문서는 **아직 프리뷰**라고 설명합니다. 해당 문서는 10월 24일 갱신 정보와 함께, SharePoint 관리자가 프리뷰를 활성화하고 **All Sites** 또는 **Exclude Selected Sites** 구성을 사용해야 한다고 안내합니다. **Selected Sites** 또는 **No Sites** 구성에서는 사용할 수 없다는 설명도 있습니다.

따라서 Learn의 프리뷰 활성화 조건을 12월 GA의 새로운 필수 설정으로 단정하거나, 반대로 12월 공지를 근거로 모든 테넌트에서 이미 프리뷰 설정이 불필요해졌다고 단정하지 않는 것이 안전합니다. **테넌트에 적용된 배포 단계와 관리자 메시지, 최신 제품 문서를 함께 확인**해야 합니다.

## 사이트 생성 이후에도 사람이 확인할 부분

Learn의 프리뷰 안내에 따르면 사이트 생성은 구성에 따라 **최대 15분** 걸릴 수 있으며 진행 중 브라우저를 닫지 않아야 합니다. 생성된 페이지·문서·목록 항목에는 샘플 콘텐츠가 포함될 수 있습니다.

같은 문서는 프리뷰에서 복잡한 Power Automate 흐름, 권한·공유 설정, 열·행 서식, 고급 웹 파트, 타사 통합 등을 자동 구성할 수 없는 예로 제시합니다. 이는 프리뷰 문서 기준 제한이며, GA에서 모두 해소됐다고 이 공지만으로 판단할 수 없습니다.

도입 시에는 다음을 운영 점검사항으로 권합니다.

- 생성 계획의 목록·라이브러리·열 구성이 실제 업무에 맞는지 확인합니다.
- 샘플 데이터를 업무 자료로 오해하지 않도록 교체하거나 정리합니다.
- 공유 대상과 권한, 조직의 정보보호 정책 적용 여부를 별도로 검토합니다.

MC 공지는 생성 결과로 **새 SharePoint 사이트가 저장**된다는 점을 명시합니다. 새로운 테넌트 간 통신 수단을 추가하는 기능은 아니며, 생성된 사이트도 기존 관리자 통제 아래 놓입니다.

## 마무리

Site Builder의 가치는 사이트를 빨리 만드는 것뿐 아니라, **업무 요구를 구체적인 구조로 바꾸고 실행 전에 검토할 수 있다는 점**에 있습니다. 라이선스와 사이트 생성 권한을 확인하고 작은 협업 공간부터 시험하되, 생성 완료를 권한·샘플 데이터·운영 준비까지 끝났다는 의미로 받아들이지는 마세요.

---

> 출처: **MC1588807 — Microsoft SharePoint: Create sites with Copilot using Site Builder**
>
> 원문: https://mc.merill.net/message/MC1588807
>
> Microsoft 365 Roadmap: [576708](https://www.microsoft.com/microsoft-365/roadmap?filters=&searchterms=576708)
>
> 보충 문서: [Create sites with AI — Microsoft Learn](https://learn.microsoft.com/sharepoint/create-sites-with-ai) — 2026년 12월 12일 확인, 프리뷰 설명과 12월 공지의 GA 배포 예고를 구분했습니다.
>
> **실제 출시 일정·기능은 변경될 수 있습니다.**
