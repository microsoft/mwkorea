---
title: "에이전트가 만드는 문서, 어디에 저장할까요? SharePoint Embedded의 테넌트 통제 설계"
date: 2026-12-08T00:00:00 KST
categories:
  - Copilot
tags:
  - SharePointEmbedded
  - Agent
  - MicrosoftGraph
  - MicrosoftEntra
  - Governance
  - MCP
excerpt: "SharePoint Embedded 기반 앱은 고객 문서를 고객의 Microsoft 365 테넌트 안에 저장하도록 설계됩니다. 컨테이너 유형, 관리자 동의, 등록, 과금의 서로 다른 역할과 에이전트 개발·도입 시 확인할 통제 지점을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 에이전트가 만드는 문서, 어디에 저장할까요? SharePoint Embedded의 테넌트 통제 설계

문서를 다루는 Copilot·에이전트 앱을 검토할 때는 답변 품질만큼 중요한 질문이 있습니다. **문서는 어디에 남고, 어느 앱이 어떤 권한으로 접근하며, 고객이 그 접근을 통제할 수 있는가**입니다. SharePoint Embedded는 이러한 질문을 앱의 저장소·권한 설계와 연결하는 플랫폼입니다.

Microsoft 365 Developer Blog는 2026년 12월 8일, SharePoint Embedded의 보안 설계를 설명하는 3부작 중 첫 글을 공개했습니다. 핵심은 ISV가 앱과 설정을 제공하더라도 고객의 콘텐츠는 고객 Microsoft 365 테넌트 경계 안에 두고, 고객의 정책·ID·감사 체계를 적용한다는 것입니다.

이번 글은 그 설명을 국내 도입 담당자와 개발자가 사용할 수 있는 검토 순서로 재구성했습니다. 새로운 Copilot 기능의 출시 공지가 아니라 **컨테이너 유형, 동의, 등록, 과금을 이해하기 위한 아키텍처 안내**이며, 실제 콘텐츠 접근의 계층별 동작은 원문 후속 편의 주제입니다.

---

## 먼저 구분할 것: 앱을 만드는 테넌트와 사용하는 테넌트

앱을 개발하는 조직은 **owning tenant**, 앱으로 콘텐츠를 저장하고 사용하는 조직은 **consuming tenant**입니다. 사내 단일 테넌트 앱에서는 두 역할이 같을 수 있지만, 다중 테넌트 ISV 앱에서는 고객마다 별도의 consuming tenant가 됩니다.

고객 테넌트에 파일이 있다는 사실만으로 ISV 앱의 접근이 자동으로 금지되는 것은 아닙니다. 실제로 어떤 앱이 참여하고 무엇을 수행할 수 있는지 별도로 승인·등록해야 합니다. 따라서 데이터 위치와 앱의 접근 권한은 함께 검토하되 같은 통제로 취급해서는 안 됩니다.

## 컨테이너 유형은 앱과 저장소를 연결하는 계약입니다

Container type은 앱이 만드는 컨테이너들의 접근, 과금 책임, 일부 동작을 정의합니다. 원문은 다음과 같은 설계 조건을 설명합니다.

- 하나의 container type과 owning Microsoft Entra ID application은 **1:1 관계**입니다.
- 생성 후 container type ID와 owning application ID는 변경할 수 없습니다.
- 각 컨테이너에 기록되는 container type ID 역시 불변이며 권한 판단·과금·설정 적용에 사용됩니다.
- 감사 이벤트에도 container type ID가 포함되므로 어느 앱의 콘텐츠에 관한 이벤트인지 구분할 수 있습니다.

생성 경로는 관리자용 화면부터 개발자 자동화까지 네 가지입니다.

| 생성 경로 | 원문이 설명하는 조건과 용도 |
|---|---|
| SharePoint 관리 센터 | SharePoint Administrator 또는 SharePoint Embedded Administrator가 SharePoint Embedded > Apps에서 노코드로 생성 |
| Visual Studio Code 확장 | 적절한 권한을 가진 개발자가 앱·container type·과금을 구성하고 로컬 개발용 등록을 진행 |
| SharePoint Embedded MCP server | **프리뷰** 기능. MCP 호환 코딩 에이전트에 연결하고 테넌트 관리자 계정으로 로그인해 자연어로 프로비저닝 |
| Microsoft Graph API | owning tenant의 비게스트 구성원이 위임 권한 `FileStorageContainerType.Manage.All`을 사용해 `fileStorageContainerType` API 호출. 해당 구성원이 소유자로 자동 지정 |

![컨테이너 유형의 생성 경로와 ID·권한 요구사항](/mwkorea/assets/images/2026-12-08-SharePointEmbeddedTenantDataControl/image1.webp)

