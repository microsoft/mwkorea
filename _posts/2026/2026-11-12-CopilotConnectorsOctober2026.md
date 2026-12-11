---
title: "커넥터를 다시 만들지 않고 고칩니다: Copilot 10월 연결·운영 업데이트"
date: 2026-11-12T00:00:00 KST
categories:
  - Copilot
tags:
  - CopilotConnectors
  - MCP
  - ServiceNow
  - Confluence
  - Salesforce
excerpt: "공통 커넥터 카탈로그, Notion·HubSpot 스킬, 장시간 실행 Tasks와 게시 연결 편집이 소개됐습니다. ServiceNow의 64MB 첨부 지원, Salesforce·Confluence의 권한·콘텐츠 확장도 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 커넥터를 다시 만들지 않고 고칩니다: Copilot 10월 연결·운영 업데이트

커넥터는 처음 연결할 때만큼 연결 이후의 운영도 중요합니다. 설정을 조금 바꾸기 위해 삭제·재생성하거나 크롤링이 멈췄는지 알 수 없다면 AI의 지식 기반도 불안정해집니다.

Microsoft의 **October 2026 커넥터 업데이트**는 소스 확장과 함께 관리 경험을 다룹니다. 원문 RSS 발행일은 한국 시간 11월 12일이고, 본문 일부의 “September” 표기는 제목과 일치하지 않으므로 이 글은 원문 제목 기준으로 구분합니다.

---

## 하나의 카탈로그와 앱별 전문 스킬

커넥터는 공통 플러그인 레지스트리에 포함되어 Chat, Word, Excel, PowerPoint, Researcher에서 일관된 카탈로그를 제공합니다. 발견·인증·동의·연결 관리도 공통 방식으로 다루는 방향입니다.

Notion·HubSpot에는 앱별 작업 방식을 담은 **connector skills**가 제공됩니다. 단순 검색 결과를 나열하는 데서 해당 앱의 업무 흐름을 수행하는 쪽으로 확장합니다.

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/15762992-5a9d-42e9-aa46-92b91e0441ce?r=189524913213" title="Cowork의 커넥터 스킬 데모" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

## 오래 걸리는 작업과 소스 선택

MCP 기반 **Tasks**는 수초가 아니라 수분이 필요한 연합형 도구의 실행과 진행 상태 표시를 지원합니다. 원문은 LexisNexis, Power BI, Fabric, Bloomberg, Wolters Kluwer, Thomson Reuters 등을 예로 들며 이전 사양과의 호환도 설명합니다.

Source Filter에서는 하나 또는 여러 소스로 질의를 좁히고, Settings의 Sources 메뉴에서 연결 대상을 찾을 수 있습니다. 답변에서 빠진 관련 커넥터 결과를 다시 포함하도록 제안하거나 인증 만료 시 인라인 재로그인으로 문맥을 유지하는 경험도 소개합니다.

![소스를 찾고 연결하는 사용자 경험](/mwkorea/assets/images/2026-11-12-CopilotConnectorsOctober2026/image1.png)

## 데이터별로 달라진 지원 범위

| 소스 | 원문이 설명한 개선 |
|---|---|
| Salesforce | 사용자 지정 필드, Tasks·Events·Campaigns·Comments·Attachments 등, 필드·레코드 권한과 PKCE 준비 |
| ServiceNow Tickets | 기존 32자 속성명 제한 제거, ACL 필드 확대, 태그 컬렉션 보존 |
| ServiceNow KB | 첨부 파일 한도 20MB → 64MB |
| Confluence Cloud | 댓글·첨부·메타데이터와 ID 매칭 개선 |
| Confluence 온프레미스 | 크롤링 진행·오류 진단 개선 |

Trello Enterprise, HR 연구용 Galileo, PubMed·ClinicalTrials.gov·ChEMBL 등 **25개 이상 보건·생명과학 소스**도 소개합니다. 각 소스의 이용 권한과 제공자 계약은 별도로 확인해야 합니다.

## 게시한 연결을 편집할 수 있습니다

연결을 삭제·재생성하지 않고 설정을 수정해 **연결 ID와 축적된 활동 신호를 유지**합니다. 메타데이터 변경은 즉시 저장하고 ACL 변경은 빠른 별도 크롤링으로 적용하며, 다른 변경은 지금 또는 다음 예약 크롤링을 선택하는 방식입니다.

초기 크롤링뿐 아니라 이후 전체 크롤링에서도 항목·그룹·멤버십 진행을 확인할 수 있습니다. Graph connector agent 업데이트와 첫 전체 크롤링 완료 이메일 알림, 원인과 조치가 포함된 진단 메시지도 운영을 돕습니다.

![커넥터 운영과 진단 화면](/mwkorea/assets/images/2026-11-12-CopilotConnectorsOctober2026/image2.jpg)

## 도입팀이 확인할 사항

업무에서 누락되던 필드·첨부·댓글이 새로 포함되는지와 권한 매핑이 유지되는지를 함께 검증하세요. 공개 연결 편집은 편리하지만 ACL 변경의 실제 반영과 크롤링 종료를 확인해야 운영상 완료입니다.

이 글은 원문에 소개된 개선을 요약하며 모든 항목에 동일한 GA·프리뷰 상태가 명시되어 있지는 않습니다. 최신 커넥터별 조건은 [Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors)에서 대조해야 합니다.

> 출처: [Microsoft Copilot Connectors Update: October 2026](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/microsoft-copilot-connectors-update-october-2026/ba-p/4572240) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
