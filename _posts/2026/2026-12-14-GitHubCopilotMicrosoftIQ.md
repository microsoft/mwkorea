---
title: "GitHub Copilot에 업무 맥락을 연결하다: Work IQ로 Teams의 요구사항을 실제 코드까지"
date: 2026-12-14T00:00:00 KST
categories:
  - Copilot
tags:
  - GitHubCopilot
  - MicrosoftIQ
  - WorkIQ
  - MCP
  - Agent
  - CopilotFusion
  - MicrosoftEntraID
excerpt: "GitHub Copilot이 Work IQ를 통해 Microsoft 365의 대화·문서·의사결정을 개발 맥락으로 활용하는 방법이 공개됐습니다. Teams에 공유한 요구사항으로 앱을 만드는 데모와 플러그인 설정, 권한·감사 체크포인트를 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# GitHub Copilot에 업무 맥락을 연결하다: Work IQ로 Teams의 요구사항을 실제 코드까지

개발에 필요한 정보가 모두 저장소 안에 있지는 않습니다. 고객이 요청한 변경은 Teams에, 상세 요구사항은 Word에, 기능 검증 기준은 Excel에 남아 있는 경우가 많습니다. 코딩 에이전트가 코드를 잘 작성하더라도 이 맥락을 놓치면 **빠르게 만든 결과물이 실제 합의와 달라질 수 있습니다.**

Microsoft 365 Developer Blog는 2026년 12월 14일, GitHub Copilot과 Microsoft IQ를 연결하는 활용법을 소개했습니다. 중심에는 **Work IQ 원격 MCP 서버와 GitHub Copilot용 플러그인**이 있습니다. 사용자가 문서를 일일이 복사하는 대신, 에이전트가 권한 범위 안에서 업무 정보를 찾아 개발 작업의 근거로 활용하는 방식입니다.

이번 글은 원문에 나온 구성과 데모를 바탕으로 정리합니다. 원문이 특정 기능의 GA·프리뷰 여부나 라이선스별 제공 범위를 모두 명시한 것은 아니므로, 소개된 시연을 모든 테넌트의 즉시 사용 가능 상태로 해석해서는 안 됩니다.

---

## Microsoft IQ의 네 가지 역할

원문은 Microsoft IQ를 흩어진 기업 정보를 AI가 활용할 수 있는 맥락으로 연결하는 체계로 설명합니다.

| 구성 요소 | 원문에서 설명하는 역할 |
|---|---|
| **Work IQ** | 메일·채팅·회의·문서·사람, 조직 맥락과 Dynamics 365·Dataverse 등의 업무 지식 |
| **Foundry IQ** | 사용자 정의 AI 앱과 에이전트의 검색 및 지식 그라운딩 |
| **Fabric IQ** | 거버넌스가 적용된 비즈니스 데이터, 분석 모델, 운영 인텔리전스 |
| **Web IQ** | 최신 웹 정보를 인용 가능한 근거로 제공하는 그라운딩 |

![Work IQ, Foundry IQ, Fabric IQ, Web IQ를 설명하는 Microsoft IQ 구성도](/mwkorea/assets/images/2026-12-14-GitHubCopilotMicrosoftIQ/image1.webp)

이 가운데 **Work IQ는 지금 수행할 작업과 관련된 조직의 정보를 연결하는 역할**입니다. 코드 옆에 업무 요구사항과 의사결정의 근거를 놓는다고 이해하면 쉽습니다. 원문은 Microsoft Agent 365를 통한 기업 맥락의 관찰·거버넌스도 함께 설명합니다.

다만 이 구성을 연결했다는 사실이 접근 권한을 새로 부여한다는 뜻은 아닙니다. 실제 검색 결과는 로그인한 사용자와 애플리케이션의 권한, 테넌트 정책에 따라 달라집니다.

## CLI에서는 MCP 서버와 skill을 함께 연결

MCP 서버는 업무 정보에 접근하는 **도구**를 제공하고, 함께 설치되는 `workiq` skill은 에이전트가 **언제, 어떻게 그 도구를 사용할지** 안내합니다.

원문에 제시된 GitHub Copilot CLI 설치 흐름은 다음과 같습니다.

```text
copilot
```

CLI를 연 뒤 마켓플레이스를 한 번 등록하고 플러그인을 설치합니다.

```text
/plugin marketplace add microsoft/work-iq
/plugin install workiq@work-iq
```

설치 후 CLI 세션을 다시 시작하고, `/mcp`에서 `workiq` 서버를, `/skills`에서 관련 skill을 확인하는 방식입니다. 위 명령은 **원문이 설명한 CLI용 절차**이며, 다른 호스트의 계정 연결이나 관리자 동의를 대신하는 명령은 아닙니다.

