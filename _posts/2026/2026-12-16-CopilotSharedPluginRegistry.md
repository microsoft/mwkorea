---
title: "한 번 승인한 Copilot 플러그인, Word와 Excel에서도 그대로"
date: 2026-12-16T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - Plugins
  - CopilotCowork
  - Word
  - Excel
  - PowerPoint
  - Governance
excerpt: "Microsoft의 공유 플러그인 레지스트리가 Word와 Excel을 비롯한 여러 Copilot 환경에서 일반 공급됩니다. 재무·영업·법무가 고객 계약 갱신을 이어가는 사례와 PowerPoint의 12월 말 배포 목표, 관리자·개발자 확인 사항을 살펴봅니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 한 번 승인한 Copilot 플러그인, Word와 Excel에서도 그대로

고객 계약 하나를 갱신하는 일에도 재무의 숫자, 영업의 고객 정보, 법무의 계약 검토가 연결됩니다. 그런데 앱이 바뀔 때마다 도구를 다시 찾거나 업무 흐름을 새로 구성해야 한다면, Copilot으로 줄인 시간을 인수인계 과정에서 다시 쓰게 됩니다.

Microsoft는 미국 시간 2026년 12월 15일 **공유 플러그인 레지스트리의 앱 간 확장**을 소개했습니다. Copilot 앱과 Cowork에서 쓰던 플러그인을 Word와 Excel 등에서도 사용할 수 있도록 연결하는 변화입니다. 한국 시간 기준 발행일은 12월 16일이며, PowerPoint는 일반 공급 배포를 시작해 **12월 말 완료를 목표**로 합니다.

핵심은 앱마다 별도 플러그인을 다시 만드는 것이 아니라, **IT가 승인한 플러그인을 지원되는 여러 업무 환경에서 활용하는 것**입니다.

---

## 플러그인에 담기는 두 요소

원문은 플러그인을 **skills와 tools를 함께 묶은 패키지**로 설명합니다.

| 구성 | 역할 | 업무 관점의 의미 |
|---|---|---|
| Skills | 작업 방식을 일관되게 수행하도록 돕는 재사용 지침 | 같은 업무를 처리할 때 조직이 정한 절차와 기준 활용 |
| Tools | 커넥터 등 정보 탐색과 작업 실행을 위한 도구 | 설정된 권한 범위에서 업무 데이터와 시스템 연결 |

사용자가 Word, Excel, PowerPoint, Copilot 앱 또는 Cowork 중 어디에서 시작하더라도 지원되는 동일 플러그인을 활용하도록 하는 구조입니다. IT는 Microsoft·파트너·자체 제작 플러그인을 한곳에서 승인하고 관리할 수 있고, 개발자와 파트너는 한 번 게시한 플러그인을 지원 환경 전반에 제공할 수 있습니다.

다만 **플러그인 승인이 데이터 접근 권한을 무시하게 만드는 것은 아닙니다.** 원문도 설정된 권한 안에서 정보를 찾고 작업한다고 설명합니다.

## 고객 계약 갱신으로 보는 세 부서의 연결

아래는 원문이 제시한 업무 시나리오입니다. 각 단계에서 Copilot이 작업을 보조하지만, 중요한 예외와 계약 판단은 담당자가 검토합니다.

### 재무: 분기 마감에서 갱신 위험 발견

재무 분석가는 Copilot에 거래 대사, 증빙 정리, 예외 표시를 요청합니다. 이어 예측치를 갱신하고 전월 대비 변동 원인을 살펴보면서, 갱신을 앞둔 고객 계정의 변화를 확인합니다. 영업에는 숫자만 담긴 파일이 아니라 **검토가 필요한 위험과 배경이 정리된 통합 문서**를 넘기는 흐름입니다.

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/f45162a0-e58a-4c33-ba30-49abb3acfafd" title="Copilot for finance 원문 데모" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

### 영업: 같은 숫자로 고객 현황과 제안 구성

영업 담당자는 재무가 넘긴 통합 문서를 바탕으로 갱신 진행 상황, 구매 의사결정 관계자, 참여가 부족한 이해관계자를 파악합니다. 이후 PowerPoint에서 영업 플러그인을 활용해 계정 인사이트, 영업 기회, 약속한 사항을 고객 검토용 자료로 구성합니다.