소유자는 **최대 3명**이며 외부 사용자는 소유자가 될 수 없습니다. SharePoint Embedded Administrator와 Global Administrator는 owning tenant의 모든 container type을 관리할 수 있고, 그 밖의 사용자는 자신이 소유한 항목만 볼 수 있습니다. 일상 업무에는 Global Administrator 대신 전용 SharePoint Embedded Administrator 역할을 사용하라는 것이 원문의 최소 권한 권고입니다.

## 과금 모델은 처음부터 결정해야 합니다

표준 container type에는 과금 모델이 필요합니다. 시험용은 운영용으로 전환할 수 없고, standard billing을 나중에 pass-through billing으로 바꿀 수도 없습니다. 잘못 선택했다면 container type을 다시 만들어야 하므로 실험 단계부터 운영 전환 계획을 분리하는 편이 좋습니다.

| 구분 | 비용 부담과 사용 범위 | 확인할 조건 |
|---|---|---|
| Standard billing | 개발사·ISV 부담, 개발사와 고객 테넌트에서 실행 | ISV의 Azure 구독·리소스 그룹 연결 |
| Pass-through billing | 고객 부담, 고객 테넌트에서 실행 | 고객 Billing Administrator 또는 Global Administrator가 종량제 활성화 |
| Trial | 무료, owning tenant에서만 사용 | **30일 만료**, 운영용 전환 불가 |

