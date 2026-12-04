---
title: "답변만 하는 Teams 에이전트는 그만, HTML 위젯으로 함께 일하는 화면 만들기"
date: 2026-12-04T00:00:00 KST
categories:
  - Copilot
tags:
  - Teams
  - Agent
  - MCPApps
  - HTMLWidgets
  - PublicPreview
excerpt: "Teams 에이전트가 채팅 안에서 지도·표·시뮬레이션을 보여주는 HTML 위젯이 공개 프리뷰로 소개됐습니다. MCP Apps 기반의 동작 방식부터 도구 호출, 화면 확장, 외부 도메인 통제까지 개발과 도입에 필요한 포인트를 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 답변만 하는 Teams 에이전트는 그만, HTML 위젯으로 함께 일하는 화면 만들기

“출시 준비가 됐나요?”라는 질문에 긴 설명만 돌아오면, 팀은 다시 표를 열고 지역별 재고를 비교해야 합니다. 에이전트가 분석을 해도 실제 판단과 조작이 다른 화면으로 분리되는 셈입니다.

Microsoft가 2026년 12월 3일 UTC에 소개한 **Teams HTML 위젯**은 이 간격을 줄이는 기능입니다. 한국 시간으로는 12월 4일 발표이며, 당시 상태는 **공개 프리뷰**입니다. 일반 공급 기능으로 간주해 전사 배포하기보다 실제 테넌트의 지원 조건과 최신 개발 문서를 확인하는 접근이 적절합니다.

핵심 변화는 메시지에 장식을 더하는 것이 아닙니다. HTML·CSS·JavaScript로 만든 조작 화면을 대화에 붙이고, 사용자의 선택을 에이전트의 도구 실행과 다음 대화로 연결하는 것입니다.

---

## 텍스트·Adaptive Cards 다음에 필요한 상호작용

기존 Teams 에이전트는 텍스트, Markdown, Adaptive Cards로 응답할 수 있습니다. HTML 위젯은 그 위에 지도, 차트, 입력 폼, 갱신 가능한 표처럼 작업에 맞춘 인터페이스를 제공합니다.

![Teams 메시지에서 사용하는 HTML 위젯 디자인 예시](/mwkorea/assets/images/2026-12-04-TeamsAgentHtmlWidgets/image1.webp)

위젯은 메시지 안의 **샌드박스 프레임**에서 실행됩니다. 입력이 바뀌면 에이전트의 도구를 호출하고 같은 화면을 갱신하므로 매번 새 메시지를 쌓을 필요가 없습니다. 더 넓은 공간이 필요하면 Teams 안의 모달로 확장하며, 원래 화면과 확장 화면은 동기화됩니다.

![채팅 속 지도를 더 큰 모달 화면으로 확장하는 예시](/mwkorea/assets/images/2026-12-04-TeamsAgentHtmlWidgets/image2.webp)

기반은 개방형 **MCP Apps** 표준입니다. 다른 호스트용으로 만든 MCP App UI도 Teams에서 재사용할 수 있지만, 에이전트 측 연결 작업까지 없어지는 것은 아닙니다. 에이전트가 MCP 서버에 연결하고 위젯 표시 기능을 선언하며, 위젯의 도구 호출을 해당 위젯을 제공한 서버로 돌려보내야 합니다.

## 공급망 데모로 보는 대화형 업무 흐름

원문의 Supplier Intel 데모는 **3주 뒤 글로벌 제품 출시**를 준비하는 상황입니다. 준비 현황을 물으면 지도가 뮌헨을 핵심 공급 위험으로 표시합니다. 이어 시장별 재고 표를 유럽으로 필터링하고 커버리지 순으로 정렬하면 뮌헨의 수치가 **57%**로 나타납니다.

팀은 시애틀 재고를 뮌헨으로 옮기는 시나리오를 시험합니다. 슬라이더를 **5,000개**로 조정하는 동안 차트가 갱신되고, 별도의 적용 동작으로 변경을 실행합니다. 마지막에는 요청자에게만 보이는 출시 준비 보고서 초안을 확인한 뒤 팀에 공유합니다.

이 수치들은 제품의 성능 보장이나 권장 재고 기준이 아니라 **데모 시나리오의 값**입니다. 주목할 점은 지도·표·시뮬레이션이 같은 업무 로직의 다른 표현이고, 질문부터 검토·공유까지 한 대화 흐름에 남는다는 데 있습니다.

