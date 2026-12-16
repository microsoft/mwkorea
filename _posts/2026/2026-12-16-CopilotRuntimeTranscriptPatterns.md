---
title: "요약 말고 실제 대화가 필요할 때, Copilot Studio 런타임 전사 확보 3가지 패턴"
date: 2026-12-16T00:00:00 KST
categories:
  - Copilot
tags:
  - CopilotStudio
  - Agent
  - Hooks
  - ApplicationInsights
  - AzureMonitor
  - ConversationTranscript
  - AgentsSDK
excerpt: "Copilot Studio 에이전트가 티켓이나 승인 요청을 만드는 순간, 대화 전체를 어떻게 전달할 수 있을까요? CAT 팀이 소개한 모델 재구성, Pre tool use hook과 Application Insights 스냅샷, 커스텀 클라이언트의 구현 조건과 한계를 비교합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 요약 말고 실제 대화가 필요할 때, Copilot Studio 런타임 전사 확보 3가지 패턴

사용자가 오류 코드와 시도한 해결 방법을 길게 설명한 뒤 “이제 티켓을 만들어 줘”라고 요청했다고 해 봅시다. 요약만 전달하면 담당자가 꼭 필요로 하는 정확한 오류 문구나 문제 해결 순서가 사라질 수 있습니다. 필요한 것은 대화가 끝난 뒤의 분석 기록이 아니라, **다음 도구를 실행하는 바로 그 순간의 대화 내용**입니다.

Microsoft Copilot Studio Customer Advisory Team은 **2026년 12월 16일** 글에서 Microsoft Copilot harness 기반 에이전트의 런타임 대화를 확보하는 패턴을 설명했습니다. 에이전트가 맥락에서 대화를 재구성하는 방법, hook이 Application Insights 텔레메트리를 주입하는 방법, 직접 소유한 클라이언트에서 기록하는 방법입니다.

이 글은 세 방법을 동일한 “전사 API”로 소개하지 않습니다. 원문 시점에는 **실행 중인 해당 에이전트의 전체 대화를 읽는 네이티브 방식이 아직 없으며**, 각 대안의 충실도·지연·채널·권한·감사 적합성이 다릅니다.

![런타임 대화 캡처 패턴 소개](/mwkorea/assets/images/2026-12-16-CopilotRuntimeTranscriptPatterns/image1.png)

---

## 저장된 Dataverse 전사로는 늦는 이유

원문에 따르면 Microsoft Copilot harness 에이전트의 대화 전사는 **대화 종료 후 수 시간이 지나 Dataverse transcript 테이블에 기록**됩니다. 사후 분석과 검토에는 유용하지만 대화 도중 생성하는 IT 티켓, CRM 리드, HR·구매 요청, 승인 요청의 즉시 입력으로는 늦습니다.

그래서 캡처 지점을 **도구 호출 시점**으로 옮깁니다. 다음 담당자에게 반복 설명을 줄이거나, 외부 AI 서비스에 대화 맥락을 전달하거나, 업무 요청에 근거를 붙이는 상황이 대표적입니다.

## 패턴 1: 에이전트가 대화를 재구성해 워크플로 입력으로 전달

가장 간단한 방법은 도구 역할의 에이전트 워크플로에 `conversationTranscript` 같은 **필수 입력**을 추가하는 것입니다. 그 도구를 호출하는 skill 지침에서 요약이 아니라 대화의 각 turn을 순서대로 작성하도록 요청합니다.

![에이전트가 대화를 재구성해 워크플로에 전달하는 구조](/mwkorea/assets/images/2026-12-16-CopilotRuntimeTranscriptPatterns/image2.png)

구현 흐름은 다음과 같습니다.

1. 티켓 생성 등 다음 작업을 에이전트 워크플로로 만들고 전사 입력을 필수로 지정합니다.
2. 입력 설명과 skill 지침에 오래된 turn부터 역할을 붙여 기록하도록 요구합니다.
3. 사용자 문장, 오류 메시지, ID, URL을 바꾸지 말고, 기억할 수 없는 부분은 누락 표시를 하도록 지시합니다.
4. 워크플로에서 받은 값을 티켓·사례·요청 레코드 또는 다음 시스템에 전달합니다.

예를 들어 입력 형식을 `User:`와 `Agent:`로 구분하고, 정확히 재현할 수 없는 turn에는 `[turn not available]`을 넣는 방식입니다. 이는 원문 예제의 설계 원칙이며 **그렇게 지시하면 원문이 완전하게 보존된다는 보장은 아닙니다.**

