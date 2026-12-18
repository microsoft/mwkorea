---
title: "Work IQ의 문서 이해 기능, 이제 직접 만든 에이전트에서도 활용하세요"
date: 2026-12-18T00:00:00 KST
categories:
  - Copilot
tags:
  - WorkIQ
  - MCP
  - CopilotStudio
  - SharePoint
  - Agent
  - PublicPreview
  - CopilotCredits
excerpt: "Work IQ의 심층 콘텐츠 이해 기능이 Copilot Studio와 Work IQ MCP Server를 사용하는 에이전트에 공개 프리뷰로 제공됩니다. 문서 구조·이미지·표를 활용하는 방식과 내부 평가 수치, 라이선스 및 Copilot Credits 조건을 살펴봅니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Work IQ의 문서 이해 기능, 이제 직접 만든 에이전트에서도 활용하세요

에이전트에게 문서를 연결했는데도 표 속 조건이나 스캔 페이지의 중요한 내용을 놓치는 경우가 있습니다. 파일을 찾는 것과 그 안의 구조·그림·맥락을 이해하는 것은 다른 문제이기 때문입니다. 긴 계약서나 설비 매뉴얼일수록 이 차이가 커집니다.

Microsoft는 **Work IQ의 심층 콘텐츠 이해 기능을 Copilot Studio와 Work IQ MCP Server로 확장해 공개 프리뷰로 제공**한다고 발표했습니다. Copilot Chat, Cowork, Autopilot에서 활용하던 콘텐츠 이해 역량을 직접 만든 에이전트와 다른 AI 도구에서도 사용할 수 있게 된 것입니다.

이 글은 원문 RSS의 발행 시각인 **2026년 12월 17일 17:00 UTC, 한국 시간 12월 18일 02:00**을 기준으로 정리합니다. 핵심은 파일을 더 많이 내려받는 것이 아니라, 필요한 정보를 구조적으로 읽고 기존 권한·감사·거버넌스 안에서 활용하는 데 있습니다.

---

## 파일을 AI가 읽기 좋은 형태로 준비하는 세 단계

원문은 이 처리가 백그라운드에서 이뤄져 에이전트가 필요로 할 때 활용할 수 있다고 설명합니다.

1. **원래 형식의 파일 읽기**: 텍스트뿐 아니라 표, 이미지, 스캔 페이지를 파싱합니다.
2. **문서 구조 파악**: 제목, 문단, 표, 페이지, 이미지, 댓글과 이들 사이의 관계를 구조화합니다.
3. **AI용 표현 생성**: 표는 표로, 제목은 제목으로 유지하면서 읽기 쉬운 텍스트 표현을 만듭니다.

질문이 들어오면 Work IQ는 원시 파일 대신 이렇게 준비한 표현을 활용합니다. 에이전트에는 텍스트 외에도 이미지와 썸네일, 긴 문서를 탐색할 목차, 파일 안의 관련 구절을 찾는 의미 기반 검색이 제공됩니다. 처음부터 끝까지 전부 읽기보다 답에 필요한 부분으로 이동하는 방식입니다.

**원문 데모: Patient Intake Form**

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/607d6d1f-239a-4620-8733-d0aa26d1d726" title="Patient Intake Form" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

## 성능 수치는 평가 조건과 함께 보기

원문은 **초기 내부 테스트**에서 다음 결과를 관찰했다고 설명합니다.

| 지표 | 초기 내부 테스트 결과 |
|---|---|
| 응답 지연 | 약 10% 감소 |
| 답변에 필요한 도구 호출 | 13% 감소 |
| 파일 다운로드 | 약 79% 감소 |

이 수치는 모든 고객 환경에서 동일하게 달성되는 SLA나 보장값이 아닙니다. 파일 종류, 질문, 에이전트 구성에 따라 효과가 달라질 수 있으므로 한국어 표·스캔 문서 등 조직의 실제 자료로 평가하는 것이 좋습니다.

