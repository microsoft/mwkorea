---
title: "Copilot에서 Salesforce 실시간 데이터를 활용하는 Copilotforce 공개 프리뷰"
date: 2026-12-23T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - Salesforce
  - CopilotCowork
  - MCP
  - PublicPreview
excerpt: "Salesforce in Microsoft Copilot 공개 프리뷰가 시작됐습니다. Salesforce 권한을 유지하면서 실시간 고객 데이터를 조회하고 영업 업무를 지원하는 연결 방식과 도입 조건을 살펴봅니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot에서 Salesforce 실시간 데이터를 활용하는 Copilotforce 공개 프리뷰

영업 기회와 고객 상태를 확인하려면 Salesforce를 열고, 회의 후속 조치나 제안서를 만들 때는 다시 Microsoft 365로 돌아와야 할 때가 있습니다. Salesforce in Microsoft Copilot, 일명 **Copilotforce**는 이런 업무 흐름에 Salesforce의 실시간 데이터와 스킬을 연결합니다.

2026년 12월 23일 공지 기준 공개 프리뷰로 제공되며, 관리자가 연결을 구성하고 사용자가 자신의 Salesforce 계정으로 로그인해야 합니다. 정식 출시 일정은 아직 목표이며 변경될 수 있습니다.

---

## 무엇이 달라지나요?

Copilot은 Salesforce의 Headless 베타 MCP 서버를 통해 필요한 시점에 데이터를 조회하거나 변경합니다. 별도의 Salesforce 데이터 인덱스 복사본을 만들지 않는 방식입니다. Salesforce가 제공하는 **38개 이상의 사전 구축 영업 스킬**과 인터랙티브 위젯을 활용해 사용자가 접근할 수 있는 Microsoft 365 업무 맥락과 함께 살펴볼 수 있습니다.

- **영업 기회 관리:** Pipeline Review와 Close Planning으로 기회의 우선순위를 살피고 Word나 PowerPoint에서 제안서와 비즈니스 사례 초안을 준비합니다.
- **위험 파악:** Deal Review, Customer Health, Renewal Radar로 계약과 갱신 과정의 위험 신호를 살펴봅니다.
- **후속 조치:** Call Follow-Up으로 고객에게 보낼 후속 메시지와 결정 사항을 정리하고, 확인을 거쳐 CRM 활동을 기록합니다.

지원 범위는 Copilot Chat, Copilot Cowork, Word, Excel, PowerPoint, Teams, Outlook입니다. 공지 시점에는 SharePoint 지원이 예정돼 있으며, 실제 가용성과 전제조건은 배포 전에 공식 문서에서 확인해야 합니다.

## Salesforce 권한과 사용자 확인은 그대로

각 사용자는 자신의 Salesforce 계정으로 로그인합니다. Salesforce는 객체 및 필드 권한, 레코드 공유 규칙, 역할 계층과 영역 접근 권한을 적용하며 수행한 작업을 로그인한 사용자에게 귀속해 기록합니다. 조직에서 다단계 인증을 요구하면 로그인할 때 해당 절차도 완료해야 합니다.

허용된 범위에서는 표준·사용자 지정 레코드를 생성, 조회, 수정, 삭제, 쿼리 또는 검색할 수 있습니다. 변경을 요청하면 사용자가 팝업에서 내용을 검토하고 확인한 뒤 적용됩니다. 따라서 파일럿에서 조회뿐 아니라 변경 요청과 승인 흐름도 함께 검증하는 것이 좋습니다.

## 관리자 도입 체크포인트

1. Salesforce 관리자가 공개 프리뷰 문서를 검토하고 Salesforce Headless MCP 서버를 활성화합니다. Salesforce Go에서 **Salesforce in Microsoft Copilot (Beta)**를 켜고 External Client App의 인증 설정을 마친 뒤 클라이언트 ID와 비밀을 준비합니다.
2. Microsoft 365 관리자가 관리 센터의 **Copilot > Connectors** 갤러리에서 Salesforce를 선택합니다. Salesforce 인스턴스 또는 MCP 엔드포인트와 인증 정보를 입력하고, 배포할 사용자나 그룹을 선택해 커넥터를 만듭니다.
3. 구성이 검증되면 사용자가 Copilot에서 Salesforce 관련 질문을 하고 각자의 Salesforce 계정으로 로그인해 연결을 확인합니다. 공지는 일반적으로 약 30분 안에 테스트할 준비가 된다고 설명하며, 전체 배포 전에 파일럿 그룹으로 시작할 것을 권장합니다.

관리자가 커넥터를 구성하고 게시하지 않으면 사용자에게는 아무것도 변경되지 않습니다. 연결 전에는 프리뷰 약관과 데이터 처리, 보안·규정 준수 요구사항을 검토하세요. 구체적인 설정은 [Salesforce 관리자 게시 페더레이션 커넥터 문서](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/salesforce-admin-published-federated-connector)를 참고하면 됩니다.

## 출시 일정과 마무리

원문은 공개 프리뷰를 현재 이용 가능하다고 안내하며, 전 세계 일반 공급 목표일을 **2027년 1월 30일**로 제시합니다. 이는 확정 일정이 아닙니다. 실제 환경에서는 권한이 제한된 파일럿 사용자로 데이터 조회, 변경 확인, 감사 기록을 먼저 점검하고 배포 범위를 넓히는 편이 안전합니다.

> 출처: [MC1603749 — Salesforce Plugin in Microsoft Copilot (public preview)](https://mc.merill.net/message/MC1603749) · [Microsoft 365 Roadmap](https://www.microsoft.com/microsoft-365/roadmap). 원문에서 개별 로드맵 ID는 확인되지 않았습니다. 실제 출시 일정·기능은 변경될 수 있습니다.