[원문 Supplier Intel 데모 영상 보기](https://devblogs.microsoft.com/microsoft365dev/wp-content/uploads/sites/73/2026/12/Supplier-Intel-Widget-Demo-1.mp4)

원문 영상은 직접 제공되는 MP4입니다. 확인되지 않은 YouTube ID나 iframe 주소로 바꾸지 않고 원본 영상 링크를 제공합니다.

## 구현의 출발점: 메시지 블록과 핸드셰이크

에이전트는 확장 Markdown 메시지 안에 `html-widget` 코드 블록을 넣어 위젯을 전송합니다. 원문이 제시한 최소 페이로드는 다음 형태입니다. `html` 값은 구조 설명용 생략 표시이지, 그대로 실행할 수 있는 완성 HTML은 아닙니다.

````text
```html-widget
{
  "type": "widget/mcp-ui",
  "name": "Launch readiness",
  "domain": "https://myagent.example.com",
  "html": "<!doctype html>..."
}
```
````

필수 필드는 **`type`, `name`, `domain`, `html` 네 가지**입니다. 위젯은 Teams와 짧은 핸드셰이크를 수행하고 자신의 높이를 알려 호스트가 크기를 맞추도록 합니다. 이후 사용자 조작에 따라 에이전트의 도구를 호출합니다. 블록 앞뒤에는 일반 Markdown을 넣어 화면의 목적과 주의사항을 설명할 수 있습니다.

| 기능 | 업무상 의미 |
|---|---|
| 도구 호출 | 에이전트의 도구를 실행하고 결과를 화면에 반영 |
| 메시지 전송 | 선택 결과 등을 에이전트에게 전달 |
| 모델 컨텍스트 갱신 | 다음 턴에서 모델이 참고할 구조화 데이터나 텍스트 추가 |
| 표시 모드 변경 | 더 넓은 화면 요청 |
| 링크 열기 | 사용자에게 외부 링크 열기 요청 |

메이커와 개발자는 “화면을 띄웠다”에서 끝내지 말고, 어떤 조작이 어떤 도구를 호출하며 그 결과가 다음 턴에 어떻게 전달되는지까지 설계해야 합니다.

## 보안 검토는 외부 리소스와 변경 동작부터

위젯마다 격리된 도메인과 샌드박스 프레임이 사용되고, 기본적으로 외부 리소스 로딩은 허용되지 않습니다. 필요한 출처는 `securityPolicy`에 명시해야 합니다.

| 설정 | 허용 대상으로 지정하는 것 |
|---|---|
| `resourceDomains` | 스크립트, 스타일, 이미지, 글꼴 등 리소스 |
| `connectDomains` | 네트워크 연결 대상 |

선언하지 않은 출처는 Teams가 차단합니다. 따라서 기존 웹 화면을 그대로 옮기기 전에 CDN, 폰트, 이미지, API 호출 대상을 목록화하는 것이 실무적인 첫 단계입니다. 도메인 허용을 사용자 권한이나 업무 승인 절차의 대체물로 해석해서는 안 됩니다.

원문 UX 지침도 민감한 변경에 대한 확인을 강조합니다. 데이터 변경이나 워크플로 시작은 실행 결과를 미리 설명하고 확인받도록 설계해야 합니다. 공급망 예시처럼 “시뮬레이션”과 “실제 적용”을 분리하면 사용자의 오조작 위험을 줄일 수 있습니다.

## 첫 위젯은 하나의 업무 판단에 집중하세요

원문이 권하는 설계 원칙은 제품 전체를 채팅에 옮기지 말고, **지금 필요한 기능 하나를 보여주는 것**입니다. 지도면 지도, 필터링이면 표처럼 목적을 좁히고, 에이전트의 텍스트는 화면 내용을 반복하기보다 판단 맥락을 설명해야 합니다.

구현은 다음 순서로 접근할 수 있습니다.

1. 사용자가 긴 텍스트 답변을 읽고도 별도 작업을 해야 하는 업무 하나를 선정합니다.
2. 자체 HTML 위젯 또는 기존 MCP App UI 중 출발점을 선택합니다.
3. 도구 호출, 크기 보고, 다음 턴 컨텍스트와 표시 모드 전환을 연결합니다.
4. 외부 리소스·연결 도메인을 최소 범위로 선언하고, 민감한 실행에는 확인 단계를 둡니다.
5. 메시지 말풍선 안과 채팅 캔버스 위의 배치를 모두 확인하고, 컴팩트 모드와 모바일에서도 시험합니다.

[위젯 전송 가이드](https://learn.microsoft.com/en-us/microsoftteams/platform/html-widgets/send-html-widgets), [MCP 생성 위젯 제공 가이드](https://learn.microsoft.com/en-us/microsoftteams/platform/html-widgets/serve-html-widgets), [teams.ts 샘플](https://github.com/microsoft/teams.ts/tree/main/examples/html-widgets)을 함께 보면 도구 호출, 전체 화면 표시, 모델 컨텍스트, 페이로드 검증을 구체화할 수 있습니다. 연결된 문서는 발표 이후 바뀔 수 있으므로, 이 글의 프리뷰 발표 내용과 구현 시점의 최신 조건은 구분해 확인하세요.

한국 기업의 Copilot·에이전트 도입 관점에서는 “대답을 잘하는가”에 더해 **사용자가 근거를 비교하고, 변경을 검토한 뒤, 같은 대화에서 실행할 수 있는가**가 평가 항목이 됩니다. HTML 위젯은 그 실험을 Teams 안에서 시작할 수 있는 인터페이스입니다.

> 출처: [HTML widgets in Teams: give your agent a canvas, not just a reply](https://devblogs.microsoft.com/microsoft365dev/html-widgets-in-teams-give-your-agent-a-canvas-not-just-a-reply/) — Microsoft 365 Developer Blog. 자세한 내용은 원문 참조.