별도로, 원문은 **6개 산업에 걸친 Microsoft 평가에서 Copilot in SharePoint가 보강·구조화한 콘텐츠를 사용할 때 Copilot 정확도가 평균 17퍼센트포인트 개선**됐다는 결과를 인용합니다. 이는 위의 초기 내부 테스트와 다른 평가이며, 상대적인 17% 개선으로 바꿔 읽으면 안 됩니다. 평가 배경은 [SharePoint AI 기능 발표](https://techcommunity.microsoft.com/blog/spblog/sharepoint-ai-innovations-hit-ga-powering-new-copilot-app-and-agents/4555724)를 참고할 수 있습니다.

## 문서 이해와 SharePoint 작업의 연결

![Work IQ의 콘텐츠 이해와 SharePoint 도구 연계 안내](/mwkorea/assets/images/2026-12-18-WorkIQAgentContentUnderstanding/image1.png)

문서 내용을 알아내는 것으로 끝나지 않고 실제 업무로 연결할 수도 있습니다. 원문은 공개 프리뷰인 **SharePoint tools in Work IQ가 60개 이상의 SharePoint 작업**을 제공한다고 설명합니다. 목록·라이브러리, 파일·폴더, 검색, 승인, 규칙, Quick Steps, 버전 관리 등이 포함됩니다.

예를 들어 에이전트가 긴 공급업체 계약서에서 갱신 조건을 찾고, 이어 계약 관리 목록을 갱신한 뒤 승인 프로세스를 시작하는 흐름입니다. **콘텐츠 이해 기능과 SharePoint 작업 도구는 함께 사용할 수 있는 서로 다른 역량**입니다.

**원문 데모: Contract Renewal Tracking**

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/ed1d5493-a31f-4069-8006-2a5e18b0d361" title="Contract Renewal Tracking" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

## Cowork와 외부 AI 도구에서의 활용

Cowork에서는 설비 명세서에 적힌 하중 허용치를 묻는 것처럼 평소의 언어로 파일 내용을 질문할 수 있습니다. 원문의 Field Service Manual 데모는 이런 문서 기반 활용을 보여줍니다.

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/23ba5ab2-dbe8-446e-a2bb-6c73b8e3ef6a" title="Field Service Manual" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

다른 AI 플랫폼이나 코딩 도우미에서는 **Work IQ MCP Server를 연결**해 같은 콘텐츠 이해 역량을 활용하는 방식입니다. 개발자와 파트너가 만든 에이전트·앱에서도 Work IQ MCP Server를 통해 접근할 수 있습니다.

**원문 데모: SPWIQ in Claude**

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/c62d9603-a58b-4052-8087-7d4a53ab1d19" title="SPWIQ in Claude" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

원문에 따르면 콘텐츠는 SharePoint에 유지되며 변경에 따라 최신 상태로 보강됩니다. 기존 권한을 존중하므로 사용자가 원래 접근할 수 있는 콘텐츠에서만 답을 얻도록 설계되어 있습니다. 다만 이것을 모든 외부 도구의 데이터 처리 조건이 자동으로 같아진다는 의미로 확대해서는 안 됩니다. 연결할 플랫폼과 조직 정책은 별도로 검토해야 합니다.

## 프리뷰 범위와 과금 조건

발표 시점에 직접 만든 에이전트에서 사용하는 심층 콘텐츠 이해는 **공개 프리뷰**입니다. 원문은 **Microsoft 365 Copilot 라이선스를 보유한 고객이 Copilot Credits를 통한 사용량 기반 과금으로 이용**할 수 있다고 설명합니다.

따라서 라이선스 보유와 추가 사용량 비용을 구분해야 합니다. 무료·무제한 기능이라고 안내하면 안 되며, 실제 도입 전 [Copilot Credits 라이선스 가이드](https://aka.ms/CopilotCredits/LicensingGuide)와 테넌트 설정을 확인하는 것이 필요합니다.

또한 이번 심층 이해 기능의 현재 범위는 **파일**입니다. SharePoint 사이트, Teams 채팅·채널·회의, Outlook 메일로 같은 수준의 이해를 확장하는 것은 원문에서 제시한 향후 방향입니다. 이를 모두 현재 제공되는 기능으로 묶어 소개하면 안 됩니다.

## 시작하기와 도입 체크포인트

1. [Work IQ 개요](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/)와 [MCP Server 개요](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/api-overview)를 확인합니다.
2. [테넌트에서 Work IQ 사용 설정](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/enable-work-iq) 절차를 따릅니다.
3. Copilot Chat·Cowork·Autopilot 또는 Copilot Studio·Microsoft Foundry로 만든 에이전트에서 대표 파일을 시험합니다.
4. 다른 AI 플랫폼과 연결하려면 Microsoft Learn의 해당 설정 가이드를 확인합니다.
5. 권한이 다른 계정별 검색 결과, 답변의 근거 구절, 표·이미지 해석, 도구 호출과 크레딧 사용량을 함께 평가합니다.

마지막 항목은 원문을 바탕으로 한 실무 검증 제안입니다. 한국어 스캔 계약서, 복잡한 병합 셀, 도면 중심 매뉴얼처럼 어려운 자료를 포함하면 단순 검색 대비 차이를 판단하는 데 도움이 됩니다.

## 마무리

이번 업데이트의 핵심은 에이전트에게 파일을 연결하는 수준을 넘어 **파일을 이해하고 필요한 부분을 탐색할 수 있는 구조를 제공**한다는 점입니다. 공개 프리뷰의 범위와 과금 조건을 분명히 한 상태에서, 문서 이해와 SharePoint 후속 작업을 하나의 업무 흐름으로 검증해 볼 수 있습니다.

> **출처**: [Now available: Work IQ context enhancements for agents](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/now-available-work-iq-context-enhancements-for-agents/ba-p/4583052) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
