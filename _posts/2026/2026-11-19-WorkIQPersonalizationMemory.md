---
title: "매번 배경 설명하지 않는 Copilot: Work IQ의 메모리와 문맥"
date: 2026-11-19T00:00:00 KST
categories:
  - Copilot
tags:
  - WorkIQ
  - Memory
  - Personalization
  - MCP
excerpt: "Work IQ에서 메모리는 나의 일하는 방식을, 문맥은 지금 수행하는 업무를 이해하게 합니다. 앱 간 메모리·개인화 출처·이메일 문체·MCP 접근과 관리자 통제를 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 매번 배경 설명하지 않는 Copilot: Work IQ의 메모리와 문맥

보고서를 만들 때마다 직무와 문체, 선호하는 형식을 다시 설명한다면 AI를 쓰면서도 준비 시간이 길어집니다. Work IQ는 Copilot이 **사용자에 대한 이해와 현재 업무의 정보**를 함께 활용하도록 하는 지능 계층입니다.

Microsoft는 Ignite 2026에서 메모리와 문맥의 확장을 발표했습니다. 이 글은 그 시점의 제공 상태를 기준으로 설명하며, 장기 기억이 곧 모든 조직 정보에 대한 접근 권한이라는 뜻은 아닙니다.

---

## 메모리는 나를, 문맥은 일을 이해합니다

**Memory**는 선호하는 말투, 문서 구조, 반복 지침처럼 시간에 걸쳐 이어지는 이해입니다. **Context**는 지금의 목표, 관련 문서·대화·협업자·제약처럼 해당 업무에 필요한 정보입니다. **Skills**는 조직 지식을 재사용 가능한 작업 지침으로 바꿉니다.

발표 자료를 예로 들면 메모리는 “핵심 요약부터 보여 달라”는 취향을, 문맥은 최신 프로젝트 결정과 근거 자료를 제공합니다.

![앱 간에 연결되는 Work IQ 메모리 개념](/mwkorea/assets/images/2026-11-19-WorkIQPersonalizationMemory/image1.png)

## 네 가지 메모리 업데이트

| 업데이트 | 원문 상태·범위 |
|---|---|
| Microsoft 365 앱 간 메모리 | Word·Excel·PowerPoint·Workspaces·Pages·Outlook·Teams에서 GA 순차 제공 |
| Memory citations | GA, 답변의 Sources > Personalization에서 반영된 기억·과거 대화 확인 |
| 이메일 문체 학습 | GA 순차 제공, 사용자 표현·독자별 작성 방식 반영 |
| Work IQ MCP의 memory tool | GA 순차 제공, 권한 있는 에이전트가 메모리 프로필 읽기 |

MCP의 초기 범위는 사용자 지정 지침, 저장된 기억, Copilot 채팅 기록에서 파생된 기억입니다. 사용자의 전체 정보나 모든 앱 상태를 무제한으로 내보낸다는 설명이 아닙니다.

![개인화에 활용한 과거 대화를 보여주는 메모리 출처](/mwkorea/assets/images/2026-11-19-WorkIQPersonalizationMemory/image3.png)

출처는 메모리가 답변에 의미 있게 영향을 준 경우 표시되며 사용자의 메모리 설정을 따릅니다. 왜 이런 답이 나왔는지 검토할 수 있다는 점이 중요합니다.

## 사용자와 관리자의 통제

사용자는 Copilot Chat의 **Settings > Personalization**에서 개인화를 켜거나 끄고, 저장 기억과 지침을 검토·수정·삭제할 수 있습니다.

관리자는 기본 활성화된 **Enhanced Personalization** 제어를 테넌트 전체 또는 Microsoft Entra 그룹의 특정 사용자에 대해 관리합니다. 조직 정책과 사용자 설정을 함께 검토해야 하며, 원문의 “기본 켜짐”을 모든 테넌트의 현재 구성으로 단정해서는 안 됩니다.

## 조직 문맥은 신뢰할 수 있는 데이터가 출발점

사람·조직 데이터, 스킬 정보, 조직 용어와 정의, 계산·분석 추론이 문맥에 추가됩니다. 원문은 People Skills 확장과 권위 있는 조직 데이터·분석 추론을 **12월까지 GA 롤아웃**, 조직별 문맥을 **12월까지 Frontier 롤아웃**으로 구분합니다.

![조직 구조와 인력 지표를 활용한 분석 예시](/mwkorea/assets/images/2026-11-19-WorkIQPersonalizationMemory/image4.png)

원문이 제시한 전체 서비스 규모는 Microsoft 365 데이터 **19.5엑사바이트**, OneDrive·SharePoint 파일 **3조 개**, 분당 약 **3만 5천 회 grounding 질의**입니다. 개별 고객의 데이터가 다른 조직에 공유된다는 의미가 아니라 플랫폼 규모 설명입니다.

## 도입할 때 정할 기준

업무상 유용한 선호와 저장하면 안 되는 민감 정보를 구분하고, 사용자가 기억을 검토·삭제하는 방법을 교육하는 것이 좋습니다. 자체 에이전트에는 필요한 메모리 접근만 허용하고 답변 평가 시 사용한 문맥과 개인화 근거를 함께 확인하세요.

더 많은 정보를 기억하게 하는 것보다 **적절한 정보를 권한 안에서 기억하고 설명 가능하게 사용하는 것**이 지속적인 생산성의 기반입니다.

> 출처: [The End of Starting Over: How Work IQ helps Copilot understand you and your work](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/the-end-of-starting-over-how-work-iq-helps-copilot-understand/ba-p/4571169) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