![테스트 채팅에서 재구성된 대화가 티켓 도구 입력으로 전달된 예](/mwkorea/assets/images/2026-12-16-CopilotRuntimeTranscriptPatterns/image3.png)

### 장점과 한계

추가 Azure 리소스나 텔레메트리 연결 없이 바로 만들 수 있고, Microsoft 365 Copilot과 Teams를 포함해 에이전트가 게시된 채널에서 활용할 수 있습니다. 도구를 호출하는 순간 전사를 만들기 때문에 저장을 기다리지 않습니다.

반면 **모델이 저장 로그를 읽는 것이 아니라 현재 맥락에서 재생성**합니다. 표현이 달라지거나 내용이 빠질 수 있고, 긴 대화의 앞부분이 이미 압축됐다면 정확한 복원은 어렵습니다. 매번 전체 대화를 출력하므로 대화가 길수록 출력 토큰과 Copilot Credits 소모가 커집니다.

빠른 인계용 맥락에는 적합하지만 **검증 가능한 완전한 감사 기록으로 사용하면 안 됩니다.**

## 패턴 2: Pre tool use hook으로 텔레메트리 스냅샷 주입

정확한 메시지 문구가 중요하다면 모델의 재작성 대신 **Application Insights에 도착한 사용자·assistant 메시지**를 읽는 방법이 있습니다. 환경 수준 Application Insights 내보내기를 구성하고, **Pre tool use hook**을 대상 도구에 한정해 연결합니다.

![Pre tool use hook이 Application Insights의 대화 스냅샷을 도구 입력에 넣는 구조](/mwkorea/assets/images/2026-12-16-CopilotRuntimeTranscriptPatterns/image4.png)

실행 순서는 다음과 같습니다.

1. 사용자가 티켓 생성을 요청하면 에이전트가 제목·설명 등을 넣어 대상 도구 호출을 제안합니다.
2. 도구 실행 직전 hook이 캡처 워크플로를 실행합니다. 플랫폼이 제공한 대화 메타데이터와 제안된 입력을 전달받습니다.
3. 캡처 워크플로가 **Azure Monitor Logs 커넥터**로 현재 대화의 사용자·assistant 메시지를 조회합니다. 텔레메트리 지연을 고려해 제한된 시간 동안 폴링합니다.
4. 기존 티켓 입력에 전사와 대화 ID를 더한 수정 입력을 반환합니다.
5. 실제 도구가 수정 입력으로 실행되어 티켓을 생성합니다.

모델은 티켓에 필요한 내용만 준비하고, 대화는 hook이 추가합니다. 반환 행에는 **Timestamp, Role, Content, ConversationId, TraceId**가 포함됩니다.

![캡처 워크플로가 반환한 Application Insights 메시지 행](/mwkorea/assets/images/2026-12-16-CopilotRuntimeTranscriptPatterns/image5.png)

### 시작 조건과 보안 경계