원문은 테넌트당 표준 container type 한도를 **25개**로 설명하면서 그중 하나를 무료 체험으로 사용할 수 있다고 안내합니다. 실제 설계 시에는 [컨테이너 유형 문서](https://learn.microsoft.com/sharepoint/dev/embedded/plan/container-types-containers)와 [과금 모델 문서](https://learn.microsoft.com/sharepoint/dev/embedded/plan/choose-billing-model)에서 현재 한도·조건을 다시 확인해야 합니다.

Pass-through 모델의 과금 활성화는 비용 설정인 동시에 고객의 추가 승인 지점입니다. 반면 ISV가 비용을 부담하는 모델이라고 해서 고객의 동의·등록·검증 절차까지 생략되는 것은 아닙니다.

## 첫 컨테이너까지: 서로 다른 다섯 단계를 통과합니다

![컨테이너 유형 생성부터 첫 컨테이너 사용까지의 다섯 단계](/mwkorea/assets/images/2026-12-08-SharePointEmbeddedTenantDataControl/image2.webp)

### 1. ISV가 앱과 container type을 준비합니다

용도와 과금 모델을 결정하고 owning application에 연결합니다. 이후 바꾸기 어려운 식별자와 과금 선택을 이 단계에서 검토해야 합니다.

### 2. 고객 테넌트에서 관리자 동의를 확인합니다

일반적으로 관리자 동의를 통해 고객 테넌트에 앱의 **service principal**이 생성되고 온보딩에 필요한 Microsoft Graph 권한이 부여됩니다. 그러나 **관리자 동의 자체가 SharePoint Embedded 컨테이너 접근 허용을 의미하지는 않습니다.**

승인 전에는 앱의 client ID, 게시자, 요청 권한, container type ID, guest application 접근, 과금 모델을 공급업체와 확인해야 합니다. 복사해 받은 동의 URL도 `client_id`가 실제 승인하려는 앱인지 검증하기 전에는 사용하지 않는 것이 원문의 안내입니다.

승인 뒤에는 Microsoft Entra 관리 센터의 Enterprise applications에서 게시자·application ID·권한·동의 상태를 확인합니다. Service principal이 없다면 동의가 완료되지 않은 것입니다.

### 3. Container type registration으로 앱별 권한을 정의합니다

Registration은 특정 고객 테넌트 안에서 **해당 container type에 참여하는 owning app·guest app과 각 앱의 delegated·app-only 권한을 기록하는 별도의 인가 절차**입니다. 등록이 누락되거나 불완전하면 이후 컨테이너·콘텐츠 API 호출에서 access denied가 발생할 수 있습니다.

등록 API는 해당 container type의 owning application만 호출할 수 있습니다. 고객 테넌트의 service principal과 관리자 동의가 준비되어야 하고, `FileStorageContainerTypeReg.Selected` 권한 및 해당 테넌트용 Microsoft Graph 토큰이 필요합니다.

사용자를 대신해 등록한다면 고객 테넌트의 SharePoint Embedded Administrator 또는 Global Administrator가 로그인해야 합니다. 또는 client credentials flow를 사용하는 app-only 호출도 가능합니다. 고객 관리자는 등록 내용을 조회·수정·삭제할 수 있으므로, 공급업체가 제안한 접근 범위를 고객별로 제한하거나 철회할 수 있습니다.

![앱 소유 테넌트와 고객 테넌트의 등록·인가·관리 역할](/mwkorea/assets/images/2026-12-08-SharePointEmbeddedTenantDataControl/image3.webp)

### 4. Pass-through라면 고객이 과금을 활성화합니다

고객의 Billing Administrator 또는 Global Administrator가 Microsoft 365 관리 센터의 **Setup → Billing and licenses → Activate pay-as-you-go services**에서 Azure 구독과 리소스 그룹을 연결합니다. 과금이 유효하지 않으면 pass-through 앱에서 새 컨테이너를 만들 수 없습니다.

사용량은 고객 Azure Cost Management에 **storage, archived storage, API transactions, egress**의 네 가지 미터로 나타납니다. 문서 저장량만 아니라 API 호출·외부 전송까지 비용 검토에 포함해야 하는 이유입니다. 원문은 구체적인 단가를 제시하지 않습니다.

### 5. 사용자가 컨테이너를 생성합니다

앞선 조건이 충족된 뒤 앱 사용과 컨테이너 생성을 시작합니다. 컨테이너·콘텐츠 접근의 세부 계층과 권한 철회 동작은 후속 편에서 다룰 예정이므로, 이번 글만으로 모든 콘텐츠 권한 모델이 설명되었다고 보아서는 안 됩니다.

## 운영에서는 고객 설정과 반영 시간을 확인하세요

생성 후에도 Microsoft Graph로 `isSharingRestricted`, `isDiscoverabilityEnabled`, `urlTemplate` 등 일부 설정은 변경할 수 있습니다. 다만 전체 consuming tenant에 복제되기까지 **최대 24시간**이 걸릴 수 있으며, 고객 테넌트에서 재정의한 값은 공급업체의 변경으로 덮어쓰지 않습니다.

국내 에이전트 개발·도입팀은 이를 바탕으로 다음과 같은 검토를 해볼 수 있습니다. 아래는 원문의 통제를 업무에 적용하기 위한 제안이지, 특정 Copilot 제품의 추가 기능 발표가 아닙니다.

- 문서를 생성·보관하는 앱의 client ID와 container type ID를 운영 자산 목록에 함께 기록합니다.
- 관리자 동의, 앱별 등록 권한, 실제 콘텐츠 접근 검증을 서로 다른 점검 항목으로 둡니다.
- 에이전트 개발용 MCP 프리뷰에는 관리자 로그인 요구가 있다는 점을 개발 환경 권한 정책에 반영합니다.
- 고객별 설정 재정의와 최대 24시간의 반영 시간을 변경 관리·장애 분석에 포함합니다.
- Trial을 그대로 운영에 전환할 수 있다고 가정하지 말고, 컨테이너 유형·과금 모델을 먼저 확정합니다.

## 마무리: 테넌트 내 저장과 접근 통제를 함께 설계하기

SharePoint Embedded의 포인트는 저장 위치만이 아닙니다. 고객 콘텐츠를 고객 테넌트에 두면서도 **어느 앱을 받아들일지, 어떤 권한으로 등록할지, 누가 비용을 부담할지**를 분리해 관리하도록 설계되어 있다는 점이 중요합니다.

시작할 때는 [공식 개요](https://learn.microsoft.com/sharepoint/dev/embedded/overview), [관리자 동의](https://learn.microsoft.com/sharepoint/dev/embedded/admin/grant-admin-consent-permissions), [앱 권한 등록](https://learn.microsoft.com/sharepoint/dev/embedded/build/register-application-permissions)을 함께 확인하세요. 원문에는 1월 19일 오전 10시 PT의 [Reactor 라이브 행사 안내](https://developer.microsoft.com/en-us/reactor/events/27736/)도 있지만, 실제 영상 임베드나 데모 영상 URL은 제공되지 않아 여기서는 행사 링크만 소개합니다.

이 글은 2026년 12월 8일 원문 시점의 설명을 정리했습니다. 특히 MCP server는 프리뷰이며, 이를 전체 플랫폼의 신규 GA 발표와 혼동하지 않아야 합니다. 운영 도입 전 최신 Microsoft Learn의 라이선스·한도·지역별 가용성을 확인하세요.

---

> **출처:** Microsoft 365 Developer Blog, [Secure by design: Keep your data in your tenant with SharePoint Embedded – Part 1](https://devblogs.microsoft.com/microsoft365dev/secure-by-design-keep-your-data-in-your-tenant-with-sharepoint-embedded/) (2026년 12월 8일). 자세한 내용은 원문 참조.
