---
title: "Teams 에이전트를 진짜 동료로, Ignite 데모로 보는 대화·화면·업무 맥락"
date: 2026-12-17T00:00:00 KST
categories:
  - Copilot
tags:
  - MicrosoftTeams
  - Agent
  - TeamsSDK
  - HTMLWidgets
  - WorkIQ
  - Ignite2026
excerpt: "Ignite 2026의 Teams 개발 세션은 에이전트가 팀 대화에 참여하고, 대화형 화면과 업무 맥락을 활용하는 모습을 보여줬습니다. GitHub Copilot 협업 데모부터 HTML widgets 공개 프리뷰, Socket Mode 프리뷰까지 개발자가 살펴볼 지점을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Teams 에이전트를 진짜 동료로, Ignite 데모로 보는 대화·화면·업무 맥락

좋은 업무 에이전트는 개인 질문에 답하는 것만으로 충분하지 않습니다. 실제 일은 팀 채널과 회의에서 결정되고, 누군가는 변경 사항을 검토하며, 후속 작업은 다른 시스템으로 이어지기 때문입니다.

Microsoft 365 Developer Blog가 한국 시간 **2026년 12월 17일** 소개한 Ignite 2026 회고는 이 차이를 구체적인 Teams 데모로 보여줍니다. Teams Agent Platform 팀의 Natalie, Umang, Ricky가 다룬 주제는 **팀 대화 참여, 대화형 UI, 업무 맥락, 에이전트의 독립된 ID**입니다.

아래 사례는 행사 세션에서 시연한 내용입니다. 개별 기능의 제공 상태를 구분해야 하며, 데모 전체를 모든 테넌트에서 즉시 사용할 수 있는 완제품으로 받아들이면 안 됩니다.

---

## 채널 대화에 참여하고 작업 진행을 같은 스레드로 알리기

원문은 에이전트가 대화를 따라가고 적절한 스레드에 답변하며, 반응으로 요청을 확인하고 출처를 인용하는 경험을 설명합니다. 특정인의 검토나 승인이 필요하면 해당 사용자에게 비공개 메시지를 보낼 수도 있습니다.

버그 조사 데모에서는 팀이 Teams 채널에서 **GitHub Copilot**에 도움을 요청했습니다. 에이전트는 대화 내용을 읽고 연결된 저장소에서 원인을 찾아 코드를 수정한 뒤, 테스트를 실행하고 pull request를 열었습니다. 진행 상황도 같은 대화 스레드에 공유했습니다.

개발팀 관점의 포인트는 코딩 작업 자체만이 아닙니다. **요청이 생긴 대화와 작업 결과가 연결되어 팀원이 맥락을 다시 설명하지 않아도 되는 협업 흐름**입니다.

## HTML widgets로 “답변 읽기”에서 “함께 조작하기”로

제품 출시 준비 데모에서는 특정 시장의 출시 준비도를 점검했습니다. 예시 데이터에서 Munich의 재고가 필요량의 **57%**에 그치자, 팀은 Seattle에서 재고를 옮기는 시나리오를 검토했습니다. 에이전트는 팀 전체에 공유하기 전 비공개 검토용 출시 계획을 작성했습니다.

이 경험에 사용된 **HTML widgets는 원문 기준 공개 프리뷰**입니다. Teams 대화 안에 차트·지도·표·대화형 컨트롤을 제공하고, 에이전트가 공급하는 데이터와 업무 로직을 사용자가 화면에서 다루도록 합니다.

57%는 데모 상황의 수치이지 고객 도입 효과나 서비스 보장 지표가 아닙니다. 자체 구현을 검토한다면 [HTML widgets 전송 문서](https://learn.microsoft.com/en-us/microsoftteams/platform/html-widgets/send-html-widgets)에서 현재 지원 조건을 확인하세요.

## Work IQ와 agentic users가 다루는 서로 다른 문제

재무 감사 에이전트 데모에서는 **Work IQ**를 이용해 채팅·채널·회의에 흩어진 미해결 지급 문제를 따라가고, 승인을 받을 위원회 발표자료를 준비했습니다. 현재 대화뿐 아니라 업무 전반의 맥락을 가져오는 사례입니다.

반면 **agentic users**는 에이전트의 신원과 운영 문제를 다룹니다. 에이전트에 자체 Microsoft Entra ID를 부여하고, 조직 디렉터리에 표시되며, 자체 메일함을 갖고 Microsoft 365에서 일하도록 하는 개념입니다. 관리자는 접근과 활동을 관리·모니터링합니다.

두 가지를 함께 볼 때 설계 질문이 분명해집니다. **에이전트가 어떤 정보를 바탕으로 일하는지**와 **어떤 신원·권한으로 행동하는지**는 별도로 확인해야 합니다.

## Socket Mode 프리뷰로 만든 Zava Helper

세션 후반 Ricky Castaneda는 GitHub Copilot, **Teams SDK와 Teams CLI**로 Zava Helper를 만들고 Teams에 연결했습니다. 이때 **Socket Mode 프리뷰**를 사용해 공개 HTTPS 엔드포인트를 직접 구성하지 않고 개발을 진행했습니다.

세션이 끝날 무렵 에이전트는 채널 대화를 요약하고, Adaptive Card에서 할 일을 추적하며, 누군가 작업을 갱신하면 비공개 확인 메시지를 보내는 모습을 보였습니다.

이는 개발 연결 경험을 보여주는 데모입니다. Socket Mode를 정식 운영 배포의 모든 요구사항을 없애 주는 기능으로 확대 해석하지 말고, [개발자 공지](https://learn.microsoft.com/en-us/microsoftteams/platform/developer-announcements)에서 프리뷰의 현재 범위를 확인하는 것이 좋습니다.

## 세션 영상과 시작 자료

{% include video id="RE-3yKhAJy8" provider="youtube" %}

*원문에 포함된 세션 영상: Beyond the Agent: Building Digital Teammates in Microsoft Teams, BRK209.*

개발을 시작할 때는 [teams.dev](https://developer.microsoft.com/en-us/microsoft-teams)의 SDK·CLI·샘플을 함께 살펴보세요. 원문은 [Teams Agent Developers 커뮤니티](http://aka.ms/Teams/DevCommunity)와 [Microsoft Reactor Dev Camp 녹화](https://developer.microsoft.com/en-us/reactor/series/S-1736/)도 안내합니다.

## 마무리

이번 회고가 보여주는 변화는 “Teams에 챗봇 추가”보다 큽니다. **공유 대화를 이해하고, 사람들이 함께 조작할 화면을 제공하며, 필요한 순간 검토를 요청하는 동료형 에이전트**가 개발의 중심으로 이동하고 있습니다. 도입 시에는 데모의 완성도와 별개로 각 기능의 프리뷰 상태, 데이터 접근, 실행 신원을 나눠 검증하세요.

> **출처**: [Ignite 2026 recap: building AI agents that work with your team](https://devblogs.microsoft.com/microsoft365dev/ignite-2026-recap-building-ai-agents-that-work-with-your-team/) — Microsoft 365 Developer Blog. 자세한 내용은 원문 참조.