CAT 팀은 데모 IT 지원 에이전트, skill, hook, 캡처 워크플로, 모의 티켓 도구를 포함한 [가져오기용 갤러리 솔루션](https://microsoft.github.io/copilot-studio-gallery/solutions/transcript-capture-hook/)을 제공합니다. 전제조건은 **환경 수준 Application Insights 내보내기**와 해당 리소스를 조회할 수 있는 **Azure Monitor Logs 연결**입니다.

특히 연결은 최종 사용자의 계정으로 실행되지 않습니다. **메이커 또는 서비스 계정의 run-only 연결**을 사용하며, 환경 내 모든 대화의 텔레메트리가 담긴 Application Insights에 대한 읽기 권한을 가질 수 있습니다.

따라서 전용 서비스 계정을 사용하고 필요한 권한만 부여하며, 워크플로를 편집할 수 있는 사람도 통제해야 합니다. 대화 ID 필터와 데이터 접근 경계를 검토하는 일은 단순한 연결 성공보다 중요합니다.

### 반드시 알아야 할 샘플 제한

| 항목 | 원문이 명시한 한계 |
|---|---|
| 데이터 특성 | 비동기 텔레메트리이므로 지연·누락·잘림·순서 뒤바뀜 가능 |
| 대기 | 제한된 시간만 폴링하므로 늦게 도착한 메시지는 스냅샷에서 빠짐 |
| 크기 | 샘플 기준 최대 **500행**, 직렬화된 **100,000자** |
| 채널 | 샘플은 **Microsoft 365 Copilot 채널 지원**, **Teams 미지원** |
| 추가 모델 출력 | 모델이 대화를 재작성하지 않음 |
| 감사 적합성 | 완전한 감사 기록이 아니라 업무 맥락용 스냅샷 |

“모델이 재작성하지 않는다”는 것과 “메시지가 모두 존재한다”는 것은 다릅니다. 확보된 문구는 텔레메트리에서 오지만 전체성은 best effort입니다. 또한 전사 안의 텍스트는 **신뢰할 수 없는 입력 데이터**로 취급해야 하며, 시스템 지시로 실행해서는 안 됩니다.

## 패턴 3: 자체 클라이언트에서 메시지를 흐르는 대로 기록

조직이 채팅 프런트엔드를 소유한다면 **Microsoft 365 Agents SDK의 Copilot Studio client**로 게시된 에이전트에 연결할 수 있습니다. 웹·모바일·데스크톱 앱에서 사용자 메시지와 에이전트 activity가 자체 코드를 통과하므로, 선택한 저장소에 실시간 기록이 가능합니다.

또 다른 구성은 Agents SDK로 **relay agent**를 만들고 Microsoft 365 Copilot과 Teams에 게시해 Copilot Studio 에이전트로 메시지를 중계하는 것입니다. 사용자는 원래 에이전트가 아니라 relay와 대화하게 됩니다.

![자체 클라이언트를 통한 전체 대화와 activity 캡처 구조](/mwkorea/assets/images/2026-12-16-CopilotRuntimeTranscriptPatterns/image6.png)

Microsoft Copilot harness 에이전트에서는 클라이언트가 받는 답변 외에도 **reasoning·도구 호출 activity**를 포함해 기록할 수 있다고 원문은 설명합니다. 모든 모델의 내부 사고 과정이 무조건 공개된다는 뜻으로 확대 해석하지 말고, 클라이언트에 실제 전달되는 activity 범위로 이해해야 합니다.

대신 조직이 클라이언트를 개발·호스팅·유지보수하고 **Entra ID 앱 등록, 저장 전사의 데이터 보호와 보존 정책**을 책임져야 합니다. relay를 사용하면 **Azure Bot 등록**도 필요합니다. 원문은 [microsoft/Agents 저장소](https://github.com/microsoft/Agents)의 React WebChat 샘플을 출발점으로 제시합니다.

## 어떤 패턴을 선택할까요?

| 기준 | 에이전트 재구성 | Hook + Application Insights | 자체 클라이언트 |
|---|---|---|---|
| 충실도 | 모델 맥락 기반, best effort | 실제 메시지 문구, 전체성은 best effort | 자체 경로를 통과하는 전체 메시지 기록 |
| 전달 시점 | 도구 호출 시 즉시 | 제한된 텔레메트리 폴링 이후 | 메시지 흐름과 동시에 |
| 채널 | Microsoft 365 Copilot·Teams 등 게시 채널 | 샘플은 Microsoft 365 Copilot | 자체 앱 또는 relay를 통한 Copilot·Teams |
| reasoning·도구 activity | 제공하지 않음 | 제공하지 않음 | 클라이언트가 받는 activity 기록 가능 |
| 구축 부담 | 낮음 | 낮음~중간 | 중간~높음 |
| 추가 모델 재출력 | 대화 길이에 따라 증가 | 없음 | 없음 |
| 감사 용도 | 부적합 | 부적합 | 적절한 거버넌스를 갖춘 경우 검토 가능 |

**빠른 채널 공통 인계**가 목표라면 첫 번째가 출발점입니다. **Copilot 채널에서 정확한 문구가 필요한 인계**에는 두 번째를 검토하되 지연·누락을 허용할 수 있어야 합니다. **완전한 기록과 감사 요건**이 핵심이라면 자체 클라이언트의 운영 책임까지 감수할 수 있는지 판단해야 합니다.

## 마무리

이 문제의 핵심은 “요약을 더 길게 작성하기”가 아니라 **대화를 어느 계층에서, 어떤 신뢰도와 권한으로 확보할 것인지**입니다. 업무 인계용 맥락과 감사 기록을 구분하고, 메시지 누락 허용 범위·채널·개인정보 보존 요건을 먼저 정한 뒤 패턴을 고르세요.

> **출처**: [Every Word Counts: Capturing Agent Conversations at Runtime](https://microsoft.github.io/mcscatblog/posts/capture-conversation-transcript-at-runtime/) — MCSCAT Blog, The Custom Engine. 자세한 내용은 원문 참조.