실제 도입 전에는 [Work IQ 플러그인 README](https://github.com/microsoft/work-iq/blob/main/plugins/workiq/README.md)에서 현재 지원 호스트와 설정 조건을 확인해야 합니다. 문서가 이후 갱신될 수 있으므로, 이 글의 발표 시점 설명과 최신 설치 안내는 구분해 적용하는 것이 좋습니다.

## 데모: Teams 대화에서 React 앱과 테스트까지

원문에는 실제 데모 영상이 포함되어 있습니다.

{% include video id="rDB-XvSfcGE" provider="youtube" %}

시연의 출발점은 **My Wine Cellar** 앱의 요구사항을 공유한 Teams 대화입니다. 대화에는 Word 기능 요구사항 문서, UI 목업 6개, Excel 기능 테스트 계획이 함께 있습니다.

에이전트는 Teams 논의를 찾아 요구사항과 목업을 분석하고, 솔루션 계획을 만든 다음 React·TypeScript 앱과 테스트를 작성합니다. 시연에서 구현한 범위에는 재고·저장고 관리, 사진, 음식 페어링, 시음 이력, 통계, 백업, 오프라인 지원이 포함되며, 개발 과정에서 브라우저 확인도 수행합니다.

![요구사항 분석과 솔루션 계획을 바탕으로 데모 앱을 개발하는 GitHub Copilot 세션](/mwkorea/assets/images/2026-12-14-GitHubCopilotMicrosoftIQ/image2.webp)

핵심은 특정 와인 관리 기능이 아닙니다. **요구사항을 다시 타이핑하지 않고, 실제 대화와 공유 자료를 구현·검증의 출발점으로 삼는다**는 점입니다. 다만 단일 데모가 모든 업무 앱의 완성도나 자동 검증 성공을 보장하지는 않습니다.

한국 조직에서 적용한다면 다음처럼 업무 맥락과 작업 범위를 명확히 나누는 프롬프트를 생각해 볼 수 있습니다. 아래는 원문의 흐름을 응용한 예시입니다.

> Teams의 고객 포털 개편 논의와 공유된 요구사항·화면안을 찾아서, 합의된 기능과 미결정 사항을 구분해 줘. 출처를 포함한 구현 계획을 먼저 작성하고, 검토 후 승인된 범위만 코드와 테스트로 구현해 줘.

## Copilot Fusion은 단일 모델이 아니라 작업별 조정 방식

데모의 모델 선택기에는 **Copilot Fusion**도 등장합니다. 원문은 이를 하나의 고정 모델이 아니라, 프롬프트마다 실행 패턴과 모델·추론 강도를 선택하는 런타임 라우터이자 오케스트레이터로 설명합니다.

예를 들어 단일 모델로 처리하거나, 판단 모델이 더 강한 모델로 넘기는 cascade 방식, 여러 모델이 초안을 검토하는 critique 방식을 선택할 수 있습니다. 원문에서 설명한 사용자의 노력 수준 선택지는 **Standard·High·Max**입니다.

이는 검색·계획·구현·테스트가 섞인 긴 에이전트 작업에 맞춰 자원을 배분하려는 접근입니다. 그러나 원문에는 구체적인 비용 절감률이나 속도 보장 수치가 없으므로, 특정 요금 절감 효과까지 단정할 수는 없습니다.

## 도입의 핵심은 검색 범위와 실행 권한을 분리하는 것

원문이 제시하는 보안 경계는 분명합니다. Work IQ MCP 서버는 **Microsoft Entra ID**로 인증하며, 결과는 사용자의 Microsoft 365 접근 권한뿐 아니라 애플리케이션의 OAuth 권한과 테넌트 정책에도 영향을 받습니다. 관리자의 동의와 정책 통제도 적용됩니다.

국내 개발·IT 운영팀은 다음 항목을 파일럿 단계에서 확인하는 것이 좋습니다. 아래는 원문의 보안 원칙을 도입 작업으로 풀어 쓴 권고입니다.

| 확인 항목 | 실무에서 확인할 내용 |
|---|---|
| 접근 범위 | 개발 참여자가 읽을 수 있는 Teams 대화·문서와 민감 자료의 경계 |
| 근거 추적 | 구현 계획의 요구사항이 어떤 문서·논의에서 왔는지 확인 가능한지 |
| 최소 맥락 | 작업에 필요한 정보만 검색하고 불필요한 개인정보·기밀을 가져오지 않는지 |
| 읽기와 행동 분리 | 정보 검색과 코드 수정·외부 전송·업무 데이터 변경을 별도 승인 범위로 관리하는지 |
| 검증 기준 | 검색된 테스트 계획이 실제 코드 테스트와 검토 항목으로 이어졌는지 |

**사용자가 볼 수 있는 정보만 본다**는 원칙과 **가져온 정보로 무엇을 실행해도 되는가**는 별개입니다. 문서 검색 권한이 배포나 데이터 수정 권한까지 의미하지 않도록 설계해야 합니다.

## 마무리: 코드를 넘어 합의된 업무를 이해하는 에이전트로

이번 사례는 코딩 에이전트의 입력을 프롬프트와 저장소에서 **조직의 실제 요구사항·대화·결정 기록**으로 넓힙니다. 개발자가 기억에 의존해 요구사항을 재구성하는 일을 줄이고, 구현 계획의 근거를 확인하기 쉽게 만드는 것이 중요한 변화입니다.

시작할 때는 접근 범위가 분명한 작은 프로젝트를 고르고, 검색된 자료의 출처와 미결정 사항을 먼저 검토하는 편이 좋습니다. [Work IQ 저장소](https://github.com/microsoft/work-iq)와 [Starter Pack](https://aka.ms/workiq/starter-pack)을 함께 참고하되, 실제 계정·정책·제공 조건은 조직 환경에서 확인해야 합니다.

> **출처**: [GitHub Copilot meets Microsoft IQ!](https://devblogs.microsoft.com/microsoft365dev/github-copilot-meets-microsoft-iq/) — Microsoft 365 Developer Blog, 2026년 12월 14일. 자세한 내용은 원문 참조.
