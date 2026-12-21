---
title: "SharePoint Embedded 공유 설계: Copilot이 보는 데이터의 경계부터 정하기"
date: 2026-12-22T00:00:00 KST
categories:
  - Copilot
tags:
  - SharePointEmbedded
  - MicrosoftGraph
  - Security
  - Governance
  - Microsoft365Copilot
excerpt: "SharePoint Embedded의 컨테이너 권한, 개별 초대, 공유 링크는 서로 다른 상황을 위한 접근 방식입니다. Copilot과 에이전트가 참조할 콘텐츠의 경계를 설계할 때 필요한 권한과 거버넌스 조건을 살펴봅니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# SharePoint Embedded 공유 설계: Copilot이 보는 데이터의 경계부터 정하기

애플리케이션에 저장된 문서를 Copilot이나 에이전트가 활용하도록 만들 때, 무엇보다 먼저 정할 것은 누가 어떤 콘텐츠를 볼 수 있는지입니다. SharePoint Embedded의 콘텐츠는 이용 테넌트에 저장되며 기존 Microsoft 365 접근 제어가 Copilot 결과에도 적용됩니다.

Microsoft 365 Developer Blog의 보안 설계 시리즈 세 번째 글은 컨테이너 권한, 초대, 공유 링크의 차이와 고객이 유지하는 관리 권한을 설명합니다. 아래 내용은 원문 게시 시점의 설명이므로 구현 전 최신 제품 문서도 확인하세요.

---

## 컨테이너가 기본 보안 경계

컨테이너는 확장 단위이자 보안 경계입니다. 원문에 따르면 콘텐츠는 컨테이너 권한을 상속하며 임의 파일이나 폴더에서 상속을 끊을 수 없습니다. 항목별 상속 중단은 로드맵에 있지만 일정은 발표되지 않았습니다. 서로의 문서를 절대 볼 수 없어야 하는 두 그룹은 같은 컨테이너의 다른 폴더가 아니라 별도 컨테이너로 나누는 설계가 적합합니다.

| 역할 | 기본 권한 |
|---|---|
| Reader | 컨테이너 속성과 콘텐츠 읽기 |
| Writer | Reader 권한에 콘텐츠 생성·수정·삭제와 적용 가능한 속성 수정 추가 |
| Manager | Writer 권한에 멤버십 관리 추가 |
| Owner | Manager 권한에 컨테이너 삭제 추가 |

사용자는 직접 또는 컨테이너 구성원인 Microsoft 365 그룹을 통해 멤버십을 얻습니다. 위임 호출로 컨테이너를 만든 사용자는 자동으로 Owner가 됩니다. 장기적으로 함께 일하는 프로젝트 팀이라면 그룹을 이용해 입·퇴사 등 기존 계정 수명 주기와 연결하는 방법을 고려할 수 있습니다.

## 특정 문서만 공유할 때: 초대와 링크

**초대**는 지정된 사용자에게 특정 파일이나 폴더의 추가 권한을 주는 방식입니다. 기존 컨테이너 Reader에게 문서 하나의 편집 권한을 추가했다가 그 권한을 삭제해도 상속된 Reader 권한은 남습니다. 개별 항목 공유가 컨테이너나 다른 항목에 대한 접근까지 주는 것은 아닙니다.

![컨테이너 기본 권한 위에 특정 항목의 초대 권한을 추가하는 구조](/mwkorea/assets/images/2026-12-22-SharePointEmbeddedSecureSharing/image1.webp)

Graph의 `driveItem/invite`를 사용할 때 원문은 읽기·쓰기 역할과 `sendInvitation: false`를 안내합니다. 이때 알림 경험은 앱이 담당합니다. 추가 권한은 컨테이너 루트에 적용할 수 없고, 앱 전용 요청은 기존 사용자와 게스트를 초대할 수 있지만 새 게스트를 초대할 수 없습니다. 삭제 후에도 접근이 가능하면 컨테이너 역할, 그룹 멤버십과 상위 폴더 권한을 함께 확인하세요.

**공유 링크**는 `driveItem/createLink`로 파일이나 폴더를 배포할 때 유용합니다. 링크 대상과 외부 공유 가능 여부는 적용 중인 공유 정책의 영향을 받습니다. 링크 권한도 조회·삭제할 수 있고 공유 활동은 통합 감사 로그에 기록됩니다.

## 누가 공유할 수 있는지는 두 정책이 결정

첫째, ISV가 컨테이너 형식에 설정하는 공유 모델입니다. 기본 개방형 모델에서는 편집 권한이 있는 컨테이너 구성원과 게스트가 파일에 권한을 추가할 수 있습니다. `isSharingRestricted`를 적용한 제한형에서는 Owner와 Manager만 새 권한을 추가할 수 있습니다.

둘째, 이용 테넌트의 공유 설정입니다. 기본적으로 테넌트의 SharePoint 공유 설정을 따르지만 SharePoint Embedded 관리자가 `Set-SPOApplication`으로 애플리케이션별 설정을 재정의할 수 있습니다. 게스트 초대에는 Microsoft Entra B2B 통합이 필요합니다. 앱 UI에서도 사용자의 권한에 맞춰 공유 기능을 노출해야 합니다.

![ISV의 공유 모델과 테넌트 공유 정책의 관계](/mwkorea/assets/images/2026-12-22-SharePointEmbeddedSecureSharing/image2.webp)

## 거버넌스와 Copilot 도입 체크포인트

- **감사와 검색:** 통합 감사 로그의 `ContainerInstanceId`, `ContainerTypeId`를 활용하고, Purview eDiscovery와 보존 정책을 전체 사이트 또는 컨테이너 URL 단위로 검토합니다.
- **앱의 책임:** SharePoint Embedded는 API 전용이므로 보존 레이블 적용이나 DLP 정책 팁 등 사용자 상호작용이 필요한 기능은 앱이 제공해야 합니다.
- **추가 제어:** 컨테이너 민감도 레이블은 조건부 액세스와 게스트 공유 같은 설정을 관리하지만 기존 파일에 레이블을 다시 붙이지는 않습니다. 다운로드 차단에는 SharePoint Advanced Management 사용 권한이 필요합니다.
- **프리뷰 구분:** 정보 장벽은 원문 시점에 beta `fileStorageContainer` 리소스로 제공되며 프로덕션용이 아닙니다.
- **AI 참조 범위:** Copilot 결과는 인증된 사용자가 기존 접근 제어로 볼 수 있는 콘텐츠에 맞춰 제한됩니다. 따라서 컨테이너 멤버십과 공유 설계가 AI의 콘텐츠 참조 경계에도 영향을 줍니다.

> 출처: [Secure by design: Share smart, govern with confidence with SharePoint Embedded – Part 3](https://devblogs.microsoft.com/microsoft365dev/secure-by-design-share-smart-govern-with-confidence-with-sharepoint-embedded-part-3/). 자세한 내용은 원문 참조.