이때 재무 숫자를 처음부터 다시 옮겨 만드는 대신 기존 업무 자료를 이어서 사용합니다. 단, **PowerPoint 지원은 원문 시점에 배포 중**이므로 실제 테넌트의 제공 여부를 확인해야 합니다.

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/7aa78c5a-5917-4c63-a226-20c736a5bb32" title="Copilot for sales 원문 데모" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

### 법무: 승인된 선례와 플레이북으로 검토

법무는 Word에서 조직이 승인한 선례를 바탕으로 갱신 계약을 작성하고, 플레이북에 맞춰 조항을 검토하도록 요청합니다. Copilot이 수정안을 제안하면 **실제 적용할 편집과 의견은 변호사가 결정**합니다.

마지막으로 사업 책임자는 Cowork에서 재무 통합 문서, 영업 발표자료, 검토된 계약을 함께 다룹니다. 부서별 상태를 따로 쫓는 대신 하나의 갱신 업무를 연결해 보는 시나리오입니다.

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/b8f73a9b-d77a-4f33-8f1d-4dac1bb828cc" title="Copilot for legal 원문 데모" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

## Microsoft와 파트너 시스템의 연결

원문은 Microsoft 데이터·업무 시스템의 예로 **Fabric IQ와 Dynamics 365 ERP apps plugin**을 듭니다. 파트너 플러그인은 전문 데이터와 업무 도구를 더합니다.

| 분야 | 원문에 소개된 파트너 |
|---|---|
| 재무 | FactSet, LSEG, Moody's, Ramp, Rogo, S&P Global |
| 회계 | Avalara, Intuit QuickBooks, Mercury, Rillet, Xero, Zoho Books |
| 영업 | Cloudinary, Frontify, Hubspot, Salesforce, Seismic, Showpad |
| 법무 | Bloomberg Law, DocuSign, Harvey, iManage, Legora, Thomson Reuters의 CoCounsel |

이 목록은 원문이 소개한 가용 플러그인 사례입니다. **각 파트너 서비스의 계약·구독·연결 조건이나 데이터 권한까지 자동으로 포함된다는 의미는 아닙니다.** 실제 도입에서는 조직의 기존 계약과 연결 구성을 확인해야 합니다.

## GA 범위와 도입 체크포인트

원문의 제공 현황은 다음과 같습니다.

- **일반 공급**: Word, Excel, Teams, Cowork, SharePoint, Copilot의 공유 플러그인 레지스트리.
- **일반 공급 배포 진행 중**: PowerPoint. 2026년 12월 말 완료 목표이며, 이미 모든 사용자에게 배포됐다는 뜻은 아닙니다.

국내 조직에서는 먼저 [플러그인 카탈로그](https://aka.ms/plugins)에서 필요한 업무 도구를 확인하고, 관리자에게 활성화를 요청하는 순서로 시작할 수 있습니다. [재무](https://www.microsoft.com/en-us/copilot/solutions/finance), [영업](https://www.microsoft.com/en-us/copilot/solutions/sales), [법무](https://www.microsoft.com/en-us/copilot/solutions/legal)별 안내도 함께 참고할 만합니다.

시범 도입은 “계약 갱신”처럼 부서 간 전달이 반복되는 업무 하나를 정하고, 필요한 플러그인·데이터 권한·사용 앱을 함께 점검하는 방식이 적절합니다. 개발자는 앱별 중복 구현을 줄일 기회를 얻지만, 한 번 게시했다고 모든 앱의 기능과 화면이 완전히 같다고 가정하기보다는 **목표 앱에서 실제 작업과 권한 동작을 확인**해야 합니다.

이번 변화의 가치는 플러그인 숫자보다 **앱이 바뀌어도 업무를 이어가는 구조**에 있습니다. 조직의 승인과 권한 체계를 유지하면서 재무·영업·법무의 인수인계를 연결하는 데 초점을 맞춰보세요.

---

> 출처: Microsoft Copilot Blog, [Your plugins, available across all apps](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/your-plugins-available-across-all-apps/4582076). 본문의 세 영상은 원문에 삽입된 재무·영업·법무 데모입니다. 자세한 내용은 원문 참조.
